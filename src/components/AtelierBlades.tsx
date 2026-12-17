import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, BarChart3, Layers, User } from "lucide-react";

interface BladeChapter {
  id: string;
  index: string;
  title: string;
  serifTag: string;
  targetSection: string;
  bg: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  borderColor: string;
  highlightBadge: string;
  summary: string;
  keyPoints: string[];
  tags: string[];
  icon: React.ReactNode;
}

const chapters: BladeChapter[] = [
  {
    id: "developer",
    index: "01",
    title: "DEVELOPER",
    serifTag: "Full-Stack Architecture",
    targetSection: "#development",
    bg: "linear-gradient(170deg, #123428 0%, #0B2119 100%)",
    textColor: "#F6F3EC",
    mutedColor: "#B7C9BF",
    accentColor: "#34B384",
    borderColor: "rgba(52, 179, 132, 0.28)",
    highlightBadge: "MERN Stack Intern · Sparkout Tech",
    summary:
      "Architecting scalable web applications with React.js, Node.js, Express.js, Python Flask, MongoDB, and SQLite—grounded in OOP, DSA, and clean REST APIs.",
    keyPoints: [
      "RESTful API design & JWT authentication flows",
      "Full-stack MERN & Python Flask deployments",
      "AI-assisted development & code debugging",
    ],
    tags: ["React.js", "Node.js", "Flask", "MongoDB", "Java", "Python"],
    icon: <Code2 size={18} />,
  },
  {
    id: "analyst",
    index: "02",
    title: "DATA ANALYST",
    serifTag: "Intelligence & Research",
    targetSection: "#analytics",
    bg: "linear-gradient(170deg, #161E1A 0%, #0D1310 100%)",
    textColor: "#F6F3EC",
    mutedColor: "#A5B5AC",
    accentColor: "#34B384",
    borderColor: "rgba(242, 239, 232, 0.14)",
    highlightBadge: "Deloitte Simulation · ICBAIC'24 Author",
    summary:
      "Translating raw operational logs and structured datasets into clear decisions through SQL, Python, Deloitte forensic analysis, and published AI research.",
    keyPoints: [
      "Deloitte Data Analytics & Forensic Tech simulation",
      "Book chapter & ICBAIC'24 conference paper",
      "Relational SQLite & MySQL reporting models",
    ],
    tags: ["Python", "SQL", "SQLite", "Data Analysis", "Generative AI"],
    icon: <BarChart3 size={18} />,
  },
  {
    id: "projects",
    index: "03",
    title: "CREATIVE PROJECTS",
    serifTag: "Selected Digital Builds",
    targetSection: "#projects",
    bg: "linear-gradient(170deg, #2D3F35 0%, #1D2B23 100%)",
    textColor: "#F6F3EC",
    mutedColor: "#C8D6CE",
    accentColor: "#DDD5C7",
    borderColor: "rgba(221, 213, 199, 0.22)",
    highlightBadge: "3 Deployed Full-Stack & UI Builds",
    summary:
      "Explore the Centralized Power Loom Production & Shift Monitoring platform, ShopSphere MERN commerce architecture, and Femmora responsive fashion UI.",
    keyPoints: [
      "Power Loom Monitor · Flask + SQLite live portal",
      "ShopSphere · MERN commerce with JWT auth",
      "Femmora · Responsive Bootstrap & JS lookbook",
    ],
    tags: ["Power Loom", "ShopSphere", "Femmora", "Vercel", "PythonAnywhere"],
    icon: <Layers size={18} />,
  },
  {
    id: "about",
    index: "04",
    title: "ABOUT ME",
    serifTag: "Story & Academic Path",
    targetSection: "#about",
    bg: "linear-gradient(170deg, #EFEAE0 0%, #E4DDD0 100%)",
    textColor: "#141B17",
    mutedColor: "#526058",
    accentColor: "#0E6B4E",
    borderColor: "rgba(20, 27, 23, 0.16)",
    highlightBadge: "8.92 CGPA · 3rd / 50 Hackathon Teams",
    summary:
      "Computer Science & Data Analytics scholar at KPR College (2024–2027), KPRCAS Internal Hackathon 3rd-place winner, double centum achiever, and Kho Kho gold medalist.",
    keyPoints: [
      "B.Sc. CSDA · 8.92 Aggregate (KPR College)",
      "3rd Place among 50 teams · Internal Hackathon",
      "96% HSC with 100/100 in Economics & CS",
    ],
    tags: ["8.92 CGPA", "96% HSC", "Publications", "Leadership"],
    icon: <User size={18} />,
  },
];

export default function AtelierBlades() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(chapters[0].id);

  const navigateToSection = (targetSection: string) => {
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="chapters"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 04 · Interactive Atelier Index
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Explore Four{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Disciplines
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Hover or select any vertical blade to expand its dossier, inspect verified highlights, and step straight into that chapter.
          </p>
        </div>

        {/* ================================================================
            DESKTOP: KINETIC VERTICAL ACCORDION BLADES
            ================================================================ */}
        <div
          className="hidden lg:flex h-[540px] rounded-3xl overflow-hidden border shadow-[var(--shadow-editorial)]"
          style={{ borderColor: "var(--border-strong)" }}
        >
          {chapters.map((chapter) => {
            const isActive = activeId === chapter.id;

            return (
              <div
                key={chapter.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveId(chapter.id)}
                onFocus={() => setActiveId(chapter.id)}
                onClick={() => {
                  if (isActive) {
                    navigateToSection(chapter.targetSection);
                  } else {
                    setActiveId(chapter.id);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) {
                      navigateToSection(chapter.targetSection);
                    } else {
                      setActiveId(chapter.id);
                    }
                  }
                }}
                data-cursor={isActive ? "ENTER" : "EXPAND"}
                className={`relative h-full overflow-hidden cursor-pointer select-none border-r last:border-r-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-emerald)] ${
                  prefersReduced
                    ? ""
                    : "transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                }`}
                style={{
                  flex: isActive ? 3.4 : 0.85,
                  background: chapter.bg,
                  color: chapter.textColor,
                  borderColor: chapter.borderColor,
                }}
              >
                {/* Subtle Diagonal Ambient Sheen */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-40"
                  style={{
                    background:
                      "radial-gradient(circle at 85% 15%, rgba(255,255,255,0.12), transparent 55%)",
                  }}
                />

                {/* COMPRESSED BLADE VIEW (Vertical Spine) */}
                {!isActive && (
                  <div className="relative z-10 h-full w-full py-8 px-4 flex flex-col items-center justify-between">
                    <span
                      className="font-mono text-xs tracking-[0.2em]"
                      style={{ color: chapter.accentColor }}
                    >
                      {chapter.index}
                    </span>

                    <div className="flex-1 flex items-center justify-center">
                      <span
                        className="font-condensed text-2xl font-extrabold uppercase tracking-[0.14em] whitespace-nowrap"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                          color: chapter.textColor,
                        }}
                      >
                        {chapter.title}
                      </span>
                    </div>

                    <div
                      className="w-10 h-10 rounded-full border flex items-center justify-center"
                      style={{
                        borderColor: chapter.borderColor,
                        color: chapter.accentColor,
                      }}
                    >
                      {chapter.icon}
                    </div>
                  </div>
                )}

                {/* EXPANDED BLADE VIEW */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={chapter.id}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 h-full w-full p-9 xl:p-11 flex flex-col justify-between min-w-[420px]"
                    >
                      {/* Top Bar */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-10 h-10 rounded-full border flex items-center justify-center"
                            style={{
                              borderColor: chapter.borderColor,
                              color: chapter.accentColor,
                            }}
                          >
                            {chapter.icon}
                          </span>
                          <div>
                            <div
                              className="font-mono text-[10px] uppercase tracking-[0.22em]"
                              style={{ color: chapter.accentColor }}
                            >
                              Chapter {chapter.index}
                            </div>
                            <div
                              className="font-serif italic text-lg"
                              style={{ color: chapter.mutedColor }}
                            >
                              {chapter.serifTag}
                            </div>
                          </div>
                        </div>

                        <span
                          className="px-3.5 py-1.5 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em]"
                          style={{
                            borderColor: chapter.borderColor,
                            color: chapter.accentColor,
                          }}
                        >
                          {chapter.highlightBadge}
                        </span>
                      </div>

                      {/* Middle Content */}
                      <div className="space-y-5 my-auto py-4">
                        <h3 className="font-condensed text-5xl xl:text-6xl font-extrabold uppercase tracking-tight leading-none">
                          {chapter.title}
                        </h3>

                        <p
                          className="text-sm xl:text-base leading-relaxed max-w-xl"
                          style={{ color: chapter.mutedColor }}
                        >
                          {chapter.summary}
                        </p>

                        <ul className="space-y-2 pt-1">
                          {chapter.keyPoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2.5 text-xs xl:text-sm font-medium"
                              style={{ color: chapter.textColor }}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: chapter.accentColor }}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bottom Tags + Action CTA */}
                      <div
                        className="pt-5 border-t flex items-center justify-between gap-4"
                        style={{ borderColor: chapter.borderColor }}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {chapter.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider"
                              style={{
                                borderColor: chapter.borderColor,
                                color: chapter.mutedColor,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToSection(chapter.targetSection);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] font-semibold shrink-0 transition-transform hover:translate-x-0.5 cursor-pointer"
                          style={{
                            backgroundColor: chapter.accentColor,
                            color: chapter.id === "about" ? "#F6F3EC" : "#0B100E",
                          }}
                        >
                          <span>Enter Chapter</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ================================================================
            MOBILE & TABLET: STACKED INTERACTIVE ACCORDION
            ================================================================ */}
        <div
          className="lg:hidden rounded-2xl overflow-hidden border shadow-[var(--shadow-card)] divide-y"
          style={{
            borderColor: "var(--border-strong)",
          }}
        >
          {chapters.map((chapter) => {
            const isOpen = activeId === chapter.id;

            return (
              <div
                key={chapter.id}
                style={{
                  background: chapter.bg,
                  color: chapter.textColor,
                  borderColor: chapter.borderColor,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(chapter.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="font-mono text-xs tracking-[0.18em] shrink-0"
                      style={{ color: chapter.accentColor }}
                    >
                      {chapter.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-wide leading-none">
                        {chapter.title}
                      </h3>
                      <p
                        className="font-serif italic text-sm mt-0.5 truncate"
                        style={{ color: chapter.mutedColor }}
                      >
                        {chapter.serifTag}
                      </p>
                    </div>
                  </div>

                  <span
                    className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: chapter.borderColor,
                      color: chapter.accentColor,
                    }}
                  >
                    {chapter.icon}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 space-y-4">
                        <span
                          className="inline-block px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em]"
                          style={{
                            borderColor: chapter.borderColor,
                            color: chapter.accentColor,
                          }}
                        >
                          {chapter.highlightBadge}
                        </span>

                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: chapter.mutedColor }}
                        >
                          {chapter.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {chapter.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full border font-mono text-[10px]"
                              style={{
                                borderColor: chapter.borderColor,
                                color: chapter.mutedColor,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => navigateToSection(chapter.targetSection)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                          style={{
                            backgroundColor: chapter.accentColor,
                            color: chapter.id === "about" ? "#F6F3EC" : "#0B100E",
                          }}
                        >
                          <span>Enter Chapter</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
