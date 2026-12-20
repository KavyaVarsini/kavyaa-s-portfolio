import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Trophy, Award, Sparkles, ArrowUpRight, Users } from "lucide-react";
import { publications, achievements } from "../data/portfolioData";

type RecognitionFilter = "all" | "research" | "honors";

const campusActivities = [
  {
    role: "Team Lead",
    org: "Communication Skills Training Program",
    detail: "Coordinated team activities, presentations & peer sessions",
  },
  {
    role: "Active Member",
    org: "PIX Club & Cookery Club",
    detail: "Campus creative media & student community events",
  },
  {
    role: "Volunteer",
    org: "Blood Donation Camp",
    detail: "Community health & social responsibility initiative",
  },
];

export default function ResearchAndHonors() {
  const [filter, setFilter] = useState<RecognitionFilter>("all");

  const showResearch = filter === "all" || filter === "research";
  const showHonors = filter === "all" || filter === "honors";

  return (
    <section
      id="recognition"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Editorial Header + Filter Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Research, Honors &amp; Leadership
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Published{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Research
              </span>{" "}
              &amp; Honors
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Research and Honors"
            className="inline-flex flex-wrap p-1 rounded-full border self-start lg:self-auto"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-hairline)",
            }}
          >
            {[
              { id: "all", label: "All Highlights" },
              { id: "research", label: `Research (${publications.length})` },
              { id: "honors", label: `Honors & Campus (${achievements.length})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id as RecognitionFilter)}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    active
                      ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            {/* ==============================================================
                PUBLISHED RESEARCH — ASYMMETRIC EDITORIAL FOLIO
                ============================================================== */}
            {showResearch && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-hairline)" }}>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
                    <BookOpen size={14} />
                    <span>01 · Published Research &amp; Papers</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Peer-Reviewed &amp; Scholarly Contributions
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {publications.map((pub, idx) => (
                    <motion.article
                      key={pub.title}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className={`group rounded-3xl border p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:border-[var(--accent-emerald)] ${
                        idx === 0 ? "lg:col-span-6" : "lg:col-span-6"
                      }`}
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-strong)",
                      }}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                            {pub.category}
                          </span>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {pub.venue} · {pub.year}
                          </span>
                        </div>

                        <div className="flex items-start gap-4">
                          <span className="font-condensed text-4xl font-extrabold text-[var(--accent-emerald)] opacity-45 leading-none pt-1">
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors leading-tight">
                            {pub.title}
                          </h3>
                        </div>

                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {pub.description}
                        </p>
                      </div>

                      <div
                        className="pt-4 border-t flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]"
                        style={{ borderColor: "var(--border-hairline)" }}
                      >
                        <span>Sustainable &amp; Generative AI Track</span>
                        <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                          <span>{pub.year} Edition</span>
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {/* ==============================================================
                HONORS & CAMPUS LEADERSHIP — SPATIAL BENTO GRID
                ============================================================== */}
            {showHonors && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-hairline)" }}>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
                    <Trophy size={14} />
                    <span>02 · Honors, Competitions &amp; Campus Leadership</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Academic, Hackathon &amp; Athletics
                  </span>
                </div>

                {/* Modern Bento Grid (First spotlight item spans 2 cols on desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {achievements.map((item, idx) => {
                    const isSpotlight = idx === 0;
                    return (
                      <motion.div
                        key={item.title}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.25 }}
                        className={`p-6 sm:p-7 rounded-3xl border flex flex-col justify-between gap-5 transition-colors hover:border-[var(--accent-emerald)] ${
                          isSpotlight ? "lg:col-span-2" : ""
                        }`}
                        style={{
                          backgroundColor: isSpotlight
                            ? "var(--bg-contrast)"
                            : "var(--bg-elevated)",
                          borderColor: isSpotlight
                            ? "var(--bg-contrast)"
                            : "var(--border-hairline)",
                          color: isSpotlight
                            ? "var(--text-on-contrast)"
                            : "var(--text-primary)",
                        }}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em]"
                              style={{
                                color: isSpotlight
                                  ? "#34B384"
                                  : "var(--accent-emerald)",
                              }}
                            >
                              <Award size={13} />
                              <span>{item.category}</span>
                            </span>

                            <span
                              className="font-condensed text-lg sm:text-xl font-extrabold uppercase tracking-wide px-3 py-0.5 rounded-full border"
                              style={{
                                borderColor: isSpotlight
                                  ? "rgba(52,179,132,0.45)"
                                  : "var(--border-strong)",
                                color: isSpotlight
                                  ? "#34B384"
                                  : "var(--accent-emerald)",
                              }}
                            >
                              {item.metric}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold leading-snug">
                            {item.title}
                          </h3>

                          <p
                            className="text-sm leading-relaxed"
                            style={{
                              color: isSpotlight
                                ? "var(--text-on-contrast)"
                                : "var(--text-muted)",
                              opacity: isSpotlight ? 0.85 : 1,
                            }}
                          >
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Campus Leadership & Co-Curricular Strip */}
                <div
                  className="rounded-3xl border p-6 sm:p-7"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-emerald)] mb-5">
                    <Users size={14} />
                    <span>Campus Leadership &amp; Co-Curricular Involvement</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {campusActivities.map((act) => (
                      <div
                        key={act.org}
                        className="p-4 rounded-2xl border flex flex-col justify-between gap-2"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-emerald)] font-semibold">
                            {act.role}
                          </span>
                          <Sparkles size={12} className="text-[var(--accent-sage)]" />
                        </div>
                        <h4 className="font-condensed text-xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                          {act.org}
                        </h4>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {act.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
