import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, ArrowRight, Github, Linkedin } from "lucide-react";
import portraitImg from "../assets/avatar.png";
import { personalInfo } from "../data/portfolioData";
import { MagneticWrapper } from "./MagneticButton";
import { useTheme } from "../context/useTheme";

interface HeroProps {
  onOpenEnquiry: () => void;
}

export default function Hero({ onOpenEnquiry }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [justToggled, setJustToggled] = useState(false);

  // Pull-cord physics
  const pullY = useMotionValue(0);
  const smoothPullY = useSpring(pullY, { stiffness: 360, damping: 24 });
  const cordHeight = useTransform(smoothPullY, [0, 56], [30, 78]);
  const toggledDuringDragRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 42]);

  // Subtle 3D tilt on editorial portrait frame
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 7);
    tiltY.set(nx * 7);
  };

  const handlePortraitLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const triggerLampToggle = () => {
    toggleTheme();
    setJustToggled(true);
    window.setTimeout(() => setJustToggled(false), 550);
  };

  const handlePullDrag = (_: unknown, info: { offset: { y: number } }) => {
    if (info.offset.y > 26 && !toggledDuringDragRef.current) {
      toggledDuringDragRef.current = true;
      triggerLampToggle();
    }
  };

  const handlePullDragEnd = () => {
    toggledDuringDragRef.current = false;
    pullY.set(0);
  };

  const handlePullClick = () => {
    if (toggledDuringDragRef.current) return;
    pullY.set(28);
    triggerLampToggle();
    window.setTimeout(() => pullY.set(0), 220);
  };

  const scrollToWork = () => {
    const el = document.getElementById("projects") || document.getElementById("chapters");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToChapters = () => {
    const el = document.getElementById("chapters");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 md:pt-32 md:pb-24 px-5 md:px-10 overflow-hidden editorial-grid-bg"
    >
      {/* Ambient Emerald & Sage Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none opacity-25"
        style={{ background: "radial-gradient(circle, var(--accent-emerald), transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, var(--accent-sage), transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Status & Hello Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <span className="font-mono text-xs tracking-[0.26em] uppercase text-[var(--accent-emerald)] font-semibold">
              HELLO, I&apos;M
            </span>
            <span className="h-[1px] w-8 bg-[var(--border-strong)]" />
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-emerald)] animate-pulse" />
              {personalInfo.status}
            </span>
          </motion.div>

          {/* Oversized Name Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-condensed text-[3.5rem] sm:text-[5.25rem] md:text-[6.4rem] xl:text-[7.2rem] font-extrabold uppercase tracking-[-0.01em] leading-[0.88] text-[var(--text-primary)]"
          >
            KAVYA
            <span className="block font-serif italic font-semibold normal-case tracking-[-0.02em] text-[var(--accent-emerald)] mt-1">
              Varsini S.
            </span>
          </motion.h1>

          {/* Dynamic Animated Profession Title */}
          <div className="mt-6 mb-7 flex items-center gap-3.5 min-h-[3.25rem]">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] hidden sm:inline">
              Role /
            </span>
            <div className="relative h-11 sm:h-12 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={personalInfo.roles[roleIdx]}
                  initial={prefersReduced ? { opacity: 0 } : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { y: -28, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="font-condensed text-2xl sm:text-4xl font-bold uppercase tracking-[0.06em] text-[var(--text-primary)] flex items-center gap-3"
                >
                  <span>{personalInfo.roles[roleIdx]}</span>
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: "var(--accent-emerald)" }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Personal Summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] font-normal"
          >
            {personalInfo.heroSummary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper>
              <button
                type="button"
                onClick={scrollToWork}
                data-cursor="VIEW WORK"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-mono text-xs uppercase tracking-[0.18em] font-medium transition-all cursor-pointer shadow-lg"
                style={{
                  backgroundColor: "var(--bg-contrast)",
                  color: "var(--text-on-contrast)",
                }}
              >
                <span>View My Work</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={onOpenEnquiry}
                data-cursor="CONNECT"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border font-mono text-xs uppercase tracking-[0.18em] font-medium transition-all cursor-pointer hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--text-primary)",
                }}
              >
                <span>Let&apos;s Connect</span>
                <ArrowDownRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                />
              </button>
            </MagneticWrapper>
          </motion.div>

          {/* Quiet Social & Credential Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-10 pt-6 border-t w-full max-w-xl flex flex-wrap items-center justify-between gap-4"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            <div className="flex items-center gap-5 font-mono text-xs text-[var(--text-muted)]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-emerald)] transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-emerald)] transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToChapters}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-emerald)] hover:underline cursor-pointer"
            >
              Explore 4 Chapters ↓
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Architectural Portrait + Interactive Pull-Cord Pendant Light */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[420px] pt-24 pb-8"
          >
            {/* Interactive Hanging Pendant Light & Pull Cord (Pull down to toggle Dark/Light Mode!) */}
            <div className="absolute -top-5 right-3 sm:right-4 z-30 flex items-start gap-2.5">
              {/* Subtle Hint Pill */}
              <div
                className="hidden sm:flex items-center gap-1.5 mt-11 px-2.5 py-1 rounded-full border font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--text-muted)] shadow-sm pointer-events-none select-none"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <span>{theme === "light" ? "Pull down for dark" : "Pull down for light"}</span>
              </div>

              <div className="relative flex flex-col items-center">
                {/* Suspension Cord */}
                <div className="w-[1.5px] h-10 bg-[var(--accent-silver)] opacity-80" />

                {/* Brass/Silver Socket Collar */}
                <div
                  className="w-3.5 h-2.5 rounded-t-sm border"
                  style={{
                    backgroundColor: "var(--bg-contrast)",
                    borderColor: "var(--accent-silver)",
                  }}
                />

                {/* Pendant Shade */}
                <div
                  className="relative w-14 h-6 rounded-t-full border-b-2 shadow-md transition-colors duration-300"
                  style={{
                    backgroundColor: theme === "dark" ? "#1C2922" : "var(--bg-contrast)",
                    borderColor: theme === "dark" ? "#F7D98C" : "var(--accent-emerald)",
                  }}
                >
                  {/* Warm Illuminated Bulb Filament */}
                  <div
                    className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-2 rounded-b-full transition-all duration-300 ${
                      theme === "dark"
                        ? "bg-[#FFE7A3] shadow-[0_6px_28px_rgba(255,231,163,1)]"
                        : "bg-[#F5DDA9] shadow-[0_4px_14px_rgba(245,221,169,0.75)]"
                    }`}
                  />
                </div>

                {/* Warm Light Cone onto Portrait */}
                <div
                  aria-hidden="true"
                  className={`w-44 h-48 -mt-1 blur-xl pointer-events-none transition-opacity duration-500 ${
                    theme === "dark" ? "opacity-45" : "opacity-15"
                  } ${justToggled ? "opacity-70" : ""}`}
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,228,158,0.95) 0%, rgba(52,179,132,0.22) 55%, transparent 100%)",
                    clipPath: "polygon(38% 0%, 62% 0%, 100% 100%, 0% 100%)",
                  }}
                />

                {/* Interactive Draggable Beaded Pull-Chain Switch */}
                <div className="absolute top-[64px] -right-1 flex flex-col items-center">
                  {/* Dynamic Stretching Chain */}
                  <motion.div
                    style={{ height: cordHeight }}
                    className="w-[2px] border-l-2 border-dotted border-[var(--accent-silver)] pointer-events-none"
                  />

                  {/* Draggable / Clickable Brass Pull Knob */}
                  <motion.button
                    type="button"
                    drag={prefersReduced ? false : "y"}
                    dragConstraints={{ top: 0, bottom: 52 }}
                    dragElastic={0.18}
                    dragSnapToOrigin
                    onDrag={handlePullDrag}
                    onDragEnd={handlePullDragEnd}
                    onClick={handlePullClick}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Pull light switch to change to ${
                      theme === "light" ? "dark" : "light"
                    } theme`}
                    data-cursor="PULL SWITCH"
                    className="group relative -mt-1 w-5 h-7 rounded-full border-2 flex items-center justify-center shadow-md cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                    style={{
                      y: smoothPullY,
                      backgroundColor: theme === "dark" ? "#F7D98C" : "var(--bg-contrast)",
                      borderColor: "var(--accent-emerald)",
                    }}
                    title="Pull down or click to switch Dark / Light theme"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: theme === "dark" ? "#0B100E" : "#F6F3EC",
                      }}
                    />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Offset Architectural Frame Backing (Editorial Asymmetric) */}
            <div
              aria-hidden="true"
              className="absolute top-28 -left-4 right-5 bottom-12 rounded-2xl border pointer-events-none"
              style={{
                borderColor: "var(--accent-emerald)",
                opacity: 0.35,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute top-24 -left-7 w-7 h-7 border-t-2 border-l-2 pointer-events-none"
              style={{ borderColor: "var(--accent-emerald)" }}
            />

            {/* Main Editorial Magazine Portrait Frame */}
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{
                y: portraitY,
                rotateX: prefersReduced ? 0 : smoothTiltX,
                rotateY: prefersReduced ? 0 : smoothTiltY,
                transformPerspective: 1000,
              }}
              className="relative rounded-2xl overflow-hidden border shadow-[var(--shadow-editorial)]"
            >
              <div
                className="relative aspect-[4/5] w-full overflow-hidden"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-strong)",
                }}
              >
                {/* Top Editorial Index Strip (aligned left so pull-cord switch stays completely clear) */}
                <div className="absolute top-3.5 left-4 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#F6F3EC]/85 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-[#0B100E]/65 backdrop-blur-md border border-white/15">
                    Edition 2026
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#0B100E]/65 backdrop-blur-md border border-white/15 text-[#34B384]">
                    Tirupur · IN
                  </span>
                </div>

                <img
                  src={portraitImg}
                  alt="Kavya Varsini S — Full Stack Developer and Data Analyst"
                  className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 hover:scale-[1.06]"
                />
                {/* Subtle Warm Vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,16,14,0.08) 0%, transparent 45%, rgba(11,16,14,0.78) 100%)",
                  }}
                />

                {/* Bottom Portrait Caption (Clear of external badge) */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-[#F6F3EC]">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#84A98C]">
                      KPR College · 2024–2027
                    </p>
                    <p className="font-serif italic text-xl leading-tight">
                      B.Sc. CS &amp; Data Analytics
                    </p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#0B100E]/80 border border-[#F6F3EC]/20 backdrop-blur-md font-mono text-[11px] font-semibold text-[#34B384] shrink-0">
                    8.92 CGPA
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Cleanly Positioned Focus Badge Below Portrait (Zero Overlap) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="mt-5 mx-auto sm:mx-0 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border shadow-[var(--shadow-card)]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--accent-emerald)" }}
              />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)] mr-2">
                  Focus ·
                </span>
                <span className="font-sans text-xs font-semibold text-[var(--text-primary)]">
                  MERN · Python Flask · Data Analytics
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
