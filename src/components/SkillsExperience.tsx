import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillClusters, type SkillCluster } from "../data/portfolioData";
import { MagneticWrapper } from "./MagneticButton";

type FilterCategory = "All" | SkillCluster["id"];

const filterTabs: FilterCategory[] = [
  "All",
  "Programming",
  "Data Analytics",
  "Web Development",
  "Databases",
  "Tools & Platforms",
];

export default function SkillsExperience() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const visibleClusters =
    activeFilter === "All"
      ? skillClusters
      : skillClusters.filter((cluster) => cluster.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header + Skill Category Filter Pills */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
                Section 09 · Technical Matrix
              </p>
              <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
                Interactive{" "}
                <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                  Skills
                </span>{" "}
                &amp; Craft
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-muted)]">
              Filter by discipline to inspect how each language, framework, database, and analytical tool connects directly to real project deliverables.
            </p>
          </div>

          {/* Skill Filter Pills */}
          <div
            role="tablist"
            aria-label="Skill Categories"
            className="flex flex-wrap gap-2 pb-4 border-b"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {filterTabs.map((tab) => {
              const selected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                    selected
                      ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)] border-[var(--bg-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Clusters */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleClusters.map((cluster) => (
              <motion.div
                key={cluster.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-2xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                      {cluster.label}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {cluster.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--accent-emerald)]">
                    {cluster.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cluster.items.map((skill) => (
                    <MagneticWrapper key={skill.name} strength={0.18}>
                      <div
                        className="group px-3.5 py-2.5 rounded-xl border transition-all hover:border-[var(--accent-emerald)]"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div className="font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                          {skill.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {skill.context}
                        </div>
                      </div>
                    </MagneticWrapper>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
