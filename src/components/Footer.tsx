import { motion } from "framer-motion";
import { ArrowUp, RotateCcw, BookOpenCheck } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { MagneticWrapper } from "./MagneticButton";
import BrandLogo from "./BrandLogo";
import type { StoredVisitorPass } from "./VisitorFolioGate";

interface FooterProps {
  onReplayIntro: () => void;
  onOpenFolio: () => void;
  visitorPass: StoredVisitorPass | null;
}

const footerNav = [
  { label: "Home", href: "#home" },
  { label: "Chapters", href: "#chapters" },
  { label: "About", href: "#about" },
  { label: "Research & Honors", href: "#recognition" },
  { label: "Projects", href: "#projects" },
  { label: "Development", href: "#development" },
  { label: "Analytics", href: "#analytics" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Footer({
  onReplayIntro,
  onOpenFolio,
  visitorPass,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative pt-14 pb-6 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex items-center gap-4 text-[var(--text-primary)]">
            <BrandLogo size={44} className="shrink-0" />
            <div>
              <div className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                {personalInfo.name}
              </div>
              <p className="font-serif italic text-lg text-[var(--accent-emerald)] mt-0.5">
                Computer Science · Data Analytics · Full-Stack Engineering
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenFolio}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
              style={{ borderColor: "var(--border-hairline)" }}
              title="Reopen the Atelier Visitor Folio"
            >
              <BookOpenCheck size={12} />
              <span>
                {visitorPass
                  ? `Guest: ${visitorPass.name} (Visit #${visitorPass.visitCount || 1})`
                  : "Entry Folio"}
              </span>
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <RotateCcw size={12} />
              <span>Replay Intro</span>
            </button>

            <MagneticWrapper>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                data-cursor="TOP"
                className="w-11 h-11 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] transition-colors cursor-pointer"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-elevated)",
                }}
              >
                <ArrowUp size={17} />
              </button>
            </MagneticWrapper>
          </div>
        </div>

        {/* Navigation + Social Links */}
        <div
          className="pt-8 border-t flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {footerNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--accent-emerald)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[var(--text-muted)]">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-emerald)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent-emerald)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-[var(--accent-emerald)] transition-colors"
            >
              Email
            </a>
            <span>&copy; 2026 {personalInfo.shortName}</span>
          </div>
        </div>

        {/* Oversized Editorial Display Wordmark */}
        <div
          className="pt-6 border-t select-none overflow-hidden"
          style={{ borderColor: "var(--border-hairline)" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-condensed font-extrabold uppercase tracking-[-0.02em] leading-[0.84] text-center text-[var(--text-primary)] opacity-[0.09] whitespace-nowrap"
            style={{ fontSize: "clamp(3rem, 11.8vw, 10.5rem)" }}
          >
            KAVYA VARSINI S
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
