import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw, Code2, BarChart3, Layers, User } from "lucide-react";

interface DoorConfig {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  targetSection: string;
  doorBg: string;
  moldingBorder: string;
  panelBg: string;
  highlightFact: string;
  previewSummary: string;
  tags: string[];
  icon: React.ReactNode;
  pattern: "paneled" | "fluted" | "gallery" | "atelier";
}

const doors: DoorConfig[] = [
  {
    id: "developer",
    roman: "I",
    title: "DEVELOPER",
    subtitle: "Full-Stack Architecture",
    targetSection: "#development",
    doorBg: "linear-gradient(165deg, #13392C 0%, #0B231B 100%)",
    moldingBorder: "rgba(184, 190, 194, 0.28)",
    panelBg: "rgba(9, 26, 20, 0.45)",
    highlightFact: "MERN Stack Intern @ Sparkout Tech",
    previewSummary:
      "React, Node.js, Express, MongoDB & Python Flask engineering with clean REST APIs and modular systems.",
    tags: ["React.js", "Node.js", "Flask", "MongoDB"],
    icon: <Code2 size={18} />,
    pattern: "paneled",
  },
  {
    id: "data-analyst",
    roman: "II",
    title: "DATA ANALYST",
    subtitle: "Intelligence & Research",
    targetSection: "#analytics",
    doorBg: "linear-gradient(165deg, #1B2320 0%, #101614 100%)",
    moldingBorder: "rgba(184, 190, 194, 0.26)",
    panelBg: "rgba(11, 15, 13, 0.5)",
    highlightFact: "Deloitte Simulation · 40% Conflict Cut",
    previewSummary:
      "SQL & Python analytics, Deloitte forensic data simulation, and published Sustainable & Generative AI research.",
    tags: ["Python", "SQL", "Deloitte", "ICBAIC'24"],
    icon: <BarChart3 size={18} />,
    pattern: "fluted",
  },
  {
    id: "creative-projects",
    roman: "III",
    title: "CREATIVE PROJECTS",
    subtitle: "Selected Digital Builds",
    targetSection: "#projects",
    doorBg: "linear-gradient(165deg, #394D41 0%, #24332A 100%)",
    moldingBorder: "rgba(221, 213, 199, 0.34)",
    panelBg: "rgba(27, 40, 32, 0.44)",
    highlightFact: "3 Live Production Deployments",
    previewSummary:
      "Explore ShopSphere e-commerce, the Centralized Power Loom Monitoring portal, and Femmora fashion UI.",
    tags: ["ShopSphere", "Power Loom", "Femmora"],
    icon: <Layers size={18} />,
    pattern: "gallery",
  },
  {
    id: "about-me",
    roman: "IV",
    title: "ABOUT ME",
    subtitle: "Story & Academic Path",
    targetSection: "#about",
    doorBg: "linear-gradient(165deg, #2E2823 0%, #1C1814 100%)",
    moldingBorder: "rgba(221, 213, 199, 0.3)",
    panelBg: "rgba(22, 19, 16, 0.48)",
    highlightFact: "8.92 CGPA · 3rd / 50 Hackathon Teams",
    previewSummary:
      "B.Sc. CSDA scholar at KPR College (2024–2027), KPRCAS hackathon 3rd place winner, author, and athletics gold medalist.",
    tags: ["8.92 CGPA", "96% HSC", "Publications"],
    icon: <User size={18} />,
    pattern: "atelier",
  },
];

export default function InteractiveDoors() {
  const prefersReduced = useReducedMotion();
  const [openDoorId, setOpenDoorId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleDoorClick = (door: DoorConfig) => {
    if (openDoorId === door.id) {
      // Second click steps into the section
      const target = document.querySelector(door.targetSection);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    setOpenDoorId(door.id);
  };

  const enterSection = (e: React.MouseEvent, targetSection: string) => {
    e.stopPropagation();
    const target = document.querySelector(targetSection);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const closeDoor = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenDoorId(null);
  };

  return (
    <section
      id="doors"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 04 · Interactive Thresholds
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Choose a{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Doorway
              </span>{" "}
              to Explore
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Four architectural thresholds lead into each discipline of my portfolio. Hover to crack a door ajar, click to swing it open, and step inside.
          </p>
        </div>

        {/* Architectural Colonnade Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 md:gap-8">
          {doors.map((door, idx) => {
            const isOpen = openDoorId === door.id;
            const isHovered = hoveredId === door.id;

            const doorRotateY = prefersReduced
              ? 0
              : isOpen
              ? -78
              : isHovered
              ? -14
              : 0;

            return (
              <motion.div
                key={door.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                {/* Outer Architectural Stone/Timber Architrave Frame */}
                <div
                  className="relative p-3 sm:p-3.5 rounded-t-[160px] rounded-b-md border shadow-[var(--shadow-editorial)] transition-shadow duration-500"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: isOpen ? "var(--accent-emerald)" : "var(--border-strong)",
                  }}
                >
                  {/* Carved Transom Key & Roman Numeral */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-2.5">
                    <span className="font-serif italic text-sm text-[var(--text-muted)]">
                      No. {door.roman}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
                      {isOpen ? "Open" : "Closed"}
                    </span>
                  </div>

                  {/* Doorway Recess + 3D Door Leaf */}
                  <div
                    className="relative h-[400px] sm:h-[430px] rounded-t-[136px] rounded-b-sm overflow-hidden door-perspective border"
                    style={{
                      borderColor: "var(--border-hairline)",
                      backgroundColor: "#0B100E",
                    }}
                  >
                    {/* INTERIOR CHAMBER BEHIND THE DOOR */}
                    <div
                      className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between text-[#F6F3EC]"
                      style={{
                        background:
                          "radial-gradient(circle at 80% 25%, rgba(52,179,132,0.28) 0%, rgba(16,26,22,0.96) 55%, #0B100E 100%)",
                      }}
                    >
                      <div className="pt-8">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#34B384]/15 border border-[#34B384]/35 text-[#34B384] font-mono text-[10px] uppercase tracking-[0.14em] mb-4">
                          {door.icon}
                          <span>Threshold {door.roman}</span>
                        </div>

                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DDD5C7] mb-2">
                          {door.highlightFact}
                        </p>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#C8D2CC]">
                          {door.previewSummary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {door.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded border border-[#F2EFE8]/15 bg-[#F2EFE8]/5 font-mono text-[10px] text-[#F2EFE8]/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#F2EFE8]/12">
                        <button
                          type="button"
                          onClick={(e) => enterSection(e, door.targetSection)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#34B384] text-[#0B100E] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#F6F3EC] transition-colors cursor-pointer"
                        >
                          <span>Step Inside</span>
                          <ArrowRight size={13} />
                        </button>

                        <button
                          type="button"
                          onClick={closeDoor}
                          aria-label={`Close ${door.title} door`}
                          className="p-2 rounded-full border border-[#F2EFE8]/20 text-[#C8D2CC] hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                        >
                          <RotateCcw size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Warm Spill Light Along Right Edge When Ajar */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 bottom-0 w-10 pointer-events-none transition-opacity duration-500"
                      style={{
                        opacity: isHovered || isOpen ? 0.75 : 0,
                        background:
                          "linear-gradient(90deg, transparent, rgba(245, 221, 169, 0.35))",
                      }}
                    />

                    {/* THE 3D ARCHITECTURAL DOOR LEAF */}
                    <motion.button
                      type="button"
                      onClick={() => handleDoorClick(door)}
                      onMouseEnter={() => setHoveredId(door.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(door.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-expanded={isOpen}
                      aria-label={`${door.title} — ${door.subtitle}. ${
                        isOpen ? "Click again to enter section" : "Click to open architectural door"
                      }`}
                      data-cursor={isOpen ? "ENTER" : "OPEN DOOR"}
                      animate={{
                        rotateY: doorRotateY,
                        opacity: prefersReduced && isOpen ? 0.12 : 1,
                      }}
                      transition={{
                        duration: prefersReduced ? 0.25 : 0.85,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="door-leaf absolute inset-0 w-full h-full rounded-t-[136px] rounded-b-sm text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] overflow-hidden shadow-[inset_0_0_28px_rgba(0,0,0,0.45)]"
                      style={{
                        background: door.doorBg,
                        borderRight: `2px solid ${door.moldingBorder}`,
                        pointerEvents: isOpen ? "none" : "auto",
                      }}
                    >
                      {/* Directional Sheen Light on Hover */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                        style={{
                          opacity: isHovered ? 1 : 0.35,
                          background:
                            "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 45%, rgba(0,0,0,0.35) 100%)",
                        }}
                      />

                      {/* Left Brass/Silver Hinges */}
                      <div
                        aria-hidden="true"
                        className="absolute left-0 top-24 w-1.5 h-7 rounded-r-sm bg-[#B8BEC2]/65 shadow"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute left-0 bottom-20 w-1.5 h-7 rounded-r-sm bg-[#B8BEC2]/65 shadow"
                      />

                      {/* Architectural Recessed Door Moldings */}
                      <div className="relative h-full w-full p-5 sm:p-6 flex flex-col justify-between">
                        {/* Upper Arched Recessed Panel */}
                        <div
                          className="relative flex-1 rounded-t-[110px] rounded-b-sm border p-4 flex flex-col items-center justify-center text-center shadow-[inset_0_4px_14px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.08)]"
                          style={{
                            borderColor: door.moldingBorder,
                            backgroundColor: door.panelBg,
                          }}
                        >
                          {/* Fluted vertical slats for Door II */}
                          {door.pattern === "fluted" && (
                            <div
                              aria-hidden="true"
                              className="absolute inset-2 opacity-20 pointer-events-none"
                              style={{
                                backgroundImage:
                                  "repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(255,255,255,0.16) 10px, rgba(255,255,255,0.16) 11px)",
                              }}
                            />
                          )}

                          {/* Inner Hairline Inlay */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-2.5 rounded-t-[98px] border pointer-events-none"
                            style={{ borderColor: door.moldingBorder, opacity: 0.45 }}
                          />

                          <div className="relative z-10 flex flex-col items-center">
                            <span className="w-9 h-9 rounded-full border border-[#F6F3EC]/20 bg-[#F6F3EC]/5 flex items-center justify-center text-[#DDD5C7] mb-3">
                              {door.icon}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#DDD5C7]/80 mb-1.5">
                              {door.subtitle}
                            </span>
                            <h3 className="font-condensed text-2xl sm:text-[1.7rem] font-extrabold uppercase tracking-[0.06em] text-[#F6F3EC] leading-tight">
                              {door.title}
                            </h3>
                          </div>
                        </div>

                        {/* Middle Stile Rail + Realistic Lever Handle & Escutcheon */}
                        <div className="relative my-3.5 h-8 flex items-center justify-between px-2">
                          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#DDD5C7]/55">
                            Click to Open
                          </span>

                          {/* Metallic Lever Handle Assembly */}
                          <div className="relative flex items-center" aria-hidden="true">
                            {/* Escutcheon Plate */}
                            <div className="w-5 h-10 rounded-full border border-[#D4D8DA]/45 bg-gradient-to-b from-[#D9DEE0] via-[#9BA3A7] to-[#6E767A] shadow-[0_3px_8px_rgba(0,0,0,0.6)] flex flex-col items-center justify-between py-2">
                              {/* Handle Spindle */}
                              <div className="w-2.5 h-2.5 rounded-full bg-[#3A403E] border border-white/30" />
                              {/* Keyhole */}
                              <div className="w-1 h-2 rounded-full bg-[#141B17]" />
                            </div>
                            {/* Horizontal Lever Bar */}
                            <motion.div
                              animate={{ rotate: isHovered ? -12 : 0 }}
                              transition={{ duration: 0.25 }}
                              className="origin-right -ml-9 w-11 h-2 rounded-full bg-gradient-to-r from-[#E6EAEB] via-[#B8BEC2] to-[#7D8589] shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
                            />
                          </div>
                        </div>

                        {/* Lower Recessed Architectural Kick Panel */}
                        <div
                          className="h-24 rounded-sm border shadow-[inset_0_4px_12px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.07)] flex items-center justify-center"
                          style={{
                            borderColor: door.moldingBorder,
                            backgroundColor: door.panelBg,
                          }}
                        >
                          <div
                            className="w-[82%] h-[68%] border rounded-xs"
                            style={{ borderColor: door.moldingBorder, opacity: 0.45 }}
                          />
                        </div>
                      </div>
                    </motion.button>
                  </div>

                  {/* Threshold Sill Shadow */}
                  <div
                    aria-hidden="true"
                    className="mt-2 h-2 rounded-b-sm"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(20,27,23,0.18), transparent)",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
