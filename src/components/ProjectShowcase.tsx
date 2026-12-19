import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Maximize2, KeyRound } from "lucide-react";
import { projects, type ProjectItem } from "../data/portfolioData";
import ProjectVisualPreview from "./ProjectVisualPreview";
import ProjectModal from "./ProjectModal";

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const shopSphere = projects.find((p) => p.id === "shopsphere") ?? projects[0];
  const powerLoom = projects.find((p) => p.id === "powerloom") ?? projects[1];
  const femmora = projects.find((p) => p.id === "femmora") ?? projects[2];

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Section 06 · Selected Works
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Image-First{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Project
              </span>{" "}
              Gallery
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Every project discovered from my codebase—presented through tailored architectural layouts with live interactive previews, system diagrams, GitHub links, and live deployments.
          </p>
        </div>

        {/* Distinct Showcase Presentations (Non-Repetitive Layouts) */}
        <div className="space-y-20 md:space-y-28">
          {/* ================================================================
              01 · SHOPSPHERE — FULL-WIDTH EDITORIAL MAGAZINE SPREAD
              ================================================================ */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Large Visual Stage (7 cols) */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedProject(shopSphere)}
                data-cursor="VIEW PROJECT"
                className="group relative w-full text-left rounded-3xl overflow-hidden border shadow-[var(--shadow-editorial)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <div className="h-[320px] sm:h-[400px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <ProjectVisualPreview type={shopSphere.previewType} />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:scale-110 transition-transform">
                  <Maximize2 size={15} />
                </div>
              </button>
            </div>

            {/* Editorial Dossier (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)] font-semibold">
                  {shopSphere.index} · {shopSphere.category}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {shopSphere.year}
                </span>
              </div>

              <h3 className="font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-none">
                {shopSphere.title}
              </h3>
              <p className="font-serif italic text-xl text-[var(--text-muted)]">
                {shopSphere.tagline}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {shopSphere.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {shopSphere.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full border font-mono text-[11px] text-[var(--text-primary)]"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(shopSphere)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-on-contrast)] cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--bg-contrast)" }}
                >
                  <span>View Project</span>
                  <ArrowUpRight size={14} />
                </button>
                <a
                  href={shopSphere.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <Github size={13} />
                  <span>GitHub</span>
                </a>
                {shopSphere.live && (
                  <a
                    href={shopSphere.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-soft)] transition-colors"
                    style={{ borderColor: "var(--accent-emerald)" }}
                  >
                    <ExternalLink size={13} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              {shopSphere.demoCredentials && (
                <div
                  className="p-3 rounded-xl border flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <span className="inline-flex items-center gap-1.5 text-[var(--accent-emerald)] font-semibold uppercase tracking-wider text-[10px]">
                    <KeyRound size={12} />
                    <span>{shopSphere.demoCredentials.label || "Demo"}:</span>
                  </span>
                  <span className="text-[var(--text-primary)]">
                    {shopSphere.demoCredentials.username}
                  </span>
                  <span className="text-[var(--text-muted)]">/</span>
                  <span className="text-[var(--text-primary)]">
                    {shopSphere.demoCredentials.password}
                  </span>
                </div>
              )}
            </div>
          </motion.article>

          {/* ================================================================
              02 · POWER LOOM MONITOR — OVERLAPPING GALLERY COMPOSITION
              ================================================================ */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Overlapping Specification Plate (5 cols on desktop, appears below on mobile for image-first) */}
            <div className="lg:col-span-5 order-2 lg:order-1 lg:-mr-12 relative z-20">
              <div
                className="p-6 sm:p-8 rounded-3xl border shadow-[var(--shadow-editorial)] space-y-5"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-emerald)] font-semibold">
                    {powerLoom.index} · {powerLoom.category}
                  </span>
                  {powerLoom.impactMetric && (
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                      {powerLoom.impactMetric}
                    </span>
                  )}
                </div>

                <h3 className="font-condensed text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[1.02]">
                  {powerLoom.title}
                </h3>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {powerLoom.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {powerLoom.stack.map((tech) => (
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

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(powerLoom)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-on-contrast)] cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "var(--bg-contrast)" }}
                  >
                    <span>View Project</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <a
                    href={powerLoom.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <Github size={13} />
                    <span>GitHub</span>
                  </a>
                  {powerLoom.live && (
                    <a
                      href={powerLoom.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-soft)] transition-colors"
                      style={{ borderColor: "var(--accent-emerald)" }}
                    >
                      <ExternalLink size={13} />
                      <span>Live Portal</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Wide Visual Stage (7 cols + overlap) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <button
                type="button"
                onClick={() => setSelectedProject(powerLoom)}
                data-cursor="VIEW PROJECT"
                className="group relative w-full text-left rounded-3xl overflow-hidden border shadow-[var(--shadow-editorial)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <div className="h-[340px] sm:h-[430px] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                  <ProjectVisualPreview type={powerLoom.previewType} />
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:scale-110 transition-transform">
                  <Maximize2 size={15} />
                </div>
              </button>
            </div>
          </motion.article>

          {/* ================================================================
              03 · FEMMORA — HORIZONTAL LOOKBOOK FEATURE SPREAD
              ================================================================ */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Top/Left Wide Lookbook Canvas */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setSelectedProject(femmora)}
                  data-cursor="VIEW PROJECT"
                  className="group relative w-full h-full text-left overflow-hidden cursor-pointer block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                >
                  <div className="h-[310px] sm:h-[380px] lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ProjectVisualPreview type={femmora.previewType} />
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:scale-110 transition-transform">
                    <Maximize2 size={15} />
                  </div>
                </button>
              </div>

              {/* Right Lookbook Colophon */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-emerald)] font-semibold">
                      {femmora.index} · {femmora.category}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {femmora.year}
                    </span>
                  </div>

                  <h3 className="font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-none">
                    {femmora.title}
                  </h3>
                  <p className="font-serif italic text-xl text-[var(--text-muted)]">
                    {femmora.tagline}
                  </p>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {femmora.summary}
                  </p>

                  <ul
                    className="pt-3 border-t space-y-1.5 font-mono text-xs text-[var(--text-muted)]"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    {femmora.features.map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {femmora.stack.map((tech) => (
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

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(femmora)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-on-contrast)] cursor-pointer transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--bg-contrast)" }}
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={14} />
                    </button>
                    <a
                      href={femmora.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                      style={{ borderColor: "var(--border-hairline)" }}
                    >
                      <Github size={13} />
                      <span>GitHub</span>
                    </a>
                    {femmora.live && (
                      <a
                        href={femmora.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-emerald)] hover:bg-[var(--accent-emerald-soft)] transition-colors"
                        style={{ borderColor: "var(--accent-emerald)" }}
                      >
                        <ExternalLink size={13} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
