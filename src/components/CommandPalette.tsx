import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
  Github,
  Linkedin,
  Copy,
  Check,
  RotateCcw,
  Compass,
  FolderGit2,
} from "lucide-react";
import { personalInfo, projects, certifications } from "../data/portfolioData";
import { useTheme } from "../context/useTheme";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
  onReplayIntro: () => void;
  onOpenFolio: () => void;
}

interface PaletteItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenEnquiry,
  onReplayIntro,
  onOpenFolio,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const items: PaletteItem[] = useMemo(() => {
    const goTo = (selector: string) => {
      onClose();
      window.setTimeout(() => {
        document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    };

    const sectionItems: PaletteItem[] = [
      { id: "sec-home", group: "Sections", label: "Hero & Introduction", hint: "#home", icon: <Compass size={14} />, run: () => goTo("#home") },
      { id: "sec-chapters", group: "Sections", label: "Atelier Blades (4 Disciplines)", hint: "#chapters", icon: <Compass size={14} />, run: () => goTo("#chapters") },
      { id: "sec-about", group: "Sections", label: "About & Academic Timeline", hint: "#about", icon: <Compass size={14} />, run: () => goTo("#about") },
      { id: "sec-recognition", group: "Sections", label: "Published Research & Honors", hint: "#recognition", icon: <Compass size={14} />, run: () => goTo("#recognition") },
      { id: "sec-projects", group: "Sections", label: "Project Gallery", hint: "#projects", icon: <Compass size={14} />, run: () => goTo("#projects") },
      { id: "sec-dev", group: "Sections", label: "Full-Stack Development Wall", hint: "#development", icon: <Compass size={14} />, run: () => goTo("#development") },
      { id: "sec-analytics", group: "Sections", label: "Data Analytics & Intelligence", hint: "#analytics", icon: <Compass size={14} />, run: () => goTo("#analytics") },
      { id: "sec-skills", group: "Sections", label: "Interactive Skills Matrix", hint: "#skills", icon: <Compass size={14} />, run: () => goTo("#skills") },
      { id: "sec-certificates", group: "Sections", label: `Verified Certificates Deck (${certifications.length})`, hint: "#certificates", icon: <Compass size={14} />, run: () => goTo("#certificates") },
      { id: "sec-contact", group: "Sections", label: "Contact & Local IST Status", hint: "#contact", icon: <Compass size={14} />, run: () => goTo("#contact") },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.shortTitle,
      hint: p.category,
      icon: <FolderGit2 size={14} />,
      run: () => goTo("#projects"),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-enquiry",
        group: "Actions",
        label: "Open Project & Role Enquiry",
        hint: "Contact Form",
        icon: <Sparkles size={14} />,
        run: () => {
          onClose();
          onOpenEnquiry();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "light" ? "Dark" : "Light"} Theme`,
        hint: "Appearance",
        icon: theme === "light" ? <Moon size={14} /> : <Sun size={14} />,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${personalInfo.email})`,
        hint: copiedEmail ? "Copied!" : "Clipboard",
        icon: copiedEmail ? <Check size={14} /> : <Copy size={14} />,
        run: () => {
          navigator.clipboard?.writeText(personalInfo.email).catch(() => {});
          setCopiedEmail(true);
          window.setTimeout(() => setCopiedEmail(false), 1600);
        },
      },
      {
        id: "act-intro",
        group: "Actions",
        label: "Replay Cinematic Intro",
        hint: "Section 01",
        icon: <RotateCcw size={14} />,
        run: () => {
          onClose();
          onReplayIntro();
        },
      },
      {
        id: "act-folio",
        group: "Actions",
        label: "Open Atelier Visitor Folio",
        hint: "Guest Pass",
        icon: <Sparkles size={14} />,
        run: () => {
          onClose();
          onOpenFolio();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Visit GitHub Profile",
        hint: "External",
        icon: <Github size={14} />,
        run: () => {
          window.open(personalInfo.github, "_blank", "noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Visit LinkedIn Profile",
        hint: "External",
        icon: <Linkedin size={14} />,
        run: () => {
          window.open(personalInfo.linkedin, "_blank", "noreferrer");
          onClose();
        },
      },
    ];

    return [...actionItems, ...sectionItems, ...projectItems];
  }, [copiedEmail, onClose, onOpenEnquiry, onOpenFolio, onReplayIntro, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Jump Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[118] bg-black/70 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border overflow-hidden shadow-[var(--shadow-editorial)]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <Search size={16} className="text-[var(--accent-emerald)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="p-1.5 rounded-full border text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <X size={13} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? "bg-[var(--accent-emerald-soft)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[var(--accent-emerald)] shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {item.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {item.group} · {item.hint}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        size={13}
                        className={`shrink-0 transition-opacity ${
                          selected ? "opacity-100 text-[var(--accent-emerald)]" : "opacity-30"
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="px-4 py-2.5 border-t flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-secondary)",
              }}
            >
              <span>↑↓ Navigate · Enter Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
