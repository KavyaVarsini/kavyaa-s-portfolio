import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CinematicIntroProps {
  isVisible: boolean;
  onComplete: () => void;
}

/**
 * Full-screen dark charcoal intro curtain with subtle canvas particles,
 * an original 3D-inspired geometric architectural emblem, editorial reveal,
 * reduced-motion support, and an immediate Skip Intro control.
 */
export default function CinematicIntro({ isVisible, onComplete }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exitingRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, prefersReduced ? 220 : 680);
  }, [onComplete, prefersReduced]);

  // Escape key skips immediately
  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVisible, triggerExit]);

  // Fast, respectful reveal timeline (~2.25s total, or 0.7s when reduced motion is active)
  useEffect(() => {
    if (!isVisible) {
      exitingRef.current = false;
      setExiting(false);
      setProgress(0);
      return;
    }

    if (prefersReduced) {
      setProgress(100);
      const timer = window.setTimeout(triggerExit, 700);
      return () => window.clearTimeout(timer);
    }

    const totalMs = 2250;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setProgress(pct);
      if (elapsed < totalMs) {
        rafId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, prefersReduced, triggerExit]);

  // Subtle emerald & silver particle canvas
  useEffect(() => {
    if (!isVisible || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(48, Math.floor(window.innerWidth / 32));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: ((i * 97) % 100) / 100 * canvas.width,
      y: ((i * 53) % 100) / 100 * canvas.height,
      r: (i % 3) * 0.7 + 0.8,
      vx: ((i % 5) - 2) * 0.12,
      vy: -((i % 4) * 0.1 + 0.12),
      alpha: 0.18 + (i % 4) * 0.1,
      emerald: i % 3 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.emerald
          ? `rgba(52, 179, 132, ${p.alpha})`
          : `rgba(221, 213, 199, ${p.alpha * 0.7})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isVisible, prefersReduced]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Introduction"
          initial={{ opacity: 1 }}
          animate={{
            y: exiting ? "-100%" : "0%",
            opacity: exiting && prefersReduced ? 0 : 1,
          }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            duration: prefersReduced ? 0.25 : 0.85,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[100] bg-[#0B100E] text-[#F6F3EC] flex flex-col justify-between px-6 py-8 md:px-14 md:py-10 overflow-hidden"
        >
          {/* Canvas Particles */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
          />

          {/* Ambient Radial Emerald Glow */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#34B384]/12 blur-[130px] pointer-events-none"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-[#9AA8A0]"
            >
              <span className="w-2 h-2 rounded-full bg-[#34B384]" />
              <span>Kavya Varsini · Edition 2026</span>
            </motion.div>

            <button
              type="button"
              onClick={triggerExit}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F2EFE8]/15 bg-[#F2EFE8]/5 hover:bg-[#34B384] hover:border-[#34B384] hover:text-[#0B100E] text-xs font-mono uppercase tracking-[0.18em] text-[#F2EFE8] transition-all cursor-pointer"
            >
              <span>Skip Intro</span>
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Center 3D-Inspired Emblem & Editorial Reveal */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto">
            {/* 3D Architectural Astrolabe Emblem */}
            <div
              className="relative w-36 h-36 md:w-44 md:h-44 mb-10 flex items-center justify-center"
              style={{ perspective: "900px" }}
              aria-hidden="true"
            >
              {/* Outer Rotating Orbital Ring */}
              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : { rotateZ: 360, rotateX: [58, 64, 58] }
                }
                transition={{
                  rotateZ: { duration: 14, repeat: Infinity, ease: "linear" },
                  rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute inset-0 rounded-full border border-[#34B384]/45 shadow-[0_0_32px_rgba(52,179,132,0.18)]"
              />

              {/* Secondary Silver Tilted Ring */}
              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : { rotateZ: -360, rotateY: [48, 60, 48] }
                }
                transition={{
                  rotateZ: { duration: 11, repeat: Infinity, ease: "linear" },
                  rotateY: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute inset-3 rounded-full border border-[#B8BEC2]/35"
              />

              {/* Architectural Diamond Core SVG */}
              <motion.svg
                viewBox="0 0 120 120"
                className="w-24 h-24 md:w-28 md:h-28 drop-shadow-[0_0_25px_rgba(52,179,132,0.4)]"
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <defs>
                  <linearGradient id="emeraldFacet" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34B384" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#84A98C" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#DDD5C7" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                {/* Faceted Portal Arch & Diamond */}
                <polygon
                  points="60,10 104,60 60,110 16,60"
                  fill="none"
                  stroke="url(#emeraldFacet)"
                  strokeWidth="1.4"
                />
                <polygon
                  points="60,24 90,60 60,96 30,60"
                  fill="rgba(52,179,132,0.08)"
                  stroke="#34B384"
                  strokeWidth="1"
                />
                <path
                  d="M46 76 V49 C46 39 74 39 74 49 V76"
                  fill="none"
                  stroke="#F6F3EC"
                  strokeWidth="1.3"
                />
                <circle cx="60" cy="56" r="3.5" fill="#34B384" />
              </motion.svg>
            </div>

            {/* Editorial Title */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif italic text-lg md:text-2xl text-[#84A98C] mb-2"
              >
                Entering the digital atelier of
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="font-condensed text-5xl sm:text-7xl md:text-8xl font-extrabold uppercase tracking-[0.04em] text-[#F6F3EC] leading-none"
              >
                KAVYA VARSINI S
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-5 font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#9AA8A0]"
            >
              Full Stack Developer · Data Analyst · AI &amp; UI/UX
            </motion.p>
          </div>

          {/* Bottom Progress & Threshold Indicator */}
          <div className="relative z-10 flex items-end justify-between gap-6">
            <div className="flex-1 max-w-xs">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[#9AA8A0] mb-2">
                <span>Preparing Threshold</span>
                <span>{String(progress).padStart(2, "0")}%</span>
              </div>
              <div className="h-[2px] w-full bg-[#F2EFE8]/12 overflow-hidden">
                <div
                  className="h-full bg-[#34B384] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="hidden sm:block font-mono text-[10px] tracking-[0.2em] uppercase text-[#9AA8A0]">
              Press ESC to enter directly
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
