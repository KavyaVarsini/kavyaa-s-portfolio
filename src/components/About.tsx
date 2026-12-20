import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";
import portraitImg from "../assets/avatar.png";
import { personalInfo, educationTimeline } from "../data/portfolioData";

export default function About() {
  const [noteIdx, setNoteIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNoteIdx((prev) => (prev + 1) % personalInfo.speechNotes.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 05 · Editorial Biography
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Built on Logic,{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Curiosity &amp; Data
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            {/* Compact Interactive Highlight Card */}
            <button
              type="button"
              onClick={() =>
                setNoteIdx((prev) => (prev + 1) % personalInfo.speechNotes.length)
              }
              data-cursor="NEXT NOTE"
              className="w-full max-w-md flex items-center gap-4 p-4 rounded-2xl border text-left transition-all hover:border-[var(--accent-emerald)] cursor-pointer"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="relative w-14 h-14 shrink-0 rounded-full flex items-center justify-center">
                <div className="emerald-pulse-ring" />
                <img
                  src={portraitImg}
                  alt="Kavya Varsini S"
                  className="w-14 h-14 rounded-full object-cover object-top border"
                  style={{ borderColor: "var(--accent-emerald)" }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-emerald)] font-semibold">
                    Quick Highlight
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    0{noteIdx + 1}/0{personalInfo.speechNotes.length}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={noteIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate"
                  >
                    {personalInfo.speechNotes[noteIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </button>
          </div>
        </div>

        {/* Split-Screen Biography + Academic Journey Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Editorial Story & Key Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
              <p className="font-serif text-2xl sm:text-[1.7rem] leading-snug text-[var(--text-primary)]">
                {personalInfo.aboutNarrative.whoIAm}
              </p>
              <p>{personalInfo.aboutNarrative.problemSolving}</p>
              <p>{personalInfo.aboutNarrative.whatIBuild}</p>
              <p>{personalInfo.aboutNarrative.aspirations}</p>
            </div>

            {/* Verified Academic Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div
                className="p-4 sm:p-5 rounded-xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="font-condensed text-3xl sm:text-4xl font-extrabold text-[var(--accent-emerald)]">
                  8.92
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
                  B.Sc. CGPA
                </div>
              </div>
              <div
                className="p-4 sm:p-5 rounded-xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="font-condensed text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
                  96%
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
                  HSC Aggregate
                </div>
              </div>
              <div
                className="p-4 sm:p-5 rounded-xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="font-condensed text-3xl sm:text-4xl font-extrabold text-[var(--accent-sage)]">
                  2×100
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
                  XII Centums
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Personal Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)] mb-6">
              <GraduationCap size={15} />
              <span>Academic &amp; Milestone Timeline</span>
            </div>

            <div
              className="relative pl-7 border-l space-y-6"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {/* Internship Milestone Top Node */}
              <div className="relative">
                <span
                  className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full border-2"
                  style={{
                    backgroundColor: "var(--accent-emerald)",
                    borderColor: "var(--bg-primary)",
                  }}
                />
                <div
                  className="p-5 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--accent-emerald)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-emerald)] font-semibold">
                      <Briefcase size={12} />
                      06/2026 – 07/2026
                    </span>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                      Internship
                    </span>
                  </div>
                  <h3 className="font-condensed text-xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                    MERN Stack Intern · Sparkout Tech Solutions
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    Built full-stack MongoDB, Express, React &amp; Node.js web apps, integrated REST APIs, and managed Git/GitHub workflows.
                  </p>
                </div>
              </div>

              {/* Education Nodes */}
              {educationTimeline.map((edu) => (
                <div key={edu.degree} className="relative">
                  <span
                    className="absolute -left-[33px] top-1.5 w-3 h-3 rounded-full border-2"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--accent-sage)",
                    }}
                  />
                  <div
                    className="p-5 rounded-xl border transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {edu.year}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent-emerald)]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                      {edu.institution}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2.5 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
