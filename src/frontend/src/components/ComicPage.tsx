import { Bookmark } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import type { Verse } from "../backend";

interface ComicPageProps {
  verses: Verse[];
  bookName: string;
  chapter: number;
  isLoading: boolean;
  testament: "OT" | "NT";
  bookmarks?: Array<{ book: string; chapter: number; verse: number }>;
  onToggleBookmark?: (verse: Verse) => void;
  currentVerseIndex?: number;
}

type PanelStyle = "speech" | "caption" | "wide" | "action" | "narration";

function getPanelStyle(verse: Verse, index: number): PanelStyle {
  const text = verse.text;
  const hasQuote =
    text.includes('"') ||
    text.includes("'") ||
    text.toLowerCase().startsWith("and god said") ||
    text.toLowerCase().startsWith("he said") ||
    text.toLowerCase().startsWith("she said") ||
    text.toLowerCase().includes("said,");
  const isShort = text.length < 80;
  const isLong = text.length > 200;

  if (hasQuote && isShort) return "speech";
  if (isLong) return "wide";
  if (index % 7 === 0) return "action";
  if (hasQuote) return "speech";
  return index % 3 === 1 ? "narration" : "caption";
}

function getPanelBackground(
  style: PanelStyle,
  testament: "OT" | "NT",
  index: number,
): string {
  if (style === "action") {
    return index % 2 === 0
      ? "linear-gradient(135deg, #fff9ee 0%, #ffe8a0 50%, #ffcc44 100%)"
      : "linear-gradient(135deg, #eef4ff 0%, #c8ddff 50%, #7aaaff 100%)";
  }
  if (testament === "OT") {
    const bgs = [
      "linear-gradient(135deg, #fffbf0 0%, #fff5d9 100%)",
      "linear-gradient(135deg, #fff8e8 0%, #ffeec2 100%)",
      "linear-gradient(135deg, #fffff0 0%, #fff3c0 100%)",
    ];
    return bgs[index % bgs.length];
  }
  const bgs = [
    "linear-gradient(135deg, #f0f5ff 0%, #d8eaff 100%)",
    "linear-gradient(135deg, #eef4ff 0%, #ddeeff 100%)",
    "linear-gradient(135deg, #f5f0ff 0%, #e2d8ff 100%)",
  ];
  return bgs[index % bgs.length];
}

function VerseRef({
  book,
  chapter,
  verse,
}: { book: string; chapter: bigint; verse: bigint }) {
  return (
    <div className="verse-ref">
      {book.substring(0, 3).toUpperCase()} {chapter.toString()}:
      {verse.toString()}
    </div>
  );
}

function BookmarkBtn({
  isBookmarked,
  onToggle,
}: {
  isBookmarked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      title={isBookmarked ? "Remove bookmark" : "Bookmark this verse"}
      className="bookmark-btn"
      style={{
        position: "absolute",
        top: "6px",
        left: "6px",
        zIndex: 20,
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "2px",
        opacity: isBookmarked ? 1 : 0,
        transition: "opacity 0.2s ease, transform 0.15s ease",
      }}
      data-ocid="verses.toggle"
    >
      <Bookmark
        size={16}
        fill={isBookmarked ? "#F2C230" : "transparent"}
        color={isBookmarked ? "#F2C230" : "#888"}
        strokeWidth={2.5}
      />
    </button>
  );
}

function getHighlightStyle(isHighlighted: boolean): React.CSSProperties {
  if (!isHighlighted) return {};
  return {
    boxShadow:
      "0 0 0 3px #F2C230, 0 0 12px rgba(242,194,48,0.5), 5px 5px 0 #111",
    transition: "box-shadow 0.3s ease",
  };
}

function SpeechBubblePanel({
  verse,
  index,
  testament,
  isBookmarked,
  onToggleBookmark,
  isHighlighted,
}: {
  verse: Verse;
  index: number;
  testament: "OT" | "NT";
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isHighlighted: boolean;
}) {
  const bg = getPanelBackground("speech", testament, index);
  return (
    <motion.div
      className="comic-panel panel-bookmarkable relative flex flex-col justify-center p-4"
      style={{
        background: bg,
        minHeight: "120px",
        ...getHighlightStyle(isHighlighted),
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <BookmarkBtn isBookmarked={isBookmarked} onToggle={onToggleBookmark} />
      <VerseRef book={verse.book} chapter={verse.chapter} verse={verse.verse} />
      <div className="speech-bubble mt-2" style={{ maxWidth: "90%" }}>
        <p
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.04em",
            fontSize: "clamp(0.8rem, 1.5vw, 0.95rem)",
            lineHeight: 1.4,
            color: "#111",
            textTransform: "uppercase",
          }}
        >
          {verse.text}
        </p>
      </div>
    </motion.div>
  );
}

function CaptionPanel({
  verse,
  index,
  testament,
  isBookmarked,
  onToggleBookmark,
  isHighlighted,
}: {
  verse: Verse;
  index: number;
  testament: "OT" | "NT";
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isHighlighted: boolean;
}) {
  const bg = getPanelBackground("caption", testament, index);
  return (
    <motion.div
      className="comic-panel panel-bookmarkable relative flex flex-col justify-between p-3"
      style={{
        background: bg,
        minHeight: "120px",
        ...getHighlightStyle(isHighlighted),
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <BookmarkBtn isBookmarked={isBookmarked} onToggle={onToggleBookmark} />
      <VerseRef book={verse.book} chapter={verse.chapter} verse={verse.verse} />
      <div className="caption-box mt-6">
        <p
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.03em",
            fontSize: "clamp(0.75rem, 1.4vw, 0.9rem)",
            lineHeight: 1.4,
            color: "#111",
            textTransform: "uppercase",
          }}
        >
          {verse.text}
        </p>
      </div>
    </motion.div>
  );
}

function WidePanel({
  verse,
  index,
  testament,
  isBookmarked,
  onToggleBookmark,
  isHighlighted,
}: {
  verse: Verse;
  index: number;
  testament: "OT" | "NT";
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isHighlighted: boolean;
}) {
  const bg = getPanelBackground("wide", testament, index);
  return (
    <motion.div
      className="comic-panel panel-bookmarkable relative flex flex-col justify-end p-4"
      style={{
        background: bg,
        minHeight: "100px",
        ...getHighlightStyle(isHighlighted),
      }}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
    >
      <BookmarkBtn isBookmarked={isBookmarked} onToggle={onToggleBookmark} />
      <VerseRef book={verse.book} chapter={verse.chapter} verse={verse.verse} />
      <div
        style={{
          background: "rgba(0,0,0,0.05)",
          border: "3px solid #111",
          padding: "10px 14px",
          marginTop: "10px",
        }}
      >
        <p
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.04em",
            fontSize: "clamp(0.8rem, 1.5vw, 0.95rem)",
            lineHeight: 1.5,
            color: "#111",
            textTransform: "uppercase",
          }}
        >
          {verse.text}
        </p>
      </div>
    </motion.div>
  );
}

function ActionPanel({
  verse,
  index,
  testament,
  isBookmarked,
  onToggleBookmark,
  isHighlighted,
}: {
  verse: Verse;
  index: number;
  testament: "OT" | "NT";
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isHighlighted: boolean;
}) {
  const isOT = testament === "OT";
  return (
    <motion.div
      className="comic-panel panel-bookmarkable relative overflow-hidden"
      style={{
        minHeight: "150px",
        ...getHighlightStyle(isHighlighted),
      }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
    >
      {/* Radial burst background */}
      <div
        className="absolute inset-0"
        style={{
          background: isOT
            ? "radial-gradient(ellipse at center, #fff9e0 0%, #ffd84a 35%, #ff8a2a 65%, #d33a2f 85%, #1a0000 100%)"
            : "radial-gradient(ellipse at center, #f0f8ff 0%, #7ab8ff 35%, #2f79c9 65%, #1a1a8a 85%, #000020 100%)",
          opacity: 0.8,
        }}
      />
      {/* Speed lines */}
      <div className="absolute inset-0 speed-lines opacity-40" />
      {/* Halftone */}
      <div className="absolute inset-0 halftone opacity-20" />

      <BookmarkBtn isBookmarked={isBookmarked} onToggle={onToggleBookmark} />
      <VerseRef book={verse.book} chapter={verse.chapter} verse={verse.verse} />

      <div className="relative z-10 flex items-center justify-center h-full p-6">
        <p
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.06em",
            fontSize: "clamp(0.9rem, 2vw, 1.2rem)",
            lineHeight: 1.3,
            color: isOT ? "#111" : "#fff",
            textShadow: isOT
              ? "1px 1px 0 rgba(255,255,255,0.5)"
              : "1px 1px 0 rgba(0,0,0,0.8)",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          {verse.text}
        </p>
      </div>
    </motion.div>
  );
}

function NarrationPanel({
  verse,
  index,
  testament,
  isBookmarked,
  onToggleBookmark,
  isHighlighted,
}: {
  verse: Verse;
  index: number;
  testament: "OT" | "NT";
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isHighlighted: boolean;
}) {
  const isOT = testament === "OT";
  return (
    <motion.div
      className="comic-panel panel-bookmarkable relative flex flex-col p-3"
      style={{
        background: isOT ? "#2a1800" : "#001428",
        minHeight: "120px",
        ...getHighlightStyle(isHighlighted),
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <div className="absolute inset-0 halftone opacity-15" />
      <BookmarkBtn isBookmarked={isBookmarked} onToggle={onToggleBookmark} />
      <VerseRef book={verse.book} chapter={verse.chapter} verse={verse.verse} />
      <div
        className="relative z-10 mt-6"
        style={{
          borderLeft: `4px solid ${isOT ? "#E0A22A" : "#4E8EC7"}`,
          paddingLeft: "10px",
        }}
      >
        <p
          style={{
            fontFamily: "Bangers, cursive",
            letterSpacing: "0.04em",
            fontSize: "clamp(0.8rem, 1.5vw, 0.95rem)",
            lineHeight: 1.45,
            color: isOT ? "#F2C230" : "#7ab8ff",
            textTransform: "uppercase",
          }}
        >
          {verse.text}
        </p>
      </div>
    </motion.div>
  );
}

interface PanelGroup {
  layout: "2col" | "3col" | "single" | "wide+2" | "1+wide";
  verses: Verse[];
}

function groupVerses(verses: Verse[]): PanelGroup[] {
  const groups: PanelGroup[] = [];
  let i = 0;

  const layouts: Array<PanelGroup["layout"]> = [
    "wide+2",
    "2col",
    "3col",
    "single",
    "1+wide",
    "2col",
    "wide+2",
    "3col",
  ];
  let layoutIdx = 0;

  while (i < verses.length) {
    const layout = layouts[layoutIdx % layouts.length];
    layoutIdx++;

    let count = 2;
    if (layout === "single") count = 1;
    else if (layout === "3col") count = 3;
    else if (layout === "wide+2") count = 3;
    else if (layout === "1+wide") count = 2;
    else count = 2;

    const available = verses.slice(i, i + count);
    if (available.length === 0) break;

    groups.push({ layout, verses: available });
    i += available.length;
  }

  return groups;
}

interface PanelRowProps {
  group: PanelGroup;
  globalOffset: number;
  testament: "OT" | "NT";
  bookmarks?: Array<{ book: string; chapter: number; verse: number }>;
  onToggleBookmark?: (verse: Verse) => void;
  currentVerseIndex: number;
}

function ComicPanelRow({
  group,
  globalOffset,
  testament,
  bookmarks = [],
  onToggleBookmark,
  currentVerseIndex,
}: PanelRowProps) {
  const { layout, verses } = group;

  const checkBookmarked = (verse: Verse) =>
    bookmarks.some(
      (b) =>
        b.book === verse.book &&
        b.chapter === Number(verse.chapter) &&
        b.verse === Number(verse.verse),
    );

  const renderPanel = (verse: Verse, idx: number) => {
    const globalIdx = globalOffset + idx;
    const style = getPanelStyle(verse, globalIdx);
    const bm = checkBookmarked(verse);
    const isHighlighted = currentVerseIndex === globalIdx;
    const onToggle = onToggleBookmark
      ? () => onToggleBookmark(verse)
      : () => {};

    switch (style) {
      case "speech":
        return (
          <SpeechBubblePanel
            key={`v${verse.verse}`}
            verse={verse}
            index={globalIdx}
            testament={testament}
            isBookmarked={bm}
            onToggleBookmark={onToggle}
            isHighlighted={isHighlighted}
          />
        );
      case "action":
        return (
          <ActionPanel
            key={`v${verse.verse}`}
            verse={verse}
            index={globalIdx}
            testament={testament}
            isBookmarked={bm}
            onToggleBookmark={onToggle}
            isHighlighted={isHighlighted}
          />
        );
      case "narration":
        return (
          <NarrationPanel
            key={`v${verse.verse}`}
            verse={verse}
            index={globalIdx}
            testament={testament}
            isBookmarked={bm}
            onToggleBookmark={onToggle}
            isHighlighted={isHighlighted}
          />
        );
      case "wide":
        return (
          <WidePanel
            key={`v${verse.verse}`}
            verse={verse}
            index={globalIdx}
            testament={testament}
            isBookmarked={bm}
            onToggleBookmark={onToggle}
            isHighlighted={isHighlighted}
          />
        );
      default:
        return (
          <CaptionPanel
            key={`v${verse.verse}`}
            verse={verse}
            index={globalIdx}
            testament={testament}
            isBookmarked={bm}
            onToggleBookmark={onToggle}
            isHighlighted={isHighlighted}
          />
        );
    }
  };

  if (layout === "single" || verses.length === 1) {
    return <div className="mb-2">{renderPanel(verses[0], 0)}</div>;
  }

  if (layout === "wide+2" && verses.length >= 3) {
    return (
      <div className="mb-2">
        <div className="panel-grid-row panel-row-2 mb-2">
          {renderPanel(verses[0], 0)}
          {renderPanel(verses[1], 1)}
        </div>
        <div>{renderPanel(verses[2], 2)}</div>
      </div>
    );
  }

  if (layout === "1+wide" && verses.length >= 2) {
    return (
      <div className="panel-grid-row panel-row-alt mb-2">
        {renderPanel(verses[0], 0)}
        {renderPanel(verses[1], 1)}
      </div>
    );
  }

  if (layout === "3col" && verses.length >= 3) {
    return (
      <div
        className="panel-grid-row mb-2"
        style={{
          gridTemplateColumns: "1fr 1fr 1fr",
          display: "grid",
          gap: "8px",
        }}
      >
        {verses.map((v, idx) => renderPanel(v, idx))}
      </div>
    );
  }

  // Default: 2-col
  return (
    <div className="panel-grid-row panel-row-2 mb-2">
      {verses.map((v, idx) => renderPanel(v, idx))}
    </div>
  );
}

function LoadingComicPanel() {
  return (
    <div
      className="comic-panel p-6 flex flex-col items-center justify-center"
      style={{ minHeight: "200px" }}
      data-ocid="verses.loading_state"
    >
      <div className="halftone absolute inset-0 opacity-40" />
      <div
        className="relative z-10 comic-heading text-4xl animate-pulse"
        style={{ color: "#D33A2F" }}
      >
        LOADING...
      </div>
      <div
        className="relative z-10 mt-3"
        style={{
          fontFamily: "Bangers, cursive",
          fontSize: "1rem",
          color: "#888",
          letterSpacing: "0.08em",
        }}
      >
        FETCHING THE SACRED TEXTS...
      </div>
    </div>
  );
}

function EmptyComicPanel({ book, chapter }: { book: string; chapter: number }) {
  return (
    <div
      className="comic-panel p-6 flex flex-col items-center justify-center"
      style={{ minHeight: "200px", background: "#1a1a1d" }}
      data-ocid="verses.empty_state"
    >
      <div className="absolute inset-0 halftone opacity-20" />
      <div
        className="relative z-10 comic-heading-white text-3xl"
        style={{ color: "#F2C230" }}
      >
        TO BE CONTINUED...
      </div>
      <div
        className="relative z-10 mt-2"
        style={{
          fontFamily: "Bangers, cursive",
          fontSize: "0.95rem",
          color: "#888",
          letterSpacing: "0.05em",
        }}
      >
        NO VERSES FOUND FOR {book.toUpperCase()} CH. {chapter}
      </div>
    </div>
  );
}

export default function ComicPage({
  verses,
  bookName,
  chapter,
  isLoading,
  testament,
  bookmarks = [],
  onToggleBookmark,
  currentVerseIndex = -1,
}: ComicPageProps) {
  const groups = useMemo(() => groupVerses(verses), [verses]);

  if (isLoading) {
    return (
      <div
        className="p-4 halftone-light"
        style={{ background: "var(--cream)" }}
      >
        <LoadingComicPanel />
      </div>
    );
  }

  if (verses.length === 0) {
    return (
      <div
        className="p-4 halftone-light"
        style={{ background: "var(--cream)" }}
      >
        <EmptyComicPanel book={bookName} chapter={chapter} />
      </div>
    );
  }

  let offset = 0;
  return (
    <motion.div
      key={`${bookName}-${chapter}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-4 halftone-light"
      style={{ background: "var(--cream)" }}
      data-ocid="verses.panel"
    >
      {/* Chapter title inside comic page */}
      <div
        className="mb-4 flex items-center gap-3"
        style={{
          borderBottom: "4px solid #111",
          paddingBottom: "8px",
        }}
      >
        <div
          className="comic-heading text-2xl"
          style={{
            color: testament === "OT" ? "#B57A1F" : "#4B5FA5",
          }}
        >
          {bookName.toUpperCase()} — CHAPTER {chapter}
        </div>
        <div
          style={{
            background: testament === "OT" ? "#E0A22A" : "#4E8EC7",
            border: "2px solid #111",
            padding: "2px 8px",
            fontFamily: "Bangers, cursive",
            fontSize: "0.8rem",
            letterSpacing: "0.05em",
            color: "#111",
          }}
        >
          {testament === "OT" ? "OLD TESTAMENT" : "NEW TESTAMENT"}
        </div>
      </div>

      {groups.map((group, gi) => {
        const startVerse = group.verses[0];
        const groupKey = startVerse
          ? `group-${startVerse.book}-${startVerse.chapter}-${startVerse.verse}`
          : `group-${gi}`;
        const element = (
          <ComicPanelRow
            key={groupKey}
            group={group}
            globalOffset={offset}
            testament={testament}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
            currentVerseIndex={currentVerseIndex}
          />
        );
        offset += group.verses.length;
        return element;
      })}
    </motion.div>
  );
}
