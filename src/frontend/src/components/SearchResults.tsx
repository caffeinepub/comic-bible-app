import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Verse } from "../backend";

interface SearchResultsProps {
  verses: Verse[];
  keyword: string;
  isLoading: boolean;
  onSelectVerse: (book: string, chapter: number) => void;
  onClose: () => void;
}

function HighlightText({ text, keyword }: { text: string; keyword: string }) {
  if (!keyword) return <>{text}</>;
  const regex = new RegExp(
    `(${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi",
  );
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark
            // biome-ignore lint/suspicious/noArrayIndexKey: text split parts have no stable ID
            key={i}
            style={{ background: "#F2C230", color: "#111", padding: "0 1px" }}
          >
            {part}
          </mark>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: text split parts have no stable ID
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default function SearchResults({
  verses,
  keyword,
  isLoading,
  onSelectVerse,
  onClose,
}: SearchResultsProps) {
  return (
    <div
      className="p-4 halftone-light"
      style={{ background: "var(--cream)", minHeight: "400px" }}
    >
      {/* Search header */}
      <div
        className="mb-4 flex items-center justify-between"
        style={{ borderBottom: "4px solid #111", paddingBottom: "8px" }}
      >
        <div className="flex items-center gap-2">
          <Search size={20} color="#D33A2F" />
          <div className="comic-heading text-2xl" style={{ color: "#D33A2F" }}>
            SEARCH: &quot;{keyword}&quot;
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="comic-panel px-3 py-1 hover:bg-yellow-100 transition-colors"
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.05em",
            fontSize: "0.85rem",
          }}
          data-ocid="search.close_button"
        >
          <X size={16} className="inline mr-1" /> CLOSE
        </button>
      </div>

      {isLoading && (
        <div
          className="comic-panel p-6 text-center"
          style={{ minHeight: "120px" }}
          data-ocid="search.loading_state"
        >
          <div
            className="comic-heading text-2xl animate-pulse"
            style={{ color: "#D33A2F" }}
          >
            SEARCHING...
          </div>
        </div>
      )}

      {!isLoading && verses.length === 0 && keyword.length > 2 && (
        <div
          className="comic-panel p-6 text-center"
          style={{ background: "#1a1a1d", minHeight: "120px" }}
          data-ocid="search.empty_state"
        >
          <div className="comic-heading-white text-2xl">NO RESULTS FOUND!</div>
          <div
            style={{
              fontFamily: "Bangers, cursive",
              color: "#888",
              marginTop: "8px",
            }}
          >
            TRY A DIFFERENT KEYWORD
          </div>
        </div>
      )}

      {!isLoading && verses.length > 0 && (
        <>
          <div
            style={{
              fontFamily: "Bangers, cursive",
              color: "#888",
              marginBottom: "12px",
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
            }}
          >
            {verses.length} RESULT{verses.length !== 1 ? "S" : ""} FOUND
          </div>
          <AnimatePresence>
            <div
              className="grid gap-3"
              style={{
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              }}
              data-ocid="search.list"
            >
              {verses.slice(0, 50).map((verse, i) => (
                <motion.div
                  key={`${verse.book}-${verse.chapter}-${verse.verse}`}
                  className="comic-panel cursor-pointer hover:scale-[1.01] transition-transform"
                  style={{
                    background: "white",
                    padding: "12px",
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.25 }}
                  onClick={() =>
                    onSelectVerse(verse.book, Number(verse.chapter))
                  }
                  data-ocid={`search.item.${i + 1}`}
                >
                  <div
                    style={{
                      fontFamily: "Bangers, cursive",
                      fontSize: "0.8rem",
                      letterSpacing: "0.06em",
                      color: "#D33A2F",
                      marginBottom: "6px",
                      borderBottom: "2px solid #111",
                      paddingBottom: "4px",
                    }}
                  >
                    {verse.book.toUpperCase()} {verse.chapter.toString()}:
                    {verse.verse.toString()}
                  </div>
                  <p
                    style={{
                      fontFamily: "Comic Neue, cursive",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                      color: "#222",
                    }}
                  >
                    <HighlightText text={verse.text} keyword={keyword} />
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
          {verses.length > 50 && (
            <div
              style={{
                fontFamily: "Bangers, cursive",
                textAlign: "center",
                color: "#888",
                marginTop: "16px",
              }}
            >
              SHOWING 50 OF {verses.length} RESULTS — NARROW YOUR SEARCH
            </div>
          )}
        </>
      )}
    </div>
  );
}
