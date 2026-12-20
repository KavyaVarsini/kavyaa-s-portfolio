import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sun, Moon, Sparkles, Command } from "lucide-react";
import { useTheme } from "../context/useTheme";
import BrandLogo from "./BrandLogo";
import { personalInfo } from "../data/portfolioData";

interface NavbarProps {
  onOpenEnquiry: () => void;
  onOpenPalette: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Chapters", href: "#chapters" },
  { label: "About", href: "#about" },
  { label: "Honors", href: "#recognition" },
  { label: "Projects", href: "#projects" },
  { label: "Development", href: "#development" },
  { label: "Analytics", href: "#analytics" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenEnquiry, onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      const triggerY = window.innerHeight * 0.36;

      for (const link of navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveId(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateTo = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 border-b backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
            : "py-5 border-b border-transparent"
        }`}
        style={{
          backgroundColor: scrolled
            ? theme === "light"
              ? "rgba(246, 243, 236, 0.86)"
              : "rgba(11, 16, 14, 0.86)"
            : "transparent",
          borderColor: scrolled ? "var(--border-hairline)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Brand Monogram with Live Scroll-Progress Ring */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("#home");
            }}
            className="group flex items-center gap-2.5 shrink-0 cursor-pointer text-[var(--text-primary)]"
          >
            <div className="relative w-11 h-11 flex items-center justify-center">
              <svg
                viewBox="0 0 44 44"
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="20"
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="22"
                  cy="22"
                  r="20"
                  fill="none"
                  stroke="var(--accent-emerald)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ pathLength: smoothProgress }}
                />
              </svg>
              <BrandLogo
                size={34}
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-condensed text-lg font-bold tracking-[0.08em] uppercase text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                Kavya Varsini
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
                Dev · Analytics
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 px-2 py-1.5 rounded-full border backdrop-blur-sm"
            style={{
              backgroundColor:
                theme === "light" ? "rgba(251, 249, 245, 0.72)" : "rgba(17, 25, 21, 0.72)",
              borderColor: "var(--border-hairline)",
            }}
          >
            {navLinks.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className={`relative px-2.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[var(--text-on-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-0"
                      style={{ backgroundColor: "var(--bg-contrast)" }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Quick Jump + Theme Toggle + Enquiry + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open quick jump command palette"
              title="Quick Jump (Ctrl + K)"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <Command size={12} className="text-[var(--accent-emerald)]" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:border-[var(--accent-emerald)] cursor-pointer"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-primary)",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "light" ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -30, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 30, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -30, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 30, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onOpenEnquiry}
              data-cursor="ENQUIRE"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] transition-all cursor-pointer"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#F6F3EC",
              }}
            >
              <Sparkles size={12} />
              <span>Enquire</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 xl:hidden pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
            style={{ backgroundColor: "var(--bg-primary)" }}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {navLinks.map((item, idx) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.href);
                    }}
                    className={`flex items-baseline justify-between py-3 border-b font-condensed text-3xl uppercase tracking-wide ${
                      isActive
                        ? "text-[var(--accent-emerald)]"
                        : "text-[var(--text-primary)]"
                    }`}
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3.5 rounded-full font-mono text-xs uppercase tracking-[0.18em] text-[#F6F3EC] cursor-pointer"
                style={{ backgroundColor: "var(--accent-emerald)" }}
              >
                Start Project Enquiry
              </button>
              <div className="flex items-center justify-center gap-6 pt-2 font-mono text-xs text-[var(--text-muted)]">
                <a href={personalInfo.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
