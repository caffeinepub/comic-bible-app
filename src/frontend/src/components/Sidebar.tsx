import { BookOpen, ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { Testament } from "../backend";
import type { Book } from "../backend";
import { NT_BOOKS, OT_BOOKS } from "../data/bibleBooks";
import { useGetAllBooks } from "../hooks/useQueries";

interface SidebarProps {
  selectedBook: string;
  selectedChapter: number;
  onBookSelect: (bookName: string, chapter: number) => void;
  onSearch: (keyword: string) => void;
  searchKeyword: string;
  isSearchMode: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function BookSection({
  title,
  books,
  allBooks,
  color,
  btnColor,
  selectedBook,
  selectedChapter,
  onBookSelect,
}: {
  title: string;
  books: string[];
  allBooks: Book[];
  color: string;
  btnColor: string;
  selectedBook: string;
  selectedChapter: number;
  onBookSelect: (book: string, chapter: number) => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(
    selectedBook && books.includes(selectedBook) ? selectedBook : null,
  );

  const getChapterCount = useCallback(
    (bookName: string) => {
      const found = allBooks.find((b) => b.name === bookName);
      return found
        ? Number(found.chapters)
        : books.find((b) => b === bookName)
          ? 50
          : 0;
    },
    [allBooks, books],
  );

  const toggleExpand = (bookName: string) => {
    setExpanded((prev) => (prev === bookName ? null : bookName));
  };

  return (
    <div className="mb-4">
      <div
        className="comic-heading-white text-lg px-3 py-1 mb-2"
        style={{
          backgroundColor: color,
          borderBottom: "2px solid #111",
          borderTop: "2px solid #111",
        }}
      >
        {title}
      </div>
      <div className="grid grid-cols-3 gap-1 px-2">
        {books.map((bookName) => (
          <div key={bookName}>
            <button
              type="button"
              className="book-chip w-full"
              style={{
                backgroundColor:
                  selectedBook === bookName ? btnColor : "#2a2a2d",
                color: selectedBook === bookName ? "#111" : "#e5e5e5",
                borderColor: selectedBook === bookName ? "#111" : "#444",
              }}
              onClick={() => toggleExpand(bookName)}
              data-ocid="nav.link"
            >
              {bookName.length > 6 ? bookName.substring(0, 6) : bookName}
              {expanded === bookName ? (
                <ChevronDown size={10} className="inline ml-0.5" />
              ) : (
                <ChevronRight size={10} className="inline ml-0.5" />
              )}
            </button>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {books
          .filter((b) => expanded === b)
          .map((bookName) => {
            const chapters = getChapterCount(bookName);
            return (
              <motion.div
                key={bookName}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden px-2 pt-2"
              >
                <div
                  className="p-2"
                  style={{ background: "#1a1a1d", border: "2px solid #333" }}
                >
                  <div className="text-xs text-gray-400 font-bangers mb-1 uppercase tracking-wide">
                    {bookName} — Chapters
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {Array.from(
                      { length: chapters || 50 },
                      (_, i) => i + 1,
                    ).map((ch) => (
                      <button
                        type="button"
                        key={ch}
                        className="chapter-btn"
                        style={{
                          backgroundColor:
                            selectedBook === bookName && selectedChapter === ch
                              ? btnColor
                              : "#333",
                          color:
                            selectedBook === bookName && selectedChapter === ch
                              ? "#111"
                              : "#e5e5e5",
                          borderColor:
                            selectedBook === bookName && selectedChapter === ch
                              ? "#111"
                              : "#555",
                        }}
                        onClick={() => onBookSelect(bookName, ch)}
                        data-ocid="nav.link"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
      </AnimatePresence>
    </div>
  );
}

export default function Sidebar({
  selectedBook,
  selectedChapter,
  onBookSelect,
  onSearch,
  searchKeyword,
  isSearchMode,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const { data: allBooks = [] } = useGetAllBooks();
  const [localSearch, setLocalSearch] = useState(searchKeyword);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
  };

  const handleClearSearch = () => {
    setLocalSearch("");
    onSearch("");
  };

  const otBooks = allBooks
    .filter((b) => b.testament === Testament.oldTestament)
    .map((b) => b.name);
  const ntBooks = allBooks
    .filter((b) => b.testament === Testament.newTestament)
    .map((b) => b.name);

  const displayOT = otBooks.length > 0 ? otBooks : OT_BOOKS;
  const displayNT = ntBooks.length > 0 ? ntBooks : NT_BOOKS;

  const sidebarContent = (
    <aside
      className="comic-scroll flex flex-col h-full overflow-y-auto"
      style={{
        background: "linear-gradient(180deg, #0E0E10 0%, #1A1A1D 100%)",
        width: "100%",
        borderRight: "4px solid #111",
      }}
    >
      {/* Branding */}
      <div
        className="px-4 py-4"
        style={{
          borderBottom: "4px solid #111",
          background: "linear-gradient(135deg, #1a0000 0%, #2a0a00 100%)",
        }}
      >
        <div className="flex items-center gap-2">
          <BookOpen size={28} color="#F2C230" strokeWidth={2.5} />
          <div>
            <div className="comic-heading-white text-2xl leading-none">
              COMIC
            </div>
            <div
              className="comic-heading-white text-2xl leading-none"
              style={{ color: "#F2C230", textShadow: "2px 2px 0 #111" }}
            >
              BIBLE
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-1 font-comic">
          Read God&apos;s Word in Action!
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-3" style={{ borderBottom: "2px solid #333" }}>
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="SEARCH VERSES..."
            className="w-full bg-[#1a1a1d] text-white placeholder-gray-500 font-bangers tracking-wider"
            style={{
              border: "2px solid #444",
              padding: "8px 36px 8px 12px",
              fontSize: "0.85rem",
              outline: "none",
            }}
            data-ocid="search.input"
          />
          {localSearch ? (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X size={14} />
            </button>
          ) : null}
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400"
            data-ocid="search.submit_button"
          >
            <Search size={16} />
          </button>
        </form>
        {isSearchMode && (
          <div
            className="mt-1 text-xs font-bangers"
            style={{ color: "#F2C230" }}
          >
            SEARCHING: &quot;{searchKeyword}&quot;
          </div>
        )}
      </div>

      {/* Book Navigation */}
      <div className="flex-1 py-2">
        <BookSection
          title="OLD TESTAMENT"
          books={displayOT}
          allBooks={allBooks}
          color="#B57A1F"
          btnColor="#E0A22A"
          selectedBook={selectedBook}
          selectedChapter={selectedChapter}
          onBookSelect={onBookSelect}
        />
        <BookSection
          title="NEW TESTAMENT"
          books={displayNT}
          allBooks={allBooks}
          color="#4B5FA5"
          btnColor="#4E8EC7"
          selectedBook={selectedBook}
          selectedChapter={selectedChapter}
          onBookSelect={onBookSelect}
        />
      </div>

      {/* Footer */}
      <div
        className="px-3 py-2 text-center"
        style={{ borderTop: "2px solid #333", background: "#0e0e10" }}
      >
        <div className="text-xs text-gray-600 font-comic">
          © {new Date().getFullYear()}. Built with{" "}
          <span style={{ color: "#D33A2F" }}>❤</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 transition-colors"
            style={{ color: "#888" }}
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div
        className="hidden lg:flex lg:flex-col"
        style={{
          width: "300px",
          minWidth: "300px",
          height: "100vh",
          position: "sticky",
          top: 0,
        }}
      >
        {sidebarContent}
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
            style={{ background: "rgba(0,0,0,0.7)" }}
            onClick={onMobileClose}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0"
              style={{ width: "300px" }}
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent}
              <button
                type="button"
                onClick={onMobileClose}
                className="absolute top-4 right-4 text-white hover:text-yellow-400"
                data-ocid="sidebar.close_button"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
