import { useCallback, useEffect, useState } from "react";
import type { Verse } from "../backend";

export interface Bookmark {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  savedAt: number;
}

const STORAGE_KEY = "comic-bible-bookmarks";

function loadBookmarks(): Bookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Bookmark[];
  } catch {
    return [];
  }
}

function saveBookmarks(bookmarks: Bookmark[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch {
    // ignore storage errors
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(loadBookmarks);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  const isBookmarked = useCallback(
    (book: string, chapter: number, verse: number): boolean => {
      return bookmarks.some(
        (b) => b.book === book && b.chapter === chapter && b.verse === verse,
      );
    },
    [bookmarks],
  );

  const toggleBookmark = useCallback((verse: Verse): void => {
    const chapterNum = Number(verse.chapter);
    const verseNum = Number(verse.verse);
    setBookmarks((prev) => {
      const exists = prev.some(
        (b) =>
          b.book === verse.book &&
          b.chapter === chapterNum &&
          b.verse === verseNum,
      );
      if (exists) {
        return prev.filter(
          (b) =>
            !(
              b.book === verse.book &&
              b.chapter === chapterNum &&
              b.verse === verseNum
            ),
        );
      }
      return [
        ...prev,
        {
          book: verse.book,
          chapter: chapterNum,
          verse: verseNum,
          text: verse.text,
          savedAt: Date.now(),
        },
      ];
    });
  }, []);

  const clearAll = useCallback((): void => {
    setBookmarks([]);
  }, []);

  return { bookmarks, toggleBookmark, isBookmarked, clearAll };
}
