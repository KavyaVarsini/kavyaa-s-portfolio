import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  ArrowUpRight,
  Sparkles,
  Copy,
  Check,
  Clock,
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { MagneticWrapper } from "./MagneticButton";

interface ContactProps {
  onOpenEnquiry: () => void;
}

function formatISTTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export default function Contact({ onOpenEnquiry }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState(() => formatISTTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatISTTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-5 md:px-10 border-t overflow-hidden"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Oversized Editorial Call-to-Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-emerald)]">
                Section 10 · Contact &amp; Enquiries
              </p>
              <span
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-primary)]"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <Clock size={11} className="text-[var(--accent-emerald)]" />
                <span>Tirupur · {istTime} IST</span>
              </span>
            </div>

            <h2 className="font-condensed text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[0.9]">
              LET&apos;S BUILD{" "}
              <span className="font-serif italic font-semibold normal-case text-[var(--accent-emerald)] block sm:inline">
                SOMETHING
              </span>{" "}
              MEANINGFUL.
            </h2>

            <p className="max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Open to Software Development &amp; Data Analytics internships, full-stack collaborations, and engineering conversations. Launch the interactive enquiry modal or reach out directly.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  data-cursor="OPEN FORM"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-mono text-xs uppercase tracking-[0.18em] text-[#F6F3EC] shadow-lg cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                >
                  <Sparkles size={14} />
                  <span>Open Project Enquiry</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full border font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-elevated)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-[var(--accent-emerald)]" />
                      <span className="text-[var(--accent-emerald)]">Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>

          {/* Right Contact Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 p-7 sm:p-8 rounded-3xl border space-y-6"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div className="space-y-4">
              <div
                className="flex items-center justify-between gap-3 pb-4 border-b"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span
                    className="w-10 h-10 rounded-full border flex items-center justify-center text-[var(--accent-emerald)] shrink-0"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <Mail size={16} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Email
                    </div>
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors truncate">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-2.5 py-1.5 rounded-full border font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--accent-emerald)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  {copied ? <Check size={11} className="text-[var(--accent-emerald)]" /> : <Copy size={11} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div
                className="flex items-center justify-between gap-3 pb-4 border-b"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="w-10 h-10 rounded-full border flex items-center justify-center text-[var(--accent-emerald)] shrink-0"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <Phone size={16} />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Phone
                    </div>
                    <a
                      href="tel:+919488722250"
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-emerald)] transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-muted)]" />
              </div>

              <div
                className="flex items-center gap-3.5 pb-4 border-b"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <span
                  className="w-10 h-10 rounded-full border flex items-center justify-center text-[var(--accent-emerald)] shrink-0"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <MapPin size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Location &amp; Timezone
                  </div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {personalInfo.location} · IST (UTC+5:30)
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-emerald)] transition-colors"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
