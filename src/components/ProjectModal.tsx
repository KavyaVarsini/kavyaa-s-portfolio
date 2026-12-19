import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, CheckCircle2, Layers, Eye, MonitorPlay, KeyRound, Copy, Check } from "lucide-react";
import type { ProjectItem } from "../data/portfolioData";
import ProjectVisualPreview from "./ProjectVisualPreview";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<"architecture" | "live">("architecture");
  const [copiedField, setCopiedField] = useState<"user" | "pass" | null>(null);

  const copyCredential = (field: "user" | "pass", value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  useEffect(() => {
    setViewMode("architecture");
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)] my-auto max-h-[90vh] flex flex-col"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            {/* Modal Header */}
            <div
              className="flex items-start justify-between gap-4 px-6 py-5 border-b shrink-0"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    Project {project.index} · {project.year}
                  </span>
                </div>
                <h3 className="font-condensed text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[var(--text-primary)]">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] transition-colors cursor-pointer shrink-0"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
              {/* Preview Mode Switcher */}
              {project.live && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="inline-flex p-1 rounded-full border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("architecture")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        viewMode === "architecture"
                          ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <Eye size={12} />
                      <span>System Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("live")}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        viewMode === "live"
                          ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <MonitorPlay size={12} />
                      <span>Live Embed</span>
                    </button>
                  </div>

                  {project.impactMetric && (
                    <span className="font-mono text-xs text-[var(--accent-emerald)] font-semibold">
                      Impact: {project.impactMetric}
                    </span>
                  )}
                </div>
              )}

              {/* Visual Viewport */}
              <div
                className="rounded-2xl overflow-hidden border h-[290px] sm:h-[340px]"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                {viewMode === "live" && project.live ? (
                  <div className="relative w-full h-full bg-[#0B100E]">
                    <iframe
                      src={project.live}
                      title={`${project.title} live site`}
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                    <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/80 text-white font-mono text-[10px] border border-white/15">
                      If blocked by site headers, use &ldquo;Live Demo&rdquo; below
                    </div>
                  </div>
                ) : (
                  <ProjectVisualPreview
                    type={project.previewType}
                    screenshots={project.screenshots}
                    title={project.title}
                    fitMode="contain"
                  />
                )}
              </div>

              {/* Description & Architecture Flow */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-4">
                  <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)]">
                    Overview
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  <div
                    className="p-4 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
                      <Layers size={12} className="text-[var(--accent-emerald)]" />
                      <span>System Architecture Flow</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                      {project.architectureNote}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-5">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)] mb-3">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-[var(--accent-emerald)] shrink-0 mt-0.5"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.demoCredentials && (
                    <div
                      className="p-4 rounded-xl border space-y-2"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-emerald)] font-semibold">
                        <KeyRound size={12} />
                        <span>{project.demoCredentials.label || "Demo Access"}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            copyCredential("user", project.demoCredentials!.username)
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
                          style={{
                            backgroundColor: "var(--bg-primary)",
                            borderColor: "var(--border-hairline)",
                          }}
                          title="Copy username"
                        >
                          <span>User: {project.demoCredentials.username}</span>
                          {copiedField === "user" ? (
                            <Check size={11} className="text-[var(--accent-emerald)]" />
                          ) : (
                            <Copy size={11} className="text-[var(--text-muted)]" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            copyCredential("pass", project.demoCredentials!.password)
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
                          style={{
                            backgroundColor: "var(--bg-primary)",
                            borderColor: "var(--border-hairline)",
                          }}
                          title="Copy password"
                        >
                          <span>Pass: {project.demoCredentials.password}</span>
                          {copiedField === "pass" ? (
                            <Check size={11} className="text-[var(--accent-emerald)]" />
                          ) : (
                            <Copy size={11} className="text-[var(--text-muted)]" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)] mb-2.5">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md border font-mono text-[11px] text-[var(--text-primary)]"
                          style={{
                            backgroundColor: "var(--bg-primary)",
                            borderColor: "var(--border-hairline)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div
              className="px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3 shrink-0"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-secondary)",
              }}
            >
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <Github size={14} />
                <span>Inspect Repository</span>
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.14em] text-[#F6F3EC] transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                >
                  <span>Visit Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
