import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Verse {
    verse: bigint;
    book: string;
    text: string;
    chapter: bigint;
}
export interface Book {
    name: string;
    testament: Testament;
    chapters: bigint;
    abbreviation: string;
}
export enum Testament {
    newTestament = "newTestament",
    oldTestament = "oldTestament"
}
export interface backendInterface {
    getAllBooks(): Promise<Array<Book>>;
    getBookByName(name: string): Promise<Book>;
    getVerse(book: string, chapter: bigint, verseNumber: bigint): Promise<Verse>;
    getVersesByBookAndChapter(book: string, chapter: bigint): Promise<Array<Verse>>;
    searchVersesByKeyword(keyword: string): Promise<Array<Verse>>;
}
