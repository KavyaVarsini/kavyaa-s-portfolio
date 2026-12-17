import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const projectTypes = [
  "Full-Stack Web Application",
  "Data Analytics & Dashboard",
  "UI/UX & Frontend Build",
  "Software / Data Internship Opportunity",
  "Research / Academic Collaboration",
];

const budgetRanges = [
  "Not specified / Internship / Academic",
  "Under ₹15,000",
  "₹15,000 – ₹40,000",
  "₹40,000+",
];

export default function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const validate = () => {
    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please provide a valid email address.");
      return false;
    }
    if (description.trim().length < 10) {
      setErrorMsg("Please share a short project description (at least 10 characters).");
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${personalInfo.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            projectType,
            budget: budget || "Not specified",
            message: description.trim(),
            _subject: `Portfolio Enquiry: ${projectType} from ${name.trim()}`,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (data.success === "true" || data.success === true) {
        setStatus("success");
        setName("");
        setEmail("");
        setBudget("");
        setDescription("");
      } else {
        throw new Error("Submission was not confirmed by the form endpoint.");
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        `Unable to deliver automatically right now. Please email directly at ${personalInfo.email}.`
      );
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Project Enquiry Form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border overflow-hidden shadow-[var(--shadow-editorial)] my-auto"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
            }}
          >
            {/* Modal Top Bar */}
            <div
              className="flex items-start justify-between gap-4 px-6 py-5 border-b"
              style={{ borderColor: "var(--border-hairline)" }}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-emerald)]">
                  Project &amp; Role Enquiry
                </p>
                <h3 className="font-condensed text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] mt-1">
                  Start a Conversation
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry modal"
                className="w-9 h-9 rounded-full border flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-emerald)] cursor-pointer"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <X size={17} />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-type"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="enquiry-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-budget"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2"
                  >
                    Project Budget (Optional)
                  </label>
                  <select
                    id="enquiry-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    {budgetRanges.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-desc"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2"
                >
                  Project Description *
                </label>
                <textarea
                  id="enquiry-desc"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share goals, timeline, or role details..."
                  className="w-full px-4 py-3 rounded-xl border text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors resize-none"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: "var(--border-hairline)",
                  }}
                />
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-500 flex items-start gap-2.5">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{errorMsg}</p>
                    <a
                      href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                        `Enquiry: ${projectType}`
                      )}&body=${encodeURIComponent(description)}`}
                      className="inline-flex items-center gap-1 underline font-mono"
                    >
                      <Mail size={12} />
                      <span>Open in email client instead</span>
                    </a>
                  </div>
                </div>
              )}

              {status === "success" && (
                <div className="p-3.5 rounded-xl bg-[var(--accent-emerald-soft)] border border-[var(--accent-emerald)] text-xs text-[var(--accent-emerald)] flex items-center gap-2.5 font-mono">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>
                    Enquiry delivered to {personalInfo.email}. I&apos;ll respond shortly.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Direct email: {personalInfo.email}
                </span>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-mono text-xs uppercase tracking-[0.16em] text-[#F6F3EC] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                >
                  <Send size={14} />
                  <span>
                    {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
