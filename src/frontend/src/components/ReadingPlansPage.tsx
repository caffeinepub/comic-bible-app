import { Progress } from "@/components/ui/progress";
import { CheckCircle, ChevronDown, ChevronUp, Circle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { BOOK_CHAPTERS, NT_BOOKS, OT_BOOKS } from "../data/bibleBooks";

interface DayEntry {
  day: number;
  label: string;
  book: string;
  chapter: number;
}

interface Plan {
  id: string;
  title: string;
  subtitle: string;
  totalDays: number;
  color: string;
  bgColor: string;
  entries: DayEntry[];
}

// ----- Plan generators -----

function generateNTPlan(): DayEntry[] {
  const entries: DayEntry[] = [];
  const allChapters: { book: string; chapter: number }[] = [];
  for (const book of NT_BOOKS) {
    const count = BOOK_CHAPTERS[book] || 1;
    for (let c = 1; c <= count; c++) {
      allChapters.push({ book, chapter: c });
    }
  }

  const total = allChapters.length;
  const perDay = Math.ceil(total / 30);

  for (let day = 1; day <= 30; day++) {
    const startIdx = (day - 1) * perDay;
    if (startIdx >= total) break;
    const endIdx = Math.min(startIdx + perDay - 1, total - 1);
    const start = allChapters[startIdx];
    const end = allChapters[endIdx];

    let label: string;
    if (start.book === end.book) {
      if (start.chapter === end.chapter) {
        label = `${start.book} ${start.chapter}`;
      } else {
        label = `${start.book} ${start.chapter}-${end.chapter}`;
      }
    } else {
      label = `${start.book} ${start.chapter} – ${end.book} ${end.chapter}`;
    }

    entries.push({ day, label, book: start.book, chapter: start.chapter });
  }
  return entries;
}

function generate90DayPlan(): DayEntry[] {
  const entries: DayEntry[] = [];
  const allChapters: { book: string; chapter: number }[] = [];
  const allBooks = [...OT_BOOKS, ...NT_BOOKS];
  for (const book of allBooks) {
    const count = BOOK_CHAPTERS[book] || 1;
    for (let c = 1; c <= count; c++) {
      allChapters.push({ book, chapter: c });
    }
  }

  const total = allChapters.length;
  const perDay = Math.ceil(total / 90);

  for (let day = 1; day <= 90; day++) {
    const startIdx = (day - 1) * perDay;
    if (startIdx >= total) break;
    const endIdx = Math.min(startIdx + perDay - 1, total - 1);
    const start = allChapters[startIdx];
    const end = allChapters[endIdx];

    let label: string;
    if (start.book === end.book) {
      if (start.chapter === end.chapter) {
        label = `${start.book} ${start.chapter}`;
      } else {
        label = `${start.book} ${start.chapter}-${end.chapter}`;
      }
    } else {
      label = `${start.book} ${start.chapter} – ${end.book} ${end.chapter}`;
    }

    entries.push({ day, label, book: start.book, chapter: start.chapter });
  }
  return entries;
}

function generate1YearPlan(): DayEntry[] {
  const entries: DayEntry[] = [];
  const allChapters: { book: string; chapter: number }[] = [];
  const allBooks = [...OT_BOOKS, ...NT_BOOKS];
  for (const book of allBooks) {
    const count = BOOK_CHAPTERS[book] || 1;
    for (let c = 1; c <= count; c++) {
      allChapters.push({ book, chapter: c });
    }
  }

  const total = allChapters.length;

  for (let day = 1; day <= 365; day++) {
    const basePerDay = Math.floor(total / 365);
    const remainder = total % 365;
    const startIdx =
      day <= remainder
        ? (day - 1) * (basePerDay + 1)
        : remainder * (basePerDay + 1) + (day - 1 - remainder) * basePerDay;

    if (startIdx >= total) break;
    const perThisDay = day <= remainder ? basePerDay + 1 : basePerDay;
    const endIdx = Math.min(startIdx + perThisDay - 1, total - 1);
    const start = allChapters[startIdx];
    const end = allChapters[endIdx];

    let label: string;
    if (start.book === end.book) {
      if (start.chapter === end.chapter) {
        label = `${start.book} ${start.chapter}`;
      } else {
        label = `${start.book} ${start.chapter}-${end.chapter}`;
      }
    } else {
      label = `${start.book} ${start.chapter} – ${end.book} ${end.chapter}`;
    }

    entries.push({ day, label, book: start.book, chapter: start.chapter });
  }
  return entries;
}

// Lazy-init plans so they only generate once
let _plans: Plan[] | null = null;
function getPlans(): Plan[] {
  if (_plans) return _plans;
  _plans = [
    {
      id: "nt-30",
      title: "30-DAY NEW TESTAMENT",
      subtitle: "Matthew to Revelation in 30 days",
      totalDays: 30,
      color: "#4E8EC7",
      bgColor: "linear-gradient(135deg, #0a1a2e 0%, #0e2040 100%)",
      entries: generateNTPlan(),
    },
    {
      id: "full-90",
      title: "90-DAY FULL BIBLE",
      subtitle: "All 66 books in 90 days",
      totalDays: 90,
      color: "#D33A2F",
      bgColor: "linear-gradient(135deg, #1a0a00 0%, #2a0d00 100%)",
      entries: generate90DayPlan(),
    },
    {
      id: "full-1year",
      title: "1-YEAR FULL BIBLE",
      subtitle: "All 66 books in 365 days",
      totalDays: 365,
      color: "#F2C230",
      bgColor: "linear-gradient(135deg, #1a1208 0%, #2a1e08 100%)",
      entries: generate1YearPlan(),
    },
  ];
  return _plans;
}

function loadProgress(planId: string): Set<number> {
  try {
    const raw = localStorage.getItem(`plans_progress_${planId}`);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as number[];
    return new Set(arr);
  } catch {
    return new Set();
  }
}

function saveProgress(planId: string, completed: Set<number>): void {
  try {
    localStorage.setItem(
      `plans_progress_${planId}`,
      JSON.stringify([...completed]),
    );
  } catch {
    // ignore
  }
}

interface ReadingPlansPageProps {
  onNavigate: (book: string, chapter: number) => void;
}

export default function ReadingPlansPage({
  onNavigate,
}: ReadingPlansPageProps) {
  const plans = useMemo(() => getPlans(), []);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, Set<number>>>(
    () => {
      const map: Record<string, Set<number>> = {};
      for (const p of plans) {
        map[p.id] = loadProgress(p.id);
      }
      return map;
    },
  );
  const [expandedSections, setExpandedSections] = useState<Set<number>>(
    () => new Set([1]),
  );

  const selectedPlan = plans.find((p) => p.id === selectedPlanId) ?? null;

  const toggleDay = useCallback((planId: string, day: number) => {
    setProgressMap((prev) => {
      const current = new Set(prev[planId] ?? []);
      if (current.has(day)) {
        current.delete(day);
      } else {
        current.add(day);
      }
      saveProgress(planId, current);
      return { ...prev, [planId]: current };
    });
  }, []);

  const toggleSection = useCallback((section: number) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  }, []);

  const getProgressPct = useCallback(
    (plan: Plan) => {
      const completed = progressMap[plan.id]?.size ?? 0;
      return Math.round((completed / plan.totalDays) * 100);
    },
    [progressMap],
  );

  const getSectionSize = (plan: Plan) => {
    if (plan.totalDays <= 30) return plan.totalDays;
    if (plan.totalDays <= 90) return 10;
    return 30;
  };

  return (
    <div
      className="p-4 halftone-light"
      style={{ background: "var(--cream)", minHeight: "400px" }}
      data-ocid="plans.panel"
    >
      {/* Header */}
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
            color: "#B57A1F",
            lineHeight: 1,
          }}
        >
          READING PLANS
        </div>
        <div
          className="font-bangers tracking-wider mt-1"
          style={{ color: "#888", fontSize: "0.9rem" }}
        >
          CHOOSE YOUR BIBLE READING JOURNEY
        </div>
      </motion.div>

      {/* Plan selection cards */}
      <div className="grid gap-4 mb-6 sm:grid-cols-3">
        {plans.map((plan, i) => {
          const pct = getProgressPct(plan);
          const isSelected = selectedPlanId === plan.id;
          return (
            <motion.button
              type="button"
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="comic-panel text-left w-full cursor-pointer hover:scale-[1.02] transition-transform"
              style={{
                background: plan.bgColor,
                padding: "16px",
                outline: isSelected ? `3px solid ${plan.color}` : "none",
                outlineOffset: "2px",
              }}
              onClick={() => setSelectedPlanId(isSelected ? null : plan.id)}
              data-ocid={`plans.item.${i + 1}`}
            >
              <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
              <div className="relative z-10">
                <div
                  className="comic-heading-white"
                  style={{
                    fontSize: "1.1rem",
                    color: plan.color,
                    lineHeight: 1.1,
                  }}
                >
                  {plan.title}
                </div>
                <div
                  className="font-bangers tracking-wide mt-1"
                  style={{ color: "#aaa", fontSize: "0.75rem" }}
                >
                  {plan.subtitle}
                </div>

                {/* Progress */}
                <div className="mt-3">
                  <div className="flex justify-between mb-1">
                    <span
                      className="font-bangers"
                      style={{
                        color: "#ddd",
                        fontSize: "0.7rem",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {progressMap[plan.id]?.size ?? 0} / {plan.totalDays} DAYS
                    </span>
                    <span
                      className="font-bangers"
                      style={{ color: plan.color, fontSize: "0.7rem" }}
                    >
                      {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>

                {isSelected && (
                  <div
                    className="mt-3 font-bangers tracking-wider text-center"
                    style={{
                      background: plan.color,
                      color: "#111",
                      padding: "4px 8px",
                      border: "2px solid #111",
                      fontSize: "0.75rem",
                    }}
                  >
                    ✓ SELECTED — SEE SCHEDULE BELOW
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Day list for selected plan */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            key={selectedPlan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <div className="comic-panel" style={{ background: "#1a1208" }}>
              <div className="absolute inset-0 halftone opacity-15 pointer-events-none" />

              {/* Plan header */}
              <div
                className="relative z-10 flex items-center justify-between p-4"
                style={{ borderBottom: "3px solid #333" }}
              >
                <div
                  className="comic-heading-white"
                  style={{ fontSize: "1.4rem", color: selectedPlan.color }}
                >
                  {selectedPlan.title}
                </div>
                <div
                  className="font-bangers tracking-wider"
                  style={{ color: "#888", fontSize: "0.8rem" }}
                >
                  {progressMap[selectedPlan.id]?.size ?? 0} /{" "}
                  {selectedPlan.totalDays} COMPLETE
                </div>
              </div>

              {/* Grouped day entries */}
              <div className="relative z-10 p-4 max-h-[60vh] overflow-y-auto comic-scroll">
                {(() => {
                  const sectionSize = getSectionSize(selectedPlan);
                  const numSections = Math.ceil(
                    selectedPlan.entries.length / sectionSize,
                  );
                  return Array.from({ length: numSections }, (_, si) => {
                    const sectionDays = selectedPlan.entries.slice(
                      si * sectionSize,
                      (si + 1) * sectionSize,
                    );
                    const sectionNum = si + 1;
                    const isExpanded = expandedSections.has(sectionNum);
                    const startDay = sectionDays[0]?.day ?? 0;
                    const endDay =
                      sectionDays[sectionDays.length - 1]?.day ?? 0;
                    const sectionCompleted = sectionDays.filter((e) =>
                      progressMap[selectedPlan.id]?.has(e.day),
                    ).length;

                    return (
                      <div key={sectionNum} className="mb-3">
                        {/* Section header (only show if multiple sections) */}
                        {numSections > 1 && (
                          <button
                            type="button"
                            className="w-full flex items-center justify-between px-3 py-2 mb-1 hover:opacity-80 transition-opacity"
                            style={{
                              background: "rgba(255,255,255,0.06)",
                              border: "2px solid #333",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleSection(sectionNum)}
                            data-ocid="plans.section.toggle"
                          >
                            <span
                              className="font-bangers tracking-wider"
                              style={{
                                color: selectedPlan.color,
                                fontSize: "0.85rem",
                              }}
                            >
                              DAYS {startDay}–{endDay}
                            </span>
                            <div className="flex items-center gap-2">
                              <span
                                className="font-bangers"
                                style={{ color: "#888", fontSize: "0.7rem" }}
                              >
                                {sectionCompleted}/{sectionDays.length}
                              </span>
                              {isExpanded ? (
                                <ChevronUp size={14} color="#aaa" />
                              ) : (
                                <ChevronDown size={14} color="#aaa" />
                              )}
                            </div>
                          </button>
                        )}

                        <AnimatePresence initial={false}>
                          {(numSections === 1 || isExpanded) && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.25 }}
                              style={{ overflow: "hidden" }}
                            >
                              <div className="grid gap-2">
                                {sectionDays.map((entry) => {
                                  const isDone =
                                    progressMap[selectedPlan.id]?.has(
                                      entry.day,
                                    ) ?? false;
                                  return (
                                    <div
                                      key={entry.day}
                                      className="flex items-center gap-3 px-3 py-2"
                                      style={{
                                        background: isDone
                                          ? "rgba(242,194,48,0.08)"
                                          : "rgba(255,255,255,0.03)",
                                        border: isDone
                                          ? `2px solid ${selectedPlan.color}`
                                          : "2px solid #333",
                                      }}
                                    >
                                      {/* Day number */}
                                      <div
                                        className="font-bangers tracking-wider flex-shrink-0"
                                        style={{
                                          color: selectedPlan.color,
                                          fontSize: "0.8rem",
                                          minWidth: "50px",
                                        }}
                                      >
                                        DAY {entry.day}
                                      </div>

                                      {/* Label — navigate on click */}
                                      <button
                                        type="button"
                                        className="flex-1 text-left font-bangers tracking-wide hover:opacity-70 transition-opacity"
                                        style={{
                                          color: isDone ? "#888" : "#ddd",
                                          fontSize: "0.85rem",
                                          letterSpacing: "0.04em",
                                          textDecoration: isDone
                                            ? "line-through"
                                            : "none",
                                          background: "none",
                                          border: "none",
                                          cursor: "pointer",
                                          padding: 0,
                                        }}
                                        onClick={() =>
                                          onNavigate(entry.book, entry.chapter)
                                        }
                                        data-ocid="plans.day.button"
                                      >
                                        {entry.label}
                                      </button>

                                      {/* Check / uncheck */}
                                      <button
                                        type="button"
                                        className="flex-shrink-0 hover:scale-110 transition-transform"
                                        onClick={() =>
                                          toggleDay(selectedPlan.id, entry.day)
                                        }
                                        aria-label={
                                          isDone
                                            ? "Mark incomplete"
                                            : "Mark complete"
                                        }
                                        style={{
                                          background: "none",
                                          border: "none",
                                          cursor: "pointer",
                                          padding: "2px",
                                        }}
                                        data-ocid="plans.toggle"
                                      >
                                        {isDone ? (
                                          <CheckCircle
                                            size={20}
                                            style={{
                                              color: selectedPlan.color,
                                            }}
                                          />
                                        ) : (
                                          <Circle
                                            size={20}
                                            style={{ color: "#555" }}
                                          />
                                        )}
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selectedPlan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="comic-panel p-8 flex flex-col items-center justify-center text-center"
          style={{ background: "#1a1a1d", minHeight: "150px" }}
          data-ocid="plans.empty_state"
        >
          <div className="absolute inset-0 halftone opacity-20" />
          <div
            className="relative z-10 comic-heading-white text-2xl"
            style={{ color: "#F2C230" }}
          >
            SELECT A PLAN TO BEGIN YOUR JOURNEY!
          </div>
          <div
            className="relative z-10 font-bangers mt-2"
            style={{
              color: "#666",
              letterSpacing: "0.05em",
              fontSize: "0.9rem",
            }}
          >
            CHOOSE ONE OF THE THREE PLANS ABOVE
          </div>
        </motion.div>
      )}
    </div>
  );
}
