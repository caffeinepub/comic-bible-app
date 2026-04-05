import { ExternalLink, Heart, ShoppingBag, Youtube } from "lucide-react";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <div
      className="p-4 halftone-light"
      style={{ background: "var(--cream)", minHeight: "400px" }}
      data-ocid="about.panel"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
        style={{ borderBottom: "4px solid #111", paddingBottom: "12px" }}
      >
        <div
          className="comic-heading"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 3rem)",
            color: "#D33A2F",
            lineHeight: 1,
          }}
        >
          ABOUT CRUZN4CHRIST
        </div>
        <div
          className="font-bangers tracking-wider mt-1"
          style={{ color: "#888", fontSize: "0.9rem" }}
        >
          A MOVEMENT. A MISSION. A MESSAGE.
        </div>
      </motion.div>

      <div className="grid gap-6">
        {/* Why I Started — Panel 1 */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <div
            className="comic-panel p-6 relative overflow-hidden"
            style={{ background: "#1a1208" }}
          >
            <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />

            {/* Panel label */}
            <div
              className="font-bangers tracking-wider text-xs mb-4"
              style={{ color: "#F2C230", letterSpacing: "0.12em" }}
            >
              ✦ WHY I STARTED CRUZN4CHRIST ✦
            </div>

            {/* Speech bubble */}
            <div
              className="speech-bubble relative z-10"
              style={{ background: "white", maxWidth: "800px" }}
            >
              <p
                className="font-bangers tracking-wide"
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                  letterSpacing: "0.04em",
                  color: "#1a0a00",
                  lineHeight: 1.45,
                }}
              >
                Hey there, I&apos;m Jesus Cruz, and Cruzn4Christ started from
                the deepest pit of my life—a place of brokenness, addiction, and
                feeling miles away from grace. But God pulled me out, turning my
                mess into a message. I hit rock bottom, but through His mercy, I
                found my way to the pulpit, preaching redemption and hope.
                That&apos;s when I knew I had to create this space: a movement
                born from my own transformation, blending my testimony with
                music that stirs the soul and reaches those wandering in the
                shadows. I started it because I was once lost too, and if my
                story can light even one path back to Christ, it&apos;s all
                worth it.
              </p>
            </div>

            <div
              className="mt-5 font-bangers tracking-wider"
              style={{ color: "#F2C230", fontSize: "0.9rem" }}
            >
              — Jesus Cruz
            </div>
          </div>
        </motion.div>

        {/* Vision Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div
            className="comic-panel p-6 relative overflow-hidden"
            style={{ background: "#0e1a0e" }}
          >
            <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />

            {/* Panel label */}
            <div
              className="font-bangers tracking-wider text-xs mb-4"
              style={{ color: "#F2C230", letterSpacing: "0.12em" }}
            >
              ✦ MY VISION FOR CRUZN4CHRIST ✦
            </div>

            {/* Speech bubble */}
            <div
              className="speech-bubble relative z-10"
              style={{ background: "white", maxWidth: "800px" }}
            >
              <p
                className="font-bangers tracking-wide"
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                  letterSpacing: "0.04em",
                  color: "#1a0a00",
                  lineHeight: 1.45,
                }}
              >
                My vision is simple but powerful: to build a community where no
                one feels too far gone for God&apos;s love. Through raw
                testimonies, uplifting tracks, live events, and resources that
                meet you where you are, I see us sparking a revival—one soul at
                a time. Imagine thousands cruising through life with Christ at
                the wheel, turning pain into purpose and isolation into
                fellowship. This isn&apos;t just a profile; it&apos;s a call to
                action for the weary, the searching, and the redeemed. Join me,
                and let&apos;s cruise toward eternity together, hand in hand
                with our Savior.
              </p>
            </div>

            <div
              className="mt-5 font-bangers tracking-wider"
              style={{ color: "#F2C230", fontSize: "0.9rem" }}
            >
              — Jesus Cruz
            </div>
          </div>
        </motion.div>

        {/* Bible App mission panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <div
            className="comic-panel p-6 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1a0832 0%, #2e0e4a 100%)",
            }}
          >
            <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
            <div className="absolute inset-0 speed-lines opacity-10 pointer-events-none" />

            <div
              className="font-bangers tracking-wider text-xs mb-4"
              style={{ color: "#F2C230", letterSpacing: "0.12em" }}
            >
              ✦ THE BIBLE APP ✦
            </div>

            <div
              className="speech-bubble relative z-10"
              style={{ background: "white", maxWidth: "800px" }}
            >
              <p
                className="font-bangers tracking-wide"
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.35rem)",
                  letterSpacing: "0.04em",
                  color: "#1a0a00",
                  lineHeight: 1.45,
                }}
              >
                I wanted to make a Bible app that kids and adults can actually
                understand and have fun reading — nothing added or took away of
                course, just New!
              </p>
            </div>

            <div
              className="mt-5 font-bangers tracking-wider"
              style={{ color: "#F2C230", fontSize: "0.9rem" }}
            >
              — Jesus Cruz
            </div>
          </div>
        </motion.div>

        {/* YouTube + Store cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* YouTube card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <a
              href="https://www.youtube.com/@cruz4christ"
              target="_blank"
              rel="noopener noreferrer"
              className="comic-panel block hover:scale-[1.02] transition-transform"
              style={{
                background: "linear-gradient(135deg, #1a0a00 0%, #2a0d00 100%)",
                textDecoration: "none",
                padding: "24px",
              }}
              data-ocid="about.youtube.link"
            >
              <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
              <div className="relative z-10">
                <div
                  style={{
                    position: "absolute",
                    top: "-24px",
                    left: "-24px",
                    right: "-24px",
                    height: "6px",
                    background:
                      "repeating-linear-gradient(90deg, #D33A2F 0px, #D33A2F 20px, #111 20px, #111 22px)",
                  }}
                />
                <div className="flex items-center gap-3 mb-3">
                  <div
                    style={{
                      background: "#FF0000",
                      border: "3px solid #111",
                      boxShadow: "3px 3px 0 #111",
                      padding: "8px",
                      borderRadius: "4px",
                    }}
                  >
                    <Youtube size={24} color="white" />
                  </div>
                  <div>
                    <div
                      className="comic-heading-white"
                      style={{ fontSize: "1.4rem", color: "#F2C230" }}
                    >
                      YOUTUBE
                    </div>
                    <div
                      className="font-bangers tracking-wider"
                      style={{ color: "#aaa", fontSize: "0.8rem" }}
                    >
                      @CRUZ4CHRIST
                    </div>
                  </div>
                </div>
                <p
                  className="font-bangers tracking-wide"
                  style={{
                    color: "#ddd",
                    fontSize: "0.95rem",
                    letterSpacing: "0.04em",
                    marginBottom: "16px",
                    lineHeight: 1.4,
                  }}
                >
                  Watch sermons, devotionals, and gospel messages. Subscribe to
                  join thousands spreading the Word.
                </p>
                <div
                  className="cta-button inline-flex items-center gap-2"
                  style={{ fontSize: "0.9rem" }}
                >
                  <Youtube size={16} /> WATCH NOW <ExternalLink size={12} />
                </div>
              </div>
            </a>
          </motion.div>

          {/* Store card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <a
              href="https://cruz4christ.strap-up.app"
              target="_blank"
              rel="noopener noreferrer"
              className="comic-panel block hover:scale-[1.02] transition-transform"
              style={{
                background: "linear-gradient(135deg, #0e1a0e 0%, #152415 100%)",
                textDecoration: "none",
                padding: "24px",
              }}
              data-ocid="about.store.link"
            >
              <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
              <div className="relative z-10">
                <div
                  style={{
                    position: "absolute",
                    top: "-24px",
                    left: "-24px",
                    right: "-24px",
                    height: "6px",
                    background:
                      "repeating-linear-gradient(90deg, #F2C230 0px, #F2C230 20px, #111 20px, #111 22px)",
                  }}
                />
                <div className="flex items-center gap-3 mb-3">
                  <div
                    style={{
                      background: "#F2C230",
                      border: "3px solid #111",
                      boxShadow: "3px 3px 0 #111",
                      padding: "8px",
                      borderRadius: "4px",
                    }}
                  >
                    <ShoppingBag size={24} color="#111" />
                  </div>
                  <div>
                    <div
                      className="comic-heading-white"
                      style={{ fontSize: "1.4rem", color: "#F2C230" }}
                    >
                      OFFICIAL STORE
                    </div>
                    <div
                      className="font-bangers tracking-wider"
                      style={{ color: "#aaa", fontSize: "0.8rem" }}
                    >
                      CRUZ4CHRIST.STRAP-UP.APP
                    </div>
                  </div>
                </div>
                <p
                  className="font-bangers tracking-wide"
                  style={{
                    color: "#ddd",
                    fontSize: "0.95rem",
                    letterSpacing: "0.04em",
                    marginBottom: "16px",
                    lineHeight: 1.4,
                  }}
                >
                  Represent the movement. Shop official Cruz4Christ gear and
                  wear your faith proudly.
                </p>
                <div
                  className="cta-button inline-flex items-center gap-2"
                  style={{ fontSize: "0.9rem" }}
                >
                  <ShoppingBag size={16} /> SHOP NOW <ExternalLink size={12} />
                </div>
              </div>
            </a>
          </motion.div>
        </div>

        {/* CTA — Subscribe & Join */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <div
            className="comic-panel relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4 p-6"
            style={{
              background: "linear-gradient(135deg, #D33A2F 0%, #8B0000 100%)",
            }}
          >
            <div className="absolute inset-0 halftone opacity-30 pointer-events-none" />
            <div className="absolute inset-0 speed-lines opacity-10 pointer-events-none" />

            <div className="relative z-10 text-center sm:text-left">
              <div
                className="comic-heading-white"
                style={{ fontSize: "clamp(1.4rem, 4vw, 2.2rem)" }}
              >
                SUBSCRIBE & JOIN THE MOVEMENT!
              </div>
              <div
                className="font-bangers tracking-wider mt-1"
                style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem" }}
              >
                BE PART OF SOMETHING BIGGER THAN YOURSELF
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3">
              <a
                href="https://www.youtube.com/@cruz4christ"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button flex items-center gap-2"
                style={{ fontSize: "1rem", whiteSpace: "nowrap" }}
                data-ocid="about.subscribe.button"
              >
                <Heart size={16} fill="currentColor" /> SUBSCRIBE
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
