// Local Bible data reader — loads the bundled KJV bible.json asset
// and provides the same interface expected by useQueries hooks

import type { Book, Verse } from "../backend";
import { Testament } from "../backend";

interface RawVerse {
  n: number; // verse number
  t: string; // text
}

interface RawChapter {
  c: number; // chapter number
  v: RawVerse[];
}

interface RawBookMeta {
  name: string;
  abbr: string;
  testament: "OT" | "NT";
  chapters: number;
}

interface BibleData {
  books: RawBookMeta[];
  data: Record<string, RawChapter[]>;
}

let cached: BibleData | null = null;

async function loadBible(): Promise<BibleData> {
  if (cached) return cached;
  const res = await fetch("/assets/bible.json");
  if (!res.ok) throw new Error("Failed to load Bible data");
  cached = (await res.json()) as BibleData;
  return cached;
}

export async function getAllBooks(): Promise<Book[]> {
  const bible = await loadBible();
  return bible.books.map((b) => ({
    name: b.name,
    abbreviation: b.abbr,
    testament:
      b.testament === "OT" ? Testament.oldTestament : Testament.newTestament,
    chapters: BigInt(b.chapters),
  }));
}

export async function getChapterVerses(
  book: string,
  chapter: number,
): Promise<Verse[]> {
  const bible = await loadBible();
  const bookData = bible.data[book];
  if (!bookData) return [];
  const chapterData = bookData.find((ch) => ch.c === chapter);
  if (!chapterData) return [];
  return chapterData.v.map((v) => ({
    book,
    chapter: BigInt(chapter),
    verse: BigInt(v.n),
    text: v.t,
  }));
}

export async function searchVerses(
  keyword: string,
  maxResults = 50,
): Promise<Verse[]> {
  const bible = await loadBible();
  const kw = keyword.toLowerCase();
  const results: Verse[] = [];

  for (const [bookName, chapters] of Object.entries(bible.data)) {
    for (const chapter of chapters) {
      for (const v of chapter.v) {
        if (v.t.toLowerCase().includes(kw)) {
          results.push({
            book: bookName,
            chapter: BigInt(chapter.c),
            verse: BigInt(v.n),
            text: v.t,
          });
          if (results.length >= maxResults) return results;
        }
      }
    }
  }

  return results;
}
