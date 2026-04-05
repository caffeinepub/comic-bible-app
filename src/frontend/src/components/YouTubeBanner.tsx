import { X, Youtube } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface YouTubeBannerProps {
  show: boolean;
  onDismiss: () => void;
}

export default function YouTubeBanner({ show, onDismiss }: YouTubeBannerProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          style={{ overflow: "hidden" }}
        >
          <div
            className="relative flex items-center justify-between px-4"
            style={{
              background:
                "linear-gradient(90deg, #D33A2F 0%, #B52820 40%, #1a0a00 100%)",
              borderBottom: "3px solid #111",
              minHeight: "48px",
            }}
            data-ocid="youtube_banner.panel"
          >
            {/* Halftone overlay */}
            <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />

            {/* Striped accent bar */}
            <div
              className="absolute top-0 left-0 right-0"
              style={{
                height: "4px",
                background:
                  "repeating-linear-gradient(90deg, #F2C230 0px, #F2C230 16px, #D33A2F 16px, #D33A2F 32px)",
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex items-center gap-3 flex-1 min-w-0">
              <Youtube size={20} style={{ color: "#fff", flexShrink: 0 }} />
              <span
                className="font-bangers tracking-wider"
                style={{
                  color: "white",
                  fontSize: "clamp(0.75rem, 2.5vw, 1rem)",
                  letterSpacing: "0.07em",
                  textShadow: "1px 1px 0 #000",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                🎬 WATCH CRUZ4CHRIST ON YOUTUBE — SPREADING THE GOSPEL!
              </span>
            </div>

            {/* Actions */}
            <div className="relative z-10 flex items-center gap-2 ml-3 flex-shrink-0">
              <a
                href="https://www.youtube.com/@cruz4christ"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button flex items-center gap-1"
                style={{
                  fontSize: "0.8rem",
                  padding: "4px 12px",
                  borderRadius: "20px",
                }}
                data-ocid="youtube_banner.button"
              >
                WATCH NOW
              </a>
              <button
                type="button"
                onClick={onDismiss}
                className="flex items-center justify-center hover:opacity-70 transition-opacity"
                style={{
                  width: "28px",
                  height: "28px",
                  background: "rgba(0,0,0,0.4)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderRadius: "50%",
                  color: "white",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
                aria-label="Dismiss banner"
                data-ocid="youtube_banner.close_button"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
