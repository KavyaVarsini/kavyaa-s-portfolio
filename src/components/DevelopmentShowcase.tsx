import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Code2, Database, Layers, Terminal } from "lucide-react";
import { experiences } from "../data/portfolioData";

interface StackLayer {
  id: string;
  label: string;
  summary: string;
  technologies: { name: string; usage: string }[];
}

const architectureLayers: StackLayer[] = [
  {
    id: "languages",
    label: "01 · Programming Languages",
    summary: "Strong multi-paradigm foundation across systems, object-oriented, and web scripting languages.",
    technologies: [
      { name: "JavaScript (ES6+)", usage: "ShopSphere, Femmora, Sparkout MERN apps" },
      { name: "Python", usage: "Flask scheduling engine & analytics pipelines" },
      { name: "Java", usage: "HackerRank certified · OOP & algorithmic design" },
      { name: "C / C++", usage: "Core CS, Data Structures & memory fundamentals" },
    ],
  },
  {
    id: "frameworks",
    label: "02 · Frameworks & UI Systems",
    summary: "Building responsive client SPAs and structured server-side web applications.",
    technologies: [
      { name: "React.js", usage: "Component architecture & stateful e-commerce UI" },
      { name: "Node.js & Express.js", usage: "RESTful API routes, JWT auth & middleware" },
      { name: "Flask", usage: "Industrial production & shift monitoring platform" },
      { name: "Tailwind CSS & Bootstrap", usage: "Responsive layouts & editorial UI systems" },
    ],
  },
  {
    id: "databases",
    label: "03 · Database Engineering",
    summary: "Designing relational and document-oriented schemas for reliable CRUD & reporting.",
    technologies: [
      { name: "MongoDB", usage: "Document collections for ShopSphere & internship" },
      { name: "SQLite", usage: "Shift logs, salary audits & CSV exports in Power Loom" },
      { name: "MySQL & SQL", usage: "Normalized tables, joins & relational DBMS" },
      { name: "Database Modeling", usage: "Schema design & query optimization" },
    ],
  },
  {
    id: "tooling",
    label: "04 · Engineering Practices",
    summary: "Version control, API contracts, and structured problem solving.",
    technologies: [
      { name: "Git & GitHub", usage: "Branching, pull workflows & open repositories" },
      { name: "REST APIs & JWT", usage: "Stateless authentication & CRUD contracts" },
      { name: "DSA & OOP", usage: "HackerRank Problem Solving verified" },
      { name: "VS Code", usage: "Daily full-stack & Python development workspace" },
    ],
  },
];

export default function DevelopmentShowcase() {
  const [activeLayerId, setActiveLayerId] = useState(architectureLayers[0].id);
  const activeLayer =
    architectureLayers.find((l) => l.id === activeLayerId) || architectureLayers[0];

  return (
    <section
      id="development"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 07 · Software Engineering
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Full-Stack{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Development
              </span>{" "}
              Wall
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-muted)]">
            A structured look at the languages, frameworks, and database systems behind my production builds—backed by hands-on internship engineering, not arbitrary skill percentages.
          </p>
        </div>

        {/* Interactive Architecture Blueprint Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Layer Selector + Internship Highlight */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              {architectureLayers.map((layer) => {
                const selected = layer.id === activeLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      selected ? "shadow-[var(--shadow-card)]" : "opacity-80 hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor: selected ? "var(--bg-contrast)" : "var(--bg-elevated)",
                      borderColor: selected ? "var(--bg-contrast)" : "var(--border-hairline)",
                      color: selected ? "var(--text-on-contrast)" : "var(--text-primary)",
                    }}
                  >
                    <div>
                      <div className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                        {layer.label}
                      </div>
                      <div
                        className="text-xs mt-1 line-clamp-1"
                        style={{
                          color: selected ? "var(--text-on-contrast)" : "var(--text-muted)",
                          opacity: selected ? 0.8 : 1,
                        }}
                      >
                        {layer.technologies.map((t) => t.name).join(" · ")}
                      </div>
                    </div>
                    <Terminal size={16} className="shrink-0 opacity-70" />
                  </button>
                );
              })}
            </div>

            {/* Verified Internship Card */}
            {experiences.map((exp) => (
              <div
                key={exp.company}
                className="p-6 rounded-2xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                    <Briefcase size={12} />
                    Industry Experience
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                    <Calendar size={12} />
                    {exp.duration}
                  </span>
                </div>

                <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-emerald)] mt-0.5">
                  {exp.company} · {exp.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-[var(--accent-emerald)] shrink-0 mt-0.5"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Interactive Technology Wall Grid */}
          <motion.div
            key={activeLayer.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border flex flex-col justify-between"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b mb-6" style={{ borderColor: "var(--border-hairline)" }}>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-emerald)]">
                    Active Blueprint Layer
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
                    {activeLayer.label}
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-full border flex items-center justify-center text-[var(--accent-emerald)]" style={{ borderColor: "var(--border-hairline)" }}>
                  {activeLayer.id === "databases" ? (
                    <Database size={18} />
                  ) : activeLayer.id === "frameworks" ? (
                    <Layers size={18} />
                  ) : (
                    <Code2 size={18} />
                  )}
                </div>
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-7">
                {activeLayer.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeLayer.technologies.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="p-5 rounded-xl border transition-colors hover:border-[var(--accent-emerald)]"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
                    </div>
                    <h4 className="font-condensed text-xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                      {tech.name}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {tech.usage}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Architecture Pipeline Strip */}
            <div
              className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-muted)]"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <span>React / Bootstrap UI → Express / Flask API → MongoDB / SQLite</span>
              <span className="text-[var(--accent-emerald)]">Verified Production Builds</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
