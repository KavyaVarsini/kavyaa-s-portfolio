import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  ExternalLink,
  ShieldCheck,
  X,
  Download,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import {
  certifications,
  type CertificationItem,
  type CertificationCategory,
} from "../data/portfolioData";
import CertificateDocumentPreview from "./CertificateDocumentPreview";

type TrackFilter = "All" | CertificationCategory;

const certTracks: { id: TrackFilter; label: string }[] = [
  { id: "All", label: "All Credentials" },
  { id: "Engineering & Cloud", label: "Engineering & Cloud" },
  { id: "Data & AI", label: "Data & AI" },
  { id: "Internship & Hackathons", label: "Internship & Hackathons" },
  { id: "Community & Social", label: "IEEE & Community" },
];

export default function CredentialsVault() {
  const prefersReduced = useReducedMotion();
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("All");
  const [cardIndex, setCardIndex] = useState(0);
  const [fullscreenCert, setFullscreenCert] = useState<CertificationItem | null>(null);

  const trackCerts =
    activeTrack === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeTrack);

  const safeIndex = cardIndex < trackCerts.length ? cardIndex : 0;
  const activeCert = trackCerts[safeIndex] || certifications[0];

  const handleTrackChange = (track: TrackFilter) => {
    setActiveTrack(track);
    setCardIndex(0);
  };

  const prevCard = () => {
    setCardIndex((prev) => (prev - 1 + trackCerts.length) % trackCerts.length);
  };

  const nextCard = () => {
    setCardIndex((prev) => (prev + 1) % trackCerts.length);
  };

  useEffect(() => {
    if (!fullscreenCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreenCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreenCert]);

  return (
    <section
      id="certificates"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header + Track Filter Switcher */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)] mb-3">
              Verified Certificates · {certifications.length} Total Credentials
            </p>
            <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.95]">
              Credential{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)]">
                Deck
              </span>{" "}
              &amp; Live Inspector
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Certificate Tracks"
            className="flex flex-wrap gap-2"
          >
            {certTracks.map((track) => {
              const selected = activeTrack === track.id;
              const count =
                track.id === "All"
                  ? certifications.length
                  : certifications.filter((c) => c.category === track.id).length;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTrackChange(track.id)}
                  className={`px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-all cursor-pointer border ${
                    selected
                      ? "bg-[var(--bg-contrast)] text-[var(--text-on-contrast)] border-[var(--bg-contrast)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {track.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Interactive Stage: Left = Fanned Deck (4) | Right = Curator Live Desk (1) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT (5 cols): Fanned Interactive Card Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="relative pt-3 pb-4 px-2">
              {trackCerts.length > 2 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 top-5 bottom-2 rounded-3xl border opacity-45 rotate-2 pointer-events-none"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: "var(--border-strong)",
                  }}
                />
              )}
              {trackCerts.length > 1 && (
                <div
                  aria-hidden="true"
                  onClick={nextCard}
                  className="absolute inset-x-3.5 top-4 bottom-3 rounded-3xl border opacity-75 -rotate-1 cursor-pointer transition-transform hover:-rotate-2"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: "var(--border-strong)",
                  }}
                />
              )}

              {/* Active Top Deck Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTrack}-${activeCert.credentialId}-${activeCert.title}`}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: 24, rotate: 2, scale: 0.97 }
                  }
                  animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: -24, rotate: -2, scale: 0.97 }
                  }
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 p-6 sm:p-7 rounded-3xl border shadow-[var(--shadow-editorial)] min-h-[360px] flex flex-col justify-between"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--accent-emerald)",
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                        <Layers size={11} />
                        <span>
                          Card {String(safeIndex + 1).padStart(2, "0")} /{" "}
                          {String(trackCerts.length).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {activeCert.date}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-1.5">
                        {activeCert.issuer}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[var(--text-primary)] leading-snug flex items-start gap-2.5">
                        <Award
                          size={20}
                          className="text-[var(--accent-emerald)] shrink-0 mt-1"
                        />
                        <span>{activeCert.title}</span>
                      </h3>
                    </div>

                    {activeCert.highlight && (
                      <div className="inline-block font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-[var(--accent-emerald)]/40 text-[var(--accent-emerald)] font-semibold">
                        {activeCert.highlight}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeCert.skillsAcquired.map((sk) => (
                        <span
                          key={sk}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-md border text-[var(--text-secondary)]"
                          style={{
                            backgroundColor: "var(--bg-primary)",
                            borderColor: "var(--border-hairline)",
                          }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 pt-4 border-t flex items-center justify-between gap-3 font-mono text-[11px]"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] truncate">
                      <ShieldCheck
                        size={13}
                        className="text-[var(--accent-emerald)] shrink-0"
                      />
                      <span className="truncate">{activeCert.credentialId}</span>
                    </span>

                    <button
                      type="button"
                      onClick={nextCard}
                      className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-emerald)] hover:underline cursor-pointer"
                    >
                      Flip Next →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Deck Controls + Compact Progress Dots */}
            <div
              className="p-3.5 rounded-2xl border flex items-center justify-between gap-3"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous certificate in deck"
                className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] transition-colors cursor-pointer shrink-0"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1 flex-wrap justify-center">
                {trackCerts.map((c, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={`${c.title}-${idx}`}
                      type="button"
                      onClick={() => setCardIndex(idx)}
                      aria-label={`Select ${c.title}`}
                      title={c.title}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        active
                          ? "w-5 bg-[var(--accent-emerald)]"
                          : "w-1.5 bg-[var(--border-strong)] hover:bg-[var(--accent-sage)]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextCard}
                aria-label="Next certificate in deck"
                className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] hover:text-[var(--accent-emerald)] transition-colors cursor-pointer shrink-0"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* RIGHT (7 cols): Curator's Live Borderless Document Inspector */}
          <div
            className="lg:col-span-7 rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)] flex flex-col"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            {/* Desk Header Bar */}
            <div
              className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-primary)",
              }}
            >
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-emerald)] block">
                  Live Document Inspector · {activeCert.category}
                </span>
                <span className="text-xs font-medium text-[var(--text-primary)] truncate block">
                  {activeCert.title} — {activeCert.issuer}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeCert.pdfUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <Download size={12} />
                  <span>Save</span>
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreenCert(activeCert)}
                  data-cursor="EXPAND"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#F6F3EC] cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                >
                  <Maximize2 size={11} />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>

            {/* Clean Theme-Matched Paper Mat (Zero Black Background!) */}
            <div
              className="relative flex-1 min-h-[340px] sm:min-h-[430px] p-4 sm:p-6 flex items-center justify-center"
              style={{ backgroundColor: "var(--bg-primary)" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCert.pdfUrl}
                  initial={{ opacity: 0.35, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.22 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <CertificateDocumentPreview
                    url={activeCert.pdfUrl}
                    fileType={activeCert.fileType}
                    title={activeCert.title}
                    maxHeightClass="max-h-[410px]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          FULLSCREEN CERTIFICATE LIGHTBOX MODAL
          ================================================================ */}
      <AnimatePresence>
        {fullscreenCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${fullscreenCert.title} Certificate Preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setFullscreenCert(null)}
            className="fixed inset-0 z-[115] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)] flex flex-col max-h-[92vh]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-strong)",
              }}
            >
              <div
                className="flex items-start justify-between gap-4 px-6 py-4 border-b shrink-0"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[var(--accent-emerald-soft)] text-[var(--accent-emerald)] font-semibold">
                      {fullscreenCert.issuer}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      ID: {fullscreenCert.credentialId} · {fullscreenCert.date}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {fullscreenCert.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setFullscreenCert(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] cursor-pointer shrink-0"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Clean Borderless Stage in Fullscreen Modal */}
              <div
                className="flex-1 p-4 sm:p-6 flex items-center justify-center overflow-auto"
                style={{ backgroundColor: "var(--bg-primary)" }}
              >
                <CertificateDocumentPreview
                  url={fullscreenCert.pdfUrl}
                  fileType={fullscreenCert.fileType}
                  title={fullscreenCert.title}
                  maxHeightClass="max-h-[68vh]"
                />
              </div>

              <div
                className="px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3 shrink-0"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {fullscreenCert.skillsAcquired.map((sk) => (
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
                    href={fullscreenCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                  <a
                    href={fullscreenCert.pdfUrl}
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
