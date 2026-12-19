import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Terminal,
  Activity,
} from "lucide-react";
import { experiences } from "../data/portfolioData";

interface StackLayer {
  id: string;
  label: string;
  summary: string;
  technologies: { name: string; usage: string }[];
}

interface ProjectPipeline {
  id: string;
  name: string;
  subtitle: string;
  nodes: {
    stage: string;
    tech: string;
    detail: string;
    targetLayerId: string;
  }[];
}

const projectPipelines: ProjectPipeline[] = [
  {
    id: "powerloom",
    name: "Power Loom Monitor",
    subtitle: "Flask · SQLite Operational System",
    nodes: [
      {
        stage: "01 · Client UI",
        tech: "HTML5 · CSS3 · JS",
        detail: "Shift dashboard, worker logs & CSV exports",
        targetLayerId: "frameworks",
      },
      {
        stage: "02 · API & Logic",
        tech: "Python · Flask",
        detail: "Auth sessions, shift scheduling & salary rules",
        targetLayerId: "languages",
      },
      {
        stage: "03 · Persistence",
        tech: "SQLite",
        detail: "Relational shift, worker & production tables",
        targetLayerId: "databases",
      },
    ],
  },
  {
    id: "shopsphere",
    name: "ShopSphere",
    subtitle: "MERN Stack E-Commerce",
    nodes: [
      {
        stage: "01 · Client UI",
        tech: "React.js",
        detail: "Dynamic catalog filter & cart state UI",
        targetLayerId: "frameworks",
      },
      {
        stage: "02 · API & Auth",
        tech: "Node.js · Express · JWT",
        detail: "RESTful endpoints & token guard middleware",
        targetLayerId: "tooling",
      },
      {
        stage: "03 · Persistence",
        tech: "MongoDB",
        detail: "Indexed users, products, cart & orders",
        targetLayerId: "databases",
      },
    ],
  },
  {
    id: "femmora",
    name: "Femmora",
    subtitle: "Responsive Fashion UI",
    nodes: [
      {
        stage: "01 · Layout",
        tech: "HTML5 · Bootstrap",
        detail: "Responsive mobile-first retail storefront",
        targetLayerId: "frameworks",
      },
      {
        stage: "02 · Client Logic",
        tech: "JavaScript (ES6+)",
        detail: "Real-time search & interactive cart drawer",
        targetLayerId: "languages",
      },
      {
        stage: "03 · Standards",
        tech: "Git · GitHub · SEO",
        detail: "Semantic structure & Vercel deployment",
        targetLayerId: "tooling",
      },
    ],
  },
];

const architectureLayers: StackLayer[] = [
  {
    id: "languages",
    label: "01 · Programming Languages",
    summary:
      "Strong multi-paradigm foundation across Python, Java, JavaScript, and structured problem solving.",
    technologies: [
      { name: "JavaScript (ES6+)", usage: "ShopSphere, Femmora, Sparkout MERN apps" },
      { name: "Python", usage: "Flask scheduling engine & analytics pipelines" },
      { name: "Java", usage: "HackerRank certified · OOP & algorithmic design" },
      { name: "OOP & DSA", usage: "Clean modular architecture & problem solving" },
    ],
  },
  {
    id: "frameworks",
    label: "02 · Frameworks & UI Systems",
    summary:
      "Building responsive client SPAs and structured server-side web applications.",
    technologies: [
      { name: "React.js", usage: "Component architecture & stateful e-commerce UI" },
      { name: "Node.js & Express.js", usage: "RESTful API routes, JWT auth & middleware" },
      { name: "Flask", usage: "Production, worker & shift monitoring platform" },
      { name: "HTML, CSS & Bootstrap", usage: "Responsive layouts & editorial UI systems" },
    ],
  },
  {
    id: "databases",
    label: "03 · Database Engineering",
    summary:
      "Designing relational and document-oriented schemas for reliable CRUD & reporting.",
    technologies: [
      { name: "MongoDB", usage: "Document collections for ShopSphere & internship" },
      { name: "SQLite", usage: "Shift logs, salary audits & CSV exports in Power Loom" },
      { name: "SQL & Relational DBMS", usage: "Normalized tables, joins & query modeling" },
      { name: "CRUD & Indexing", usage: "Reliable state persistence & auditability" },
    ],
  },
  {
    id: "tooling",
    label: "04 · Engineering Practices",
    summary:
      "Version control, API contracts, and AI-assisted debugging workflows.",
    technologies: [
      { name: "Git & GitHub", usage: "Branching, pull workflows & source repositories" },
      { name: "REST APIs & JWT", usage: "Stateless authentication & CRUD contracts" },
      { name: "AI-Assisted Debugging", usage: "be10x certified · faster diagnosis & QA" },
      { name: "VS Code", usage: "Daily full-stack & Python development workspace" },
    ],
  },
];

export default function DevelopmentShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeLayerId, setActiveLayerId] = useState(architectureLayers[0].id);
  const [activePipelineId, setActivePipelineId] = useState(projectPipelines[0].id);

  const activeLayer =
    architectureLayers.find((l) => l.id === activeLayerId) || architectureLayers[0];
  const activePipeline =
    projectPipelines.find((p) => p.id === activePipelineId) || projectPipelines[0];

  return (
    <section
      id="development"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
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
            Inspect live system pipelines across my deployed builds and explore the languages, frameworks, and databases behind them—backed by hands-on internship engineering.
          </p>
        </div>

        {/* ================================================================
            LIVE ANIMATED ARCHITECTURE FLOW SIMULATOR
            ================================================================ */}
        <div
          className="p-6 sm:p-8 rounded-3xl border shadow-[var(--shadow-card)]"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-strong)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b mb-6" style={{ borderColor: "var(--border-hairline)" }}>
            <div className="flex items-center gap-2.5">
              <Activity size={16} className="text-[var(--accent-emerald)]" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-emerald)] block">
                  Live Architecture Signal Flow
                </span>
                <span className="font-serif italic text-lg text-[var(--text-primary)]">
                  {activePipeline.subtitle}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectPipelines.map((pipe) => {
                const selected = pipe.id === activePipelineId;
                return (
                  <button
                    key={pipe.id}
                    type="button"
                    onClick={() => setActivePipelineId(pipe.id)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
                      selected
                        ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)] border-[var(--bg-contrast)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-hairline)]"
                    }`}
                  >
                    {pipe.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Stage Animated Node Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {activePipeline.nodes.map((node, idx) => (
              <div key={node.stage} className="contents">
                <button
                  type="button"
                  onClick={() => setActiveLayerId(node.targetLayerId)}
                  className={`md:col-span-3 p-4 rounded-2xl border text-left transition-all cursor-pointer hover:-translate-y-0.5 ${
                    activeLayerId === node.targetLayerId
                      ? "border-[var(--accent-emerald)] shadow-[var(--shadow-card)]"
                      : ""
                  }`}
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor:
                      activeLayerId === node.targetLayerId
                        ? "var(--accent-emerald)"
                        : "var(--border-hairline)",
                  }}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-emerald)] mb-1.5">
                    <span>{node.stage}</span>
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
                  </div>
                  <div className="font-condensed text-xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                    {node.tech}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-snug">
                    {node.detail}
                  </p>
                </button>

                {idx < activePipeline.nodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:flex md:col-span-1 items-center justify-center relative h-6"
                  >
                    <div
                      className="w-full h-[1.5px]"
                      style={{ backgroundColor: "var(--border-strong)" }}
                    />
                    {!prefersReduced && (
                      <motion.span
                        key={`${activePipeline.id}-${idx}`}
                        initial={{ left: "0%", opacity: 0 }}
                        animate={{
                          left: ["0%", "100%"],
                          opacity: [0, 1, 1, 0],
                        }}
                        transition={{
                          duration: 1.8,
                          repeat: Infinity,
                          delay: idx * 0.45,
                          ease: "easeInOut",
                        }}
                        className="absolute w-2.5 h-2.5 rounded-full -translate-x-1/2 shadow-[0_0_10px_var(--accent-emerald)]"
                        style={{ backgroundColor: "var(--accent-emerald)" }}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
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
              <div
                className="flex items-center justify-between gap-4 pb-5 border-b mb-6"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-emerald)]">
                    Active Blueprint Layer
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
                    {activeLayer.label}
                  </h3>
                </div>
                <div
                  className="w-11 h-11 rounded-full border flex items-center justify-center text-[var(--accent-emerald)]"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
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

            <div
              className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-muted)]"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <span>Click any pipeline node above to inspect its stack layer</span>
              <span className="text-[var(--accent-emerald)]">Verified Production Builds</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
