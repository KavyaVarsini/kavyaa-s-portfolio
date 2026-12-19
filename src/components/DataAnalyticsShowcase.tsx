import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Database, BrainCircuit, Compass, ShieldCheck } from "lucide-react";

interface AnalyticsDomain {
  id: string;
  tag: string;
  title: string;
  credential: string;
  description: string;
  tools: string[];
  metricLabel: string;
  metricValue: string;
  bars: { label: string; value: number; note: string }[];
}

interface MilestoneNode {
  id: string;
  year: string;
  label: string;
  score: string;
  detail: string;
  x: number;
  y: number;
}

const milestonePoints: MilestoneNode[] = [
  {
    id: "sslc",
    year: "2022",
    label: "SSLC",
    score: "93%",
    detail: "MS.Vidyalaya Matriculation · Maths & Science foundation",
    x: 24,
    y: 50,
  },
  {
    id: "hsc",
    year: "2024",
    label: "HSC",
    score: "96% · 2×100",
    detail: "Double Centum (100/100) in Computer Applications & Economics",
    x: 180,
    y: 22,
  },
  {
    id: "csda",
    year: "2024–27",
    label: "B.Sc. CSDA",
    score: "8.92 CGPA",
    detail: "KPR College · Highest Academic Performer Certificate",
    x: 336,
    y: 26,
  },
];

const analyticsDomains: AnalyticsDomain[] = [
  {
    id: "industrial",
    tag: "Operational Telemetry",
    title: "Production & Shift Operations Analytics",
    credential: "Centralized Power Loom System · Python + SQLite",
    description:
      "Structured shift logs, worker assignments, and daily loom production records into relational SQLite tables with automated CSV audit exports and shift scheduling logic.",
    tools: ["Python", "SQLite", "SQL Aggregations", "Production Logging"],
    metricLabel: "Featured Operational Build",
    metricValue: "Flask + SQLite Engine",
    bars: [
      { label: "Worker & Shift Tracking", value: 94, note: "Centralized scheduling logs" },
      { label: "Daily Production Records", value: 90, note: "Loom output monitoring" },
      { label: "Audit CSV Coverage", value: 100, note: "Structured shift & salary export" },
    ],
  },
  {
    id: "deloitte",
    tag: "Enterprise Auditing",
    title: "Data Analysis & Forensic Technology",
    credential: "Deloitte Job Simulation (via Forage) · Jan 2026",
    description:
      "Completed practical enterprise data analysis and forensic technology tasks simulating real-world anomaly investigation and structured dataset interpretation.",
    tools: ["Data Analysis", "Forensic Technology", "SQL", "Python"],
    metricLabel: "Credential Verification",
    metricValue: "kK8vZYTZxRkmouL3T",
    bars: [
      { label: "Data Cleaning & Audit", value: 92, note: "Deloitte simulation task" },
      { label: "Anomaly Inspection", value: 88, note: "Forensic technology lens" },
      { label: "Insight Reporting", value: 95, note: "Decision-ready summaries" },
    ],
  },
  {
    id: "research",
    tag: "AI & Academic Inquiry",
    title: "Sustainable & Generative AI Pipelines",
    credential: "Book Chapter & ICBAIC'24 Paper · 2024",
    description:
      "Investigated carbon-aware cloud data structures for Sustainable AI and calibrated large-language-model workflows inside enterprise analytics pipelines.",
    tools: ["Python", "Java", "Generative AI", "Green Data Analytics"],
    metricLabel: "Peer-Reviewed Output",
    metricValue: "2 Publications (2024)",
    bars: [
      { label: "SSLC Foundation (2022)", value: 93, note: "93% aggregate" },
      { label: "HSC Economics & CS (2024)", value: 96, note: "96% · 100/100 Centums" },
      { label: "B.Sc. CSDA (2024–2027)", value: 89.2, note: "8.92 Aggregate" },
    ],
  },
  {
    id: "ux-research",
    tag: "Quantitative UX",
    title: "Competitive & Customer Research",
    credential: "Lloyds Banking Group Simulation · Jan 2026",
    description:
      "Bridged data interpretation with user experience design by conducting competitive benchmarking, survey structuring, and customer journey synthesis.",
    tools: ["Competitive Analysis", "User Research", "Survey Design", "SQL / MongoDB"],
    metricLabel: "Forage Simulation Code",
    metricValue: "4RqgSbtQ7FDR2EFx7",
    bars: [
      { label: "Competitive Matrix", value: 90, note: "Feature & flow benchmarking" },
      { label: "Survey Synthesis", value: 86, note: "Structured user feedback" },
      { label: "UX Iteration Loop", value: 94, note: "Applied in Femmora & ShopSphere" },
    ],
  },
];

const pipelineModes = {
  python: {
    label: "Python & Flask Pipeline",
    steps: [
      "1. Ingest shift & loom logs via Flask routes",
      "2. Validate & aggregate daily worker metrics in Python",
      "3. Export audit-ready CSV & visual dashboard summaries",
    ],
  },
  sql: {
    label: "SQL & Relational Schema",
    steps: [
      "1. Normalize worker, loom & shift tables in SQLite",
      "2. Query daily output joins & salary computations",
      "3. Enforce relational integrity across production audits",
    ],
  },
};

const verifiedAnalyticsTools = [
  { name: "Python", note: "Flask & analytical scripting" },
  { name: "SQL & SQLite", note: "Relational queries & shift logs" },
  { name: "MySQL", note: "Structured DBMS & modeling" },
  { name: "Java", note: "HackerRank verified · OOP logic" },
  { name: "MongoDB", note: "Document pipelines & CRUD" },
  { name: "Data Analysis", note: "Deloitte Forage certified" },
];

export default function DataAnalyticsShowcase() {
  const [selectedId, setSelectedId] = useState(analyticsDomains[0].id);
  const [activeNodeId, setActiveNodeId] = useState<string>(milestonePoints[1].id);
  const [pipelineTab, setPipelineTab] = useState<"python" | "sql">("python");

  const current =
    analyticsDomains.find((d) => d.id === selectedId) || analyticsDomains[0];
  const activeNode =
    milestonePoints.find((m) => m.id === activeNodeId) || milestonePoints[1];

  return (
    <section
      id="analytics"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 08 · Data Analytics &amp; Intelligence
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Analytical{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Precision
              </span>{" "}
              &amp; Research
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Grounded in my B.Sc. Computer Science with Data Analytics degree (8.92 aggregate), Deloitte simulation, and published AI research—translating structured data into operational clarity.
          </p>
        </div>

        {/* Distinct Dark Forest-Charcoal Analytical Console Surface */}
        <div className="rounded-3xl p-6 sm:p-10 bg-[#0F1713] text-[#F2EFE8] border border-[#34B384]/25 shadow-[var(--shadow-editorial)]">
          {/* Top Domain Tabs */}
          <div className="flex flex-wrap gap-2.5 pb-6 border-b border-[#F2EFE8]/12 mb-8">
            {analyticsDomains.map((domain) => {
              const active = domain.id === selectedId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedId(domain.id)}
                  className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                    active
                      ? "bg-[#34B384] text-[#0B100E] border-[#34B384] font-semibold"
                      : "bg-[#F2EFE8]/5 text-[#9AA8A0] border-[#F2EFE8]/10 hover:text-[#F2EFE8] hover:border-[#F2EFE8]/25"
                  }`}
                >
                  {domain.tag}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Narrative & SQL/Python Pipeline Toggle */}
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34B384] mb-2">
                  <BarChart3 size={14} />
                  <span>{current.credential}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F6F3EC] leading-tight">
                  {current.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#C8D2CC] leading-relaxed">
                {current.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {current.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-[#34B384]/12 border border-[#34B384]/30 font-mono text-[11px] text-[#84A98C]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Interactive Python vs SQL Pipeline Toggle */}
              <div className="p-4 rounded-2xl bg-[#16201B] border border-[#F2EFE8]/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA8A0]">
                    Workflow Inspection
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#0B100E] border border-white/10">
                    {(["python", "sql"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPipelineTab(mode)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                          pipelineTab === mode
                            ? "bg-[#34B384] text-[#0B100E] font-semibold"
                            : "text-[#9AA8A0] hover:text-white"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs text-[#C8D2CC] font-mono">
                  {pipelineModes[pipelineTab].steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#F2EFE8]/12 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AA8A0]">
                    {current.metricLabel}
                  </div>
                  <div className="font-condensed text-2xl font-bold tracking-wide text-[#34B384] mt-0.5">
                    {current.metricValue}
                  </div>
                </div>
                <ShieldCheck size={24} className="text-[#34B384]/70" />
              </div>
            </motion.div>

            {/* Right Interactive SVG Telemetry & Hoverable Milestones */}
            <motion.div
              key={`${current.id}-viz`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 p-6 rounded-2xl bg-[#16201B] border border-[#F2EFE8]/10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9AA8A0]">
                  Analytical Composition
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#34B384]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34B384] animate-pulse" />
                  Portfolio Verified
                </span>
              </div>

              {/* Dynamic Horizontal Architectural Bars */}
              <div className="space-y-4">
                {current.bars.map((bar, idx) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F2EFE8]">{bar.label}</span>
                      <span className="font-mono text-[11px] text-[#84A98C]">{bar.note}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#0B100E] overflow-hidden border border-[#F2EFE8]/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.value}%` }}
                        transition={{
                          duration: 0.75,
                          delay: idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="h-full rounded-full"
                        style={{
                          background:
                            idx === 1
                              ? "linear-gradient(90deg, #34B384, #84A98C)"
                              : "linear-gradient(90deg, #0E6B4E, #34B384)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Milestone Sparkline with Hover Tooltips */}
              <div className="pt-4 border-t border-[#F2EFE8]/10 space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AA8A0]">
                  <span>Interactive Quantitative Trajectory</span>
                  <span className="text-[#34B384]">Hover or tap nodes</span>
                </div>

                {/* Live Tooltip Readout Card */}
                <div className="p-3 rounded-xl bg-[#0B100E]/90 border border-[#34B384]/35 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#34B384]">
                      {activeNode.year} · {activeNode.label}
                    </span>
                    <p className="text-xs text-[#C8D2CC] mt-0.5">{activeNode.detail}</p>
                  </div>
                  <span className="font-condensed text-xl font-bold text-[#F6F3EC] px-2.5 py-0.5 rounded-full bg-[#34B384]/15 border border-[#34B384]/30">
                    {activeNode.score}
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 76"
                  className="w-full h-20 overflow-visible"
                  role="img"
                  aria-label="Interactive academic progression from 93 percent SSLC to 96 percent HSC and 8.92 aggregate in B.Sc. Computer Science with Data Analytics"
                >
                  <defs>
                    <linearGradient id="sparkFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#34B384" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#34B384" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 24 50 C 90 42, 125 22, 180 22 C 240 22, 285 28, 336 26 L 336 72 L 24 72 Z"
                    fill="url(#sparkFill)"
                  />

                  <motion.path
                    d="M 24 50 C 90 42, 125 22, 180 22 C 240 22, 285 28, 336 26"
                    fill="none"
                    stroke="#34B384"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />

                  {/* Active Crosshair */}
                  <line
                    x1={activeNode.x}
                    y1={activeNode.y}
                    x2={activeNode.x}
                    y2="72"
                    stroke="#34B384"
                    strokeOpacity="0.55"
                    strokeDasharray="3 3"
                  />

                  {/* Interactive Milestone Points */}
                  {milestonePoints.map((pt) => {
                    const isFocused = pt.id === activeNode.id;
                    return (
                      <g
                        key={pt.id}
                        tabIndex={0}
                        role="button"
                        aria-label={`${pt.label} ${pt.year}: ${pt.score}`}
                        onMouseEnter={() => setActiveNodeId(pt.id)}
                        onFocus={() => setActiveNodeId(pt.id)}
                        onClick={() => setActiveNodeId(pt.id)}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                        {isFocused && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="9"
                            fill="#34B384"
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isFocused ? 5.5 : 4}
                          fill={isFocused ? "#34B384" : "#F2EFE8"}
                          stroke="#0B100E"
                          strokeWidth="1.5"
                        />
                        <text
                          x={pt.x}
                          y="70"
                          textAnchor="middle"
                          fill={isFocused ? "#34B384" : "#9AA8A0"}
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Bottom Verified Analytics Toolchain Strip */}
          <div className="mt-8 pt-6 border-t border-[#F2EFE8]/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {verifiedAnalyticsTools.map((item) => (
              <div
                key={item.name}
                className="p-3.5 rounded-xl bg-[#16201B]/80 border border-[#F2EFE8]/8 hover:border-[#34B384]/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-condensed text-base font-bold uppercase tracking-wide text-[#F2EFE8]">
                    {item.name}
                  </span>
                  {item.name.includes("SQL") ? (
                    <Database size={12} className="text-[#34B384]" />
                  ) : item.name === "Data Analysis" ? (
                    <Compass size={12} className="text-[#34B384]" />
                  ) : (
                    <BrainCircuit size={12} className="text-[#84A98C]" />
                  )}
                </div>
                <p className="font-mono text-[10px] text-[#9AA8A0] leading-snug">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
