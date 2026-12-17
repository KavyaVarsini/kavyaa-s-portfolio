import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Desktop-only editorial cursor that reads `data-cursor` attributes on hovered
 * elements to surface concise interaction hints (e.g., "OPEN DOOR", "VIEW").
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) {
        setVisible(false);
        return;
      }

      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest("a, button, [role='button']");

      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor") || "");
        setIsPointer(true);
      } else if (interactiveEl) {
        setLabel("");
        setIsPointer(true);
      } else {
        setLabel("");
        setIsPointer(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none hidden lg:flex items-center justify-center"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: label ? "auto" : isPointer ? 34 : 12,
          height: label ? 32 : isPointer ? 34 : 12,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
          backgroundColor: label
            ? "var(--accent-emerald)"
            : isPointer
            ? "rgba(14, 107, 78, 0.14)"
            : "var(--accent-emerald)",
          borderColor: isPointer ? "var(--accent-emerald)" : "transparent",
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-full border flex items-center justify-center shadow-lg backdrop-blur-sm"
      >
        {label && (
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F6F3EC] font-semibold whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
