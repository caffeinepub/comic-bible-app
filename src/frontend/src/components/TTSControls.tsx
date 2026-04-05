import { Pause, Play, Square } from "lucide-react";
import { motion } from "motion/react";
import type { Verse } from "../backend";
import type { UseTTSReturn } from "../hooks/useTTS";

interface TTSControlsProps {
  verses: Verse[];
  bookName: string;
  chapter: number;
  tts: UseTTSReturn;
}

const RATE_OPTIONS = [
  { label: "0.75×", value: 0.75 },
  { label: "1×", value: 1.0 },
  { label: "1.25×", value: 1.25 },
  { label: "1.5×", value: 1.5 },
];

export default function TTSControls({
  verses,
  bookName,
  chapter,
  tts,
}: TTSControlsProps) {
  // Hide if speechSynthesis is not available
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return null;
  }

  const { isPlaying, isPaused, speak, pause, resume, stop, rate, setRate } =
    tts;

  const handlePlay = () => {
    speak(verses.map((v) => ({ text: v.text })));
  };

  const handlePauseResume = () => {
    if (isPaused) {
      resume();
    } else {
      pause();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "#1a0e00",
        borderTop: "3px solid #F2C230",
        padding: "10px 16px",
        position: "sticky",
        bottom: 0,
        zIndex: 30,
      }}
      data-ocid="tts.panel"
    >
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left: Now reading label */}
        <div className="flex items-center gap-2">
          {isPlaying && !isPaused && (
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#F2C230",
                flexShrink: 0,
              }}
            />
          )}
          {isPaused && (
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#888",
                flexShrink: 0,
              }}
            />
          )}
          {!isPlaying && !isPaused && (
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#444",
                flexShrink: 0,
              }}
            />
          )}
          <div
            style={{
              fontFamily: "Bangers, cursive",
              letterSpacing: "0.06em",
              fontSize: "0.85rem",
              color: isPlaying ? "#F2C230" : "#888",
            }}
          >
            {isPlaying && !isPaused
              ? `READING: ${bookName.toUpperCase()} ${chapter}`
              : isPaused
                ? `PAUSED: ${bookName.toUpperCase()} ${chapter}`
                : `LISTEN: ${bookName.toUpperCase()} ${chapter}`}
          </div>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          {/* Rate pills */}
          <div className="flex items-center gap-1" data-ocid="tts.toggle">
            {RATE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRate(opt.value)}
                style={{
                  fontFamily: "Bangers, cursive",
                  fontSize: "0.75rem",
                  letterSpacing: "0.04em",
                  padding: "3px 8px",
                  border: "2px solid",
                  borderColor: rate === opt.value ? "#F2C230" : "#444",
                  background: rate === opt.value ? "#F2C230" : "transparent",
                  color: rate === opt.value ? "#111" : "#888",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Play button */}
          <button
            type="button"
            disabled={isPlaying && !isPaused}
            onClick={handlePlay}
            title="Play from beginning"
            style={{
              background: isPlaying && !isPaused ? "#333" : "#F2C230",
              border: "2px solid #F2C230",
              color: isPlaying && !isPaused ? "#666" : "#111",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: isPlaying && !isPaused ? "not-allowed" : "pointer",
              transition: "all 0.15s ease",
              flexShrink: 0,
            }}
            data-ocid="tts.primary_button"
          >
            <Play size={16} fill={isPlaying && !isPaused ? "#666" : "#111"} />
          </button>

          {/* Pause/Resume button - only shown when playing or paused */}
          {(isPlaying || isPaused) && (
            <button
              type="button"
              onClick={handlePauseResume}
              title={isPaused ? "Resume" : "Pause"}
              style={{
                background: "transparent",
                border: "2px solid #F2C230",
                color: "#F2C230",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.15s ease",
                flexShrink: 0,
              }}
              data-ocid="tts.secondary_button"
            >
              {isPaused ? (
                <Play size={16} fill="#F2C230" />
              ) : (
                <Pause size={16} fill="#F2C230" />
              )}
            </button>
          )}

          {/* Stop button */}
          <button
            type="button"
            disabled={!isPlaying && !isPaused}
            onClick={stop}
            title="Stop"
            style={{
              background: "transparent",
              border: "2px solid",
              borderColor: !isPlaying && !isPaused ? "#333" : "#D33A2F",
              color: !isPlaying && !isPaused ? "#444" : "#D33A2F",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: !isPlaying && !isPaused ? "not-allowed" : "pointer",
              transition: "all 0.15s ease",
              flexShrink: 0,
            }}
            data-ocid="tts.delete_button"
          >
            <Square
              size={14}
              fill={!isPlaying && !isPaused ? "#444" : "#D33A2F"}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
