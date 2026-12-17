import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ArrowUpRight, Sparkles } from "lucide-react";
import { useTheme } from "../context/useTheme";
import { personalInfo } from "../data/portfolioData";
import BrandLogo from "./BrandLogo";

interface NavbarProps {
  onOpenEnquiry: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Doors", href: "#doors" },
  { label: "About", href: "#about" },
  { label: "Development", href: "#development" },
  { label: "Data Analytics", href: "#analytics" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenEnquiry }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("#home");
            }}
            className="group flex items-center gap-2.5 shrink-0 cursor-pointer text-[var(--text-primary)]"
          >
            <BrandLogo
              size={38}
              className="transition-transform duration-300 group-hover:scale-105"
            />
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
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors whitespace-nowrap ${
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

          {/* Right Controls: Theme Toggle + Enquiry + Mobile Menu */}
          <div className="flex items-center gap-2.5">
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

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1 px-3.5 py-2 rounded-full border text-xs font-mono uppercase tracking-[0.12em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <span>CV</span>
              <ArrowUpRight size={12} />
            </a>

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
                <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer">
                  Resume PDF
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
