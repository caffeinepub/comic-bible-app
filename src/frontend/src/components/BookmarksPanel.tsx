import { BookOpen, BookmarkX, ExternalLink, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Verse } from "../backend";
import type { Bookmark } from "../hooks/useBookmarks";

interface BookmarksPanelProps {
  bookmarks: Bookmark[];
  onSelectBookmark: (book: string, chapter: number) => void;
  onToggleBookmark: (verse: Verse) => void;
  onClearAll: () => void;
}

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BookmarksPanel({
  bookmarks,
  onSelectBookmark,
  onToggleBookmark,
  onClearAll,
}: BookmarksPanelProps) {
  // Sort by most recent first
  const sorted = [...bookmarks].sort((a, b) => b.savedAt - a.savedAt);

  return (
    <div
      className="p-4 halftone-light"
      style={{ background: "var(--cream)", minHeight: "400px" }}
      data-ocid="bookmarks.panel"
    >
      {/* Header */}
      <div
        className="mb-4 flex items-center justify-between"
        style={{ borderBottom: "4px solid #111", paddingBottom: "8px" }}
      >
        <div className="flex items-center gap-2">
          <BookOpen size={20} color="#F2C230" />
          <div className="comic-heading text-2xl" style={{ color: "#B57A1F" }}>
            YOUR BOOKMARKS
          </div>
          {bookmarks.length > 0 && (
            <span
              style={{
                background: "#F2C230",
                border: "2px solid #111",
                fontFamily: "Bangers, cursive",
                fontSize: "0.8rem",
                letterSpacing: "0.05em",
                color: "#111",
                padding: "1px 8px",
              }}
            >
              {bookmarks.length}
            </span>
          )}
        </div>

        {bookmarks.length > 0 && (
          <button
            type="button"
            className="comic-panel flex items-center gap-1 px-3 py-1 hover:bg-red-100 transition-colors"
            style={{
              fontFamily: "Bangers, cursive",
              letterSpacing: "0.05em",
              fontSize: "0.85rem",
              color: "#D33A2F",
            }}
            onClick={onClearAll}
            data-ocid="bookmarks.delete_button"
          >
            <Trash2 size={14} className="inline" /> CLEAR ALL
          </button>
        )}
      </div>

      {/* Empty state */}
      {bookmarks.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="comic-panel p-8 flex flex-col items-center justify-center text-center"
          style={{ background: "#1a1a1d", minHeight: "200px" }}
          data-ocid="bookmarks.empty_state"
        >
          <div className="absolute inset-0 halftone opacity-20" />
          <div
            className="relative z-10 comic-heading-white text-3xl mb-3"
            style={{ color: "#F2C230" }}
          >
            NO BOOKMARKS YET...
          </div>
          <div
            style={{
              fontFamily: "Bangers, cursive",
              fontSize: "1.1rem",
              color: "#888",
              letterSpacing: "0.05em",
              position: "relative",
              zIndex: 1,
            }}
          >
            START READING AND SAVE YOUR FAVORITE VERSES!
          </div>
          <div
            className="relative z-10 mt-4"
            style={{
              fontFamily: "Bangers, cursive",
              fontSize: "0.85rem",
              color: "#555",
              letterSpacing: "0.05em",
            }}
          >
            CLICK THE 🔖 ICON ON ANY VERSE PANEL TO BOOKMARK IT
          </div>
        </motion.div>
      )}

      {/* Bookmarks grid */}
      {sorted.length > 0 && (
        <AnimatePresence>
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            }}
            data-ocid="bookmarks.list"
          >
            {sorted.map((bookmark, i) => (
              <motion.div
                key={`${bookmark.book}-${bookmark.chapter}-${bookmark.verse}`}
                className="comic-panel flex flex-col"
                style={{
                  background: "white",
                  padding: "12px",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.03, duration: 0.25 }}
                data-ocid={`bookmarks.item.${i + 1}`}
              >
                {/* Verse ref header */}
                <div
                  className="flex items-center justify-between mb-2"
                  style={{
                    borderBottom: "2px solid #111",
                    paddingBottom: "6px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Bangers, cursive",
                      fontSize: "0.85rem",
                      letterSpacing: "0.06em",
                      color: "#B57A1F",
                    }}
                  >
                    {bookmark.book.toUpperCase()} {bookmark.chapter}:
                    {bookmark.verse}
                  </div>
                  <div
                    style={{
                      fontFamily: "Bangers, cursive",
                      fontSize: "0.7rem",
                      letterSpacing: "0.04em",
                      color: "#999",
                    }}
                  >
                    {formatDate(bookmark.savedAt)}
                  </div>
                </div>

                {/* Verse text */}
                <p
                  className="flex-1 mb-3"
                  style={{
                    fontFamily: "Comic Neue, cursive",
                    fontSize: "0.85rem",
                    lineHeight: 1.5,
                    color: "#222",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {bookmark.text}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-between gap-2 mt-auto">
                  <button
                    type="button"
                    className="cta-button flex items-center gap-1"
                    style={{ fontSize: "0.8rem", padding: "4px 12px" }}
                    onClick={() =>
                      onSelectBookmark(bookmark.book, bookmark.chapter)
                    }
                    data-ocid={`bookmarks.primary_button.${i + 1}`}
                  >
                    <ExternalLink size={12} /> GO TO
                  </button>
                  <button
                    type="button"
                    className="comic-panel flex items-center gap-1 px-2 py-1 hover:bg-red-50 transition-colors"
                    style={{
                      fontFamily: "Bangers, cursive",
                      fontSize: "0.75rem",
                      letterSpacing: "0.04em",
                      color: "#D33A2F",
                      border: "2px solid #D33A2F",
                    }}
                    onClick={() =>
                      onToggleBookmark({
                        book: bookmark.book,
                        chapter: BigInt(bookmark.chapter),
                        verse: BigInt(bookmark.verse),
                        text: bookmark.text,
                      })
                    }
                    data-ocid={`bookmarks.delete_button.${i + 1}`}
                  >
                    <BookmarkX size={12} /> REMOVE
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
