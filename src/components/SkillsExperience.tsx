import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, ShieldCheck, X, Download, Eye } from "lucide-react";
import {
  skillClusters,
  certifications,
  type SkillCluster,
  type CertificationItem,
  type CertificationCategory,
} from "../data/portfolioData";
import { MagneticWrapper } from "./MagneticButton";

type FilterCategory = "All" | SkillCluster["id"];
type CertFilter = "All" | CertificationCategory;

const filterTabs: FilterCategory[] = [
  "All",
  "Programming",
  "Data Analytics",
  "Web Development",
  "Databases",
  "Tools & Platforms",
];

const certFilterTabs: CertFilter[] = [
  "All",
  "Engineering & Cloud",
  "Data & AI",
  "Internship & Hackathons",
  "Community & Social",
];

export default function SkillsExperience() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [activeCertFilter, setActiveCertFilter] = useState<CertFilter>("All");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const visibleClusters =
    activeFilter === "All"
      ? skillClusters
      : skillClusters.filter((cluster) => cluster.id === activeFilter);

  const visibleCerts =
    activeCertFilter === "All"
      ? certifications
      : certifications.filter((cert) => cert.category === activeCertFilter);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header + Category Filter Pills */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
                Section 09 · Capabilities &amp; Credentials
              </p>
              <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
                Interactive{" "}
                <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                  Skills
                </span>{" "}
                &amp; Craft
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--text-muted)]">
              Filter by discipline to inspect how each language, framework, database, and analytical tool connects to real deliverables and verified certifications.
            </p>
          </div>

          {/* Skill Filter Pills */}
          <div
            role="tablist"
            aria-label="Skill Categories"
            className="flex flex-wrap gap-2 pb-4 border-b"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {filterTabs.map((tab) => {
              const selected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-[0.14em] transition-all cursor-pointer border ${
                    selected
                      ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)] border-[var(--bg-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Clusters */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleClusters.map((cluster) => (
              <motion.div
                key={cluster.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-2xl border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-condensed text-2xl font-bold uppercase tracking-wide text-[var(--text-primary)]">
                      {cluster.label}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">
                      {cluster.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--accent-emerald)]">
                    {cluster.items.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cluster.items.map((skill) => (
                    <MagneticWrapper key={skill.name} strength={0.18}>
                      <div
                        className="group px-3.5 py-2.5 rounded-xl border transition-all hover:border-[var(--accent-emerald)]"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div className="font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                          {skill.name}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {skill.context}
                        </div>
                      </div>
                    </MagneticWrapper>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Verified Certifications Vault */}
        <div
          id="certifications"
          className="pt-12 border-t space-y-8"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-emerald)] mb-2">
                Verified Certificates ({certifications.length})
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                Credentials, Cloud &amp; Simulations
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Click any credential to preview PDF / image inline
            </span>
          </div>

          {/* Certificate Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Certificate Categories"
            className="flex flex-wrap gap-2 pb-4 border-b"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {certFilterTabs.map((tab) => {
              const selected = activeCertFilter === tab;
              const count =
                tab === "All"
                  ? certifications.length
                  : certifications.filter((c) => c.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCertFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-all cursor-pointer border ${
                    selected
                      ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)] border-[var(--bg-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {visibleCerts.map((cert) => (
                <motion.button
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  key={`${cert.credentialId}-${cert.title}`}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  data-cursor="PREVIEW"
                  className="group p-6 rounded-2xl border flex flex-col justify-between text-left transition-all hover:-translate-y-1 hover:border-[var(--accent-emerald)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold truncate max-w-[70%]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors flex items-start gap-2 leading-snug">
                      <Award size={17} className="text-[var(--accent-emerald)] shrink-0 mt-1" />
                      <span>{cert.title}</span>
                    </h4>

                    {cert.highlight && (
                      <div className="mt-2 inline-block font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded border border-[var(--accent-emerald)]/35 text-[var(--accent-emerald)]">
                        {cert.highlight}
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cert.skillsAcquired.map((sk) => (
                        <span
                          key={sk}
                          className="font-mono text-[10px] px-2 py-0.5 rounded border text-[var(--text-muted)]"
                          style={{ borderColor: "var(--border-hairline)" }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 pt-3.5 border-t w-full flex items-center justify-between gap-2 font-mono text-[11px]"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <span className="inline-flex items-center gap-1 text-[var(--text-muted)] truncate">
                      <ShieldCheck size={12} className="text-[var(--accent-emerald)] shrink-0" />
                      <span className="truncate">{cert.credentialId}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)] shrink-0">
                      <Eye size={12} />
                      <span>Preview</span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* ================================================================
          INLINE CERTIFICATE PDF / IMAGE LIGHTBOX MODAL
          ================================================================ */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} Certificate Preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[115] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)] flex flex-col max-h-[90vh]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-strong)",
              }}
            >
              {/* Modal Header */}
              <div
                className="flex items-start justify-between gap-4 px-6 py-4 border-b shrink-0"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                      {selectedCert.issuer}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      ID: {selectedCert.credentialId} · {selectedCert.date}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {selectedCert.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] cursor-pointer shrink-0"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Embedded PDF or Image Stage */}
              <div className="flex-1 min-h-[380px] sm:min-h-[480px] bg-[#0B100E] flex items-center justify-center overflow-auto">
                {selectedCert.fileType === "image" ? (
                  <img
                    src={selectedCert.pdfUrl}
                    alt={`${selectedCert.title} certificate`}
                    className="max-w-full max-h-[68vh] object-contain p-3"
                  />
                ) : (
                  <iframe
                    src={`${selectedCert.pdfUrl}#view=FitH`}
                    title={`${selectedCert.title} PDF`}
                    className="w-full h-full min-h-[380px] sm:min-h-[480px] border-0"
                  />
                )}
              </div>

              {/* Modal Footer */}
              <div
                className="px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3 shrink-0"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skillsAcquired.map((sk) => (
                    <span
                      key={sk}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-full border text-[var(--text-muted)]"
                      style={{ borderColor: "var(--border-hairline)" }}
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider text-[#F6F3EC] transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "var(--accent-emerald)" }}
                  >
                    <span>Open Tab</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
