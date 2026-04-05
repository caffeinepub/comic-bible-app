import { Toaster } from "@/components/ui/sonner";
import {
  BookOpen,
  Bookmark,
  ChevronRight,
  Info,
  Map as MapIcon,
  Menu,
  Search,
  Share2,
  ShoppingBag,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import AboutPage from "./components/AboutPage";
import BookmarksPanel from "./components/BookmarksPanel";
import ComicPage from "./components/ComicPage";
import HeroBanner from "./components/HeroBanner";
import ReadingPlansPage from "./components/ReadingPlansPage";
import SearchResults from "./components/SearchResults";
import Sidebar from "./components/Sidebar";
import TTSControls from "./components/TTSControls";
import YouTubeBanner from "./components/YouTubeBanner";
import { BOOK_CHAPTERS, isOldTestament } from "./data/bibleBooks";
import { useBookmarks } from "./hooks/useBookmarks";
import { useGetChapterVerses, useSearchVerses } from "./hooks/useQueries";
import { useTTS } from "./hooks/useTTS";

type ViewMode = "reading" | "search" | "bookmarks" | "about" | "plans";

export default function App() {
  const [selectedBook, setSelectedBook] = useState("Genesis");
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>("reading");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(
    () => sessionStorage.getItem("ytbanner_dismissed") === "1",
  );

  const testament = isOldTestament(selectedBook) ? "OT" : "NT";

  const { bookmarks, toggleBookmark, isBookmarked, clearAll } = useBookmarks();
  const tts = useTTS();

  const { data: verses = [], isLoading: versesLoading } = useGetChapterVerses(
    selectedBook,
    BigInt(selectedChapter),
    viewMode === "reading",
  );

  const { data: searchResults = [], isLoading: searchLoading } =
    useSearchVerses(
      searchKeyword,
      viewMode === "search" && searchKeyword.length > 2,
    );

  const handleBookSelect = useCallback(
    (bookName: string, chapter: number) => {
      tts.stop();
      setSelectedBook(bookName);
      setSelectedChapter(chapter);
      setViewMode("reading");
      setMobileNavOpen(false);
    },
    [tts],
  );

  const handleSearch = useCallback(
    (keyword: string) => {
      setSearchKeyword(keyword);
      if (keyword.trim().length > 2) {
        tts.stop();
        setViewMode("search");
      } else if (keyword.trim().length === 0) {
        setViewMode("reading");
      }
    },
    [tts],
  );

  const handleCloseSearch = useCallback(() => {
    setViewMode("reading");
    setSearchKeyword("");
  }, []);

  const handleSearchVerseSelect = useCallback(
    (book: string, chapter: number) => {
      tts.stop();
      setSelectedBook(book);
      setSelectedChapter(chapter);
      setViewMode("reading");
      setSearchKeyword("");
    },
    [tts],
  );

  const handleReadOn = useCallback(() => {
    const maxChapters = BOOK_CHAPTERS[selectedBook] || 50;
    if (selectedChapter < maxChapters) {
      tts.stop();
      setSelectedChapter((prev) => prev + 1);
    } else {
      toast.info(`You've reached the end of ${selectedBook}!`, {
        description: "Navigate to the next book using the sidebar.",
      });
    }
  }, [selectedBook, selectedChapter, tts]);

  const handleShare = useCallback(() => {
    const text = `Reading ${selectedBook} Chapter ${selectedChapter} on Comic Bible!`;
    if (navigator.share) {
      navigator.share({ title: text, url: window.location.href });
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      toast.success("Link copied to clipboard!");
    }
  }, [selectedBook, selectedChapter]);

  const handleToggleBookmark = useCallback(
    (verse: Parameters<typeof toggleBookmark>[0]) => {
      const chapterNum = Number(verse.chapter);
      const verseNum = Number(verse.verse);
      const wasBookmarked = isBookmarked(verse.book, chapterNum, verseNum);
      toggleBookmark(verse);
      if (wasBookmarked) {
        toast.info("Bookmark removed", { duration: 1500 });
      } else {
        toast.success("Bookmarked!", { duration: 1500 });
      }
    },
    [toggleBookmark, isBookmarked],
  );

  const handleDismissBanner = useCallback(() => {
    sessionStorage.setItem("ytbanner_dismissed", "1");
    setBannerDismissed(true);
  }, []);

  const maxChapters = BOOK_CHAPTERS[selectedBook] || 50;

  // Tab style helper
  const tabStyle = (mode: ViewMode) => ({
    color: viewMode === mode ? "#F2C230" : "#aaa",
    borderBottom:
      viewMode === mode ? "2px solid #F2C230" : "2px solid transparent",
    padding: "2px 0",
  });

  return (
    <div className="flex min-h-screen" style={{ background: "#0e0e10" }}>
      <Toaster />

      {/* Sidebar */}
      <Sidebar
        selectedBook={selectedBook}
        selectedChapter={selectedChapter}
        onBookSelect={handleBookSelect}
        onSearch={handleSearch}
        searchKeyword={searchKeyword}
        isSearchMode={viewMode === "search"}
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />

      {/* Main content */}
      <div
        className="flex-1 flex flex-col min-h-screen"
        style={{ minWidth: 0 }}
      >
        {/* Top nav bar */}
        <header
          style={{
            background: "#231A16",
            borderBottom: "4px solid #111",
            position: "sticky",
            top: 0,
            zIndex: 40,
          }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Mobile menu toggle */}
              <button
                type="button"
                className="lg:hidden text-white hover:text-yellow-400 transition-colors mr-1"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation"
                data-ocid="nav.open_modal_button"
              >
                <Menu size={24} />
              </button>

              {/* CURRENT tab */}
              <button
                type="button"
                className="font-bangers tracking-wider text-sm transition-colors"
                style={tabStyle("reading")}
                onClick={() => setViewMode("reading")}
                data-ocid="nav.current.tab"
              >
                CURRENT
              </button>

              {/* BOOKMARKS tab */}
              <button
                type="button"
                className="font-bangers tracking-wider text-sm transition-colors flex items-center gap-1"
                style={tabStyle("bookmarks")}
                onClick={() => {
                  tts.stop();
                  setViewMode("bookmarks");
                }}
                data-ocid="nav.bookmarks.tab"
              >
                <Bookmark size={12} className="inline" />
                BOOKMARKS
                {bookmarks.length > 0 && (
                  <span
                    style={{
                      background: "#F2C230",
                      color: "#111",
                      fontSize: "0.65rem",
                      fontFamily: "Bangers, cursive",
                      padding: "0 5px",
                      border: "1.5px solid #111",
                      marginLeft: "2px",
                    }}
                  >
                    {bookmarks.length}
                  </span>
                )}
              </button>

              {/* SEARCH tab */}
              <button
                type="button"
                className="font-bangers tracking-wider text-sm transition-colors flex items-center gap-1"
                style={tabStyle("search")}
                onClick={() => {
                  tts.stop();
                  setViewMode("search");
                }}
                data-ocid="nav.search.tab"
              >
                <Search size={12} className="inline" />
                SEARCH
              </button>

              {/* PLANS tab */}
              <button
                type="button"
                className="font-bangers tracking-wider text-sm transition-colors flex items-center gap-1"
                style={tabStyle("plans")}
                onClick={() => {
                  tts.stop();
                  setViewMode("plans");
                }}
                data-ocid="nav.plans.tab"
              >
                <MapIcon size={12} className="inline" />
                PLANS
              </button>

              {/* ABOUT tab */}
              <button
                type="button"
                className="font-bangers tracking-wider text-sm transition-colors flex items-center gap-1"
                style={tabStyle("about")}
                onClick={() => {
                  tts.stop();
                  setViewMode("about");
                }}
                data-ocid="nav.about.tab"
              >
                <Info size={12} className="inline" />
                ABOUT
              </button>
            </div>

            <div className="flex items-center gap-2">
              {viewMode === "reading" && (
                <>
                  <button
                    type="button"
                    className="cta-button flex items-center gap-1"
                    onClick={handleReadOn}
                    data-ocid="nav.read_on.primary_button"
                  >
                    READ ON <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="share-button flex items-center gap-1"
                    onClick={handleShare}
                    data-ocid="nav.share.secondary_button"
                  >
                    <Share2 size={14} /> SHARE
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Book/chapter breadcrumb (reading mode only) */}
          {viewMode === "reading" && (
            <div
              style={{
                background: "#1a1208",
                borderTop: "2px solid #333",
                padding: "4px 16px",
              }}
            >
              <div className="flex items-center gap-1">
                <BookOpen
                  size={12}
                  style={{ color: testament === "OT" ? "#E0A22A" : "#4E8EC7" }}
                />
                <span
                  style={{
                    fontFamily: "Bangers, cursive",
                    letterSpacing: "0.05em",
                    fontSize: "0.75rem",
                    color: testament === "OT" ? "#E0A22A" : "#4E8EC7",
                  }}
                >
                  {testament === "OT" ? "OLD TESTAMENT" : "NEW TESTAMENT"}
                </span>
                <ChevronRight size={10} style={{ color: "#555" }} />
                <span
                  style={{
                    fontFamily: "Bangers, cursive",
                    letterSpacing: "0.05em",
                    fontSize: "0.75rem",
                    color: "#ddd",
                  }}
                >
                  {selectedBook.toUpperCase()}
                </span>
                <ChevronRight size={10} style={{ color: "#555" }} />
                <span
                  style={{
                    fontFamily: "Bangers, cursive",
                    letterSpacing: "0.05em",
                    fontSize: "0.75rem",
                    color: "#F2C230",
                  }}
                >
                  CH. {selectedChapter}
                </span>
                <span
                  style={{
                    fontFamily: "Bangers, cursive",
                    fontSize: "0.7rem",
                    color: "#555",
                    marginLeft: "auto",
                  }}
                >
                  {selectedChapter}/{maxChapters} CHAPTERS
                </span>
              </div>
            </div>
          )}
        </header>

        {/* Main scrollable content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ background: "#231A16" }}
        >
          {viewMode === "reading" ? (
            <>
              {/* YouTube banner — dismissible */}
              <YouTubeBanner
                show={!bannerDismissed}
                onDismiss={handleDismissBanner}
              />

              <HeroBanner
                bookName={selectedBook}
                chapter={selectedChapter}
                testament={testament}
                verseCount={verses.length}
              />
              <ComicPage
                verses={verses}
                bookName={selectedBook}
                chapter={selectedChapter}
                isLoading={versesLoading}
                testament={testament}
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
                currentVerseIndex={tts.currentVerseIndex}
              />
              {/* TTS Controls — sticky bottom bar in reading mode */}
              <TTSControls
                verses={verses}
                bookName={selectedBook}
                chapter={selectedChapter}
                tts={tts}
              />
            </>
          ) : viewMode === "bookmarks" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <BookmarksPanel
                bookmarks={bookmarks}
                onSelectBookmark={handleBookSelect}
                onToggleBookmark={handleToggleBookmark}
                onClearAll={clearAll}
              />
            </motion.div>
          ) : viewMode === "about" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <AboutPage />
            </motion.div>
          ) : viewMode === "plans" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <ReadingPlansPage onNavigate={handleBookSelect} />
            </motion.div>
          ) : (
            /* search view */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {searchKeyword.length > 2 ? (
                <SearchResults
                  verses={searchResults}
                  keyword={searchKeyword}
                  isLoading={searchLoading}
                  onSelectVerse={handleSearchVerseSelect}
                  onClose={handleCloseSearch}
                />
              ) : (
                <div
                  className="p-4 halftone-light"
                  style={{ background: "var(--cream)", minHeight: "400px" }}
                  data-ocid="search.panel"
                >
                  <div
                    className="mb-4"
                    style={{
                      borderBottom: "4px solid #111",
                      paddingBottom: "8px",
                    }}
                  >
                    <div
                      className="comic-heading text-2xl"
                      style={{ color: "#D33A2F" }}
                    >
                      VERSE SEARCH
                    </div>
                  </div>

                  <div
                    className="comic-panel p-8 flex flex-col items-center justify-center text-center"
                    style={{ background: "#1a1a1d", minHeight: "200px" }}
                    data-ocid="search.empty_state"
                  >
                    <div className="absolute inset-0 halftone opacity-20" />
                    <div
                      className="relative z-10 comic-heading-white text-3xl mb-3"
                      style={{ color: "#F2C230" }}
                    >
                      SEARCH GOD&apos;S WORD!
                    </div>
                    <div
                      className="relative z-10 font-bangers"
                      style={{
                        fontSize: "1.05rem",
                        color: "#aaa",
                        letterSpacing: "0.05em",
                        maxWidth: "480px",
                        lineHeight: 1.4,
                      }}
                    >
                      USE THE SEARCH BAR IN THE SIDEBAR TO SEARCH VERSES
                    </div>
                    <div
                      className="relative z-10 mt-3 flex items-center gap-2"
                      style={{
                        color: "#555",
                        fontFamily: "Bangers, cursive",
                        fontSize: "0.85rem",
                        letterSpacing: "0.05em",
                      }}
                    >
                      <Search size={14} />
                      TYPE A KEYWORD TO SEARCH ALL 31,102 VERSES
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Footer */}
          <footer
            style={{
              background: "#231A16",
              borderTop: "4px solid #111",
              padding: "16px 24px",
            }}
          >
            {/* Social / external links row */}
            <div
              className="flex items-center justify-center gap-6 mb-3"
              style={{
                borderBottom: "1px solid #333",
                paddingBottom: "12px",
              }}
            >
              <a
                href="https://www.youtube.com/@cruz4christ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 group transition-all duration-200"
                style={{ textDecoration: "none" }}
                data-ocid="footer.youtube.link"
              >
                <Youtube
                  size={16}
                  style={{ color: "#FF0000", flexShrink: 0 }}
                  className="group-hover:scale-110 transition-transform duration-200"
                />
                <span
                  className="font-bangers tracking-wider text-sm group-hover:text-yellow-300 transition-colors duration-200"
                  style={{ color: "#F2C230" }}
                >
                  cruz4christ
                </span>
              </a>

              <span style={{ color: "#444", fontSize: "0.7rem" }}>✦</span>

              <a
                href="https://cruz4christ.strap-up.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 group transition-all duration-200"
                style={{ textDecoration: "none" }}
                data-ocid="footer.store.link"
              >
                <ShoppingBag
                  size={16}
                  style={{ color: "#F2C230", flexShrink: 0 }}
                  className="group-hover:scale-110 transition-transform duration-200"
                />
                <span
                  className="font-bangers tracking-wider text-sm group-hover:text-yellow-300 transition-colors duration-200"
                  style={{ color: "#F2C230" }}
                >
                  Shop
                </span>
              </a>
            </div>

            {/* Bottom row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BookOpen size={18} color="#F2C230" />
                <span
                  className="font-bangers text-lg tracking-wider"
                  style={{ color: "#F2C230" }}
                >
                  COMIC BIBLE
                </span>
              </div>
              <div
                style={{
                  fontFamily: "Comic Neue, cursive",
                  fontSize: "0.8rem",
                  color: "#666",
                  textAlign: "center",
                }}
              >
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
              <div
                className="font-bangers text-xs tracking-wider"
                style={{ color: "#555" }}
              >
                READ GOD&apos;S WORD IN ACTION
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
