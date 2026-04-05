import { useQuery } from "@tanstack/react-query";
import type { Book, Verse } from "../backend";
import * as localBible from "../utils/localBible";

export function useGetAllBooks() {
  return useQuery<Book[]>({
    queryKey: ["books"],
    queryFn: () => localBible.getAllBooks(),
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetChapterVerses(
  book: string,
  chapter: bigint,
  enabled = true,
) {
  return useQuery<Verse[]>({
    queryKey: ["verses", book, chapter.toString()],
    queryFn: () => localBible.getChapterVerses(book, Number(chapter)),
    enabled: enabled && !!book,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useSearchVerses(keyword: string, enabled = true) {
  return useQuery<Verse[]>({
    queryKey: ["search", keyword],
    queryFn: () => localBible.searchVerses(keyword.trim()),
    enabled: enabled && keyword.trim().length > 2,
    staleTime: 1000 * 60 * 5,
  });
}
