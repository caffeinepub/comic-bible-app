import { motion } from "motion/react";

interface HeroBannerProps {
  bookName: string;
  chapter: number;
  testament: "OT" | "NT";
  verseCount: number;
}

export default function HeroBanner({
  bookName,
  chapter,
  testament,
  verseCount,
}: HeroBannerProps) {
  const isOT = testament === "OT";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden"
      style={{
        borderBottom: "4px solid #111",
        minHeight: "200px",
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-bible-banner.dim_1200x300.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: isOT
            ? "linear-gradient(135deg, rgba(179,38,36,0.85) 0%, rgba(208,58,47,0.7) 40%, rgba(240,122,42,0.6) 75%, rgba(242,194,48,0.4) 100%)"
            : "linear-gradient(135deg, rgba(30,50,120,0.85) 0%, rgba(58,116,184,0.7) 40%, rgba(78,142,199,0.6) 75%, rgba(75,95,165,0.4) 100%)",
        }}
      />
      {/* Halftone overlay */}
      <div className="absolute inset-0 halftone opacity-30" />
      {/* Speed lines */}
      <div className="absolute inset-0 speed-lines opacity-20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center py-8 px-4 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <div
            className="inline-block px-4 py-1 mb-3"
            style={{
              background: isOT ? "#E0A22A" : "#4E8EC7",
              border: "3px solid #111",
              boxShadow: "3px 3px 0 #111",
              fontFamily: "Bangers, cursive",
              letterSpacing: "0.1em",
              color: "#111",
              fontSize: "0.85rem",
            }}
          >
            {isOT ? "⚡ OLD TESTAMENT ⚡" : "✦ NEW TESTAMENT ✦"}
          </div>
        </motion.div>

        <motion.h1
          className="comic-heading-white"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.8rem)",
            lineHeight: 1.1,
            maxWidth: "700px",
          }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          READ GOD&apos;S WORD IN ACTION!
        </motion.h1>

        <motion.div
          className="comic-heading-white mt-1"
          style={{
            fontSize: "clamp(1.1rem, 3vw, 2rem)",
            color: "#FFD84A",
            textShadow: "2px 2px 0 #111, -1px -1px 0 #111",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          — {bookName.toUpperCase()} CHAPTER {chapter} —
        </motion.div>

        {verseCount > 0 && (
          <motion.div
            className="mt-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.3 }}
          >
            <span
              style={{
                background: "rgba(0,0,0,0.6)",
                border: "2px solid #F2C230",
                color: "#F2C230",
                fontFamily: "Bangers, cursive",
                letterSpacing: "0.08em",
                padding: "3px 12px",
                fontSize: "0.85rem",
              }}
            >
              {verseCount} VERSES
            </span>
          </motion.div>
        )}
      </div>

      {/* Comic border top accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "6px",
          background: isOT
            ? "repeating-linear-gradient(90deg, #F2C230 0px, #F2C230 20px, #D33A2F 20px, #D33A2F 40px)"
            : "repeating-linear-gradient(90deg, #4E8EC7 0px, #4E8EC7 20px, #7A4BB3 20px, #7A4BB3 40px)",
          borderBottom: "2px solid #111",
        }}
      />
    </motion.div>
  );
}
