import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  RefreshCw,
} from "lucide-react";
import portraitImg from "../assets/avatar.png";
import BrandLogo from "./BrandLogo";
import { personalInfo } from "../data/portfolioData";
import { submitPortfolioForm } from "../utils/formDelivery";

export interface StoredVisitorPass {
  name: string;
  email: string;
  role: string;
  company?: string;
  stampedAt: string;
  visitCount?: number;
  visitHistory?: string[];
}

interface VisitorFolioGateProps {
  isOpen: boolean;
  savedPass: StoredVisitorPass | null;
  onAdmitted: (pass: StoredVisitorPass) => void;
  onSwitchVisitor: () => void;
}

const visitorRoles = [
  "Recruiter / Hiring Manager",
  "Software Engineer",
  "Data / ML Analyst",
  "Founder / Tech Lead",
  "Student / Collaborator",
  "Other",
];

export default function VisitorFolioGate({
  isOpen,
  savedPass,
  onAdmitted,
  onSwitchVisitor,
}: VisitorFolioGateProps) {
  const prefersReduced = useReducedMotion();
  const [folioOpened, setFolioOpened] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState(visitorRoles[0]);

  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Returning visitors open straight to their recognized guest pass card
      setFolioOpened(Boolean(savedPass));
      setSubmitting(false);
      setStamped(false);
      setErrorMsg("");
    }
  }, [isOpen, savedPass]);

  const validate = () => {
    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name to register your visit.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return false;
    }
    if (!role) {
      setErrorMsg("Please select your role.");
      return false;
    }
    setErrorMsg("");
    return true;
  };

  // First-time registration submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting || stamped) return;

    setSubmitting(true);
    setErrorMsg("");

    const now = new Date().toISOString();
    const passRecord: StoredVisitorPass = {
      name: name.trim(),
      email: email.trim(),
      role,
      company: company.trim() || undefined,
      stampedAt: now,
      visitCount: 1,
      visitHistory: [now],
    };

    const messageSummary = [
      `NEW VISITOR (Visit #1) checked into Kavya Varsini's Portfolio`,
      `Name: ${passRecord.name}`,
      `Email: ${passRecord.email}`,
      `Role: ${passRecord.role}`,
      `Company / Organisation: ${passRecord.company || "Not provided"}`,
      `First Visit Time: ${now}`,
      `Origin: ${typeof window !== "undefined" ? window.location.origin : ""}`,
    ].join("\n");

    await submitPortfolioForm({
      kind: "visitor-pass",
      name: passRecord.name,
      email: passRecord.email,
      role: passRecord.role,
      company: passRecord.company,
      visitCount: passRecord.visitCount,
      visitHistory: passRecord.visitHistory,
      message: messageSummary,
    });

    setSubmitting(false);
    setStamped(true);

    window.setTimeout(() => {
      onAdmitted(passRecord);
    }, prefersReduced ? 280 : 900);
  };

  // Returning visitor 1-click check-in (logs repeat visit & history every time they enter)
  const handleReturningContinue = async () => {
    if (!savedPass || submitting || stamped) return;

    setSubmitting(true);
    const now = new Date().toISOString();
    const nextCount = (savedPass.visitCount || 1) + 1;
    const prevHistory = savedPass.visitHistory?.length
      ? savedPass.visitHistory
      : [savedPass.stampedAt];
    const updatedPass: StoredVisitorPass = {
      ...savedPass,
      stampedAt: now,
      visitCount: nextCount,
      visitHistory: [...prevHistory, now],
    };

    const historyLines = updatedPass.visitHistory!.map((ts, i) => `  #${i + 1}: ${ts}`);
    const messageSummary = [
      `RETURN VISIT #${nextCount} — ${updatedPass.name} entered Kavya Varsini's Portfolio again`,
      `Name: ${updatedPass.name}`,
      `Email: ${updatedPass.email}`,
      `Role: ${updatedPass.role}`,
      `Company / Organisation: ${updatedPass.company || "Not provided"}`,
      `Total Visits by This Visitor: ${nextCount}`,
      `First Visit: ${prevHistory[0]}`,
      `Latest Visit: ${now}`,
      `Visit History:`,
      ...historyLines,
      `Origin: ${typeof window !== "undefined" ? window.location.origin : ""}`,
    ].join("\n");

    await submitPortfolioForm({
      kind: "visitor-pass",
      name: updatedPass.name,
      email: updatedPass.email,
      role: updatedPass.role,
      company: updatedPass.company,
      visitCount: updatedPass.visitCount,
      visitHistory: updatedPass.visitHistory,
      message: messageSummary,
    });

    setSubmitting(false);
    setStamped(true);

    window.setTimeout(() => {
      onAdmitted(updatedPass);
    }, prefersReduced ? 220 : 620);
  };

  const handleResetToNewVisitor = () => {
    setName("");
    setEmail("");
    setCompany("");
    setRole(visitorRoles[0]);
    setErrorMsg("");
    setStamped(false);
    onSwitchVisitor();
  };

  const activeVisitorName = savedPass?.name || name;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Atelier Visitor Check-In Folio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: prefersReduced ? 0 : -24 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[105] bg-[#0B100E] text-[#F6F3EC] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          {/* Subtle Architectural Grid & Emerald Halo */}
          <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none opacity-25"
            style={{
              backgroundSize: "72px 72px",
              backgroundImage:
                "linear-gradient(to right, rgba(242,239,232,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,239,232,0.06) 1px, transparent 1px)",
            }}
          />
          <div
            aria-hidden="true"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#34B384]/14 blur-[150px] pointer-events-none"
          />

          <AnimatePresence mode="wait">
            {!folioOpened && !savedPass ? (
              /* ============================================================
                 STATE 1: CLOSED FOREST-LINEN ATELIER FOLIO COVER (NEW VISITOR)
                 ============================================================ */
              <motion.button
                key="folio-cover"
                type="button"
                onClick={() => setFolioOpened(true)}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotateY: -22, scale: 0.95 }
                }
                whileHover={prefersReduced ? undefined : { y: -6 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-[400px] aspect-[3/4.1] rounded-r-2xl rounded-l-md border border-[#DDD5C7]/28 text-center flex flex-col justify-between p-7 sm:p-9 cursor-pointer shadow-[0_32px_90px_rgba(0,0,0,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34B384] overflow-hidden"
                style={{
                  background:
                    "linear-gradient(155deg, #15221C 0%, #0E1713 55%, #0A100D 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-4 border-r border-white/10 bg-gradient-to-r from-black/50 via-white/5 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-3.5 left-5 rounded-r-xl rounded-l-sm border border-dashed border-[#DDD5C7]/22 pointer-events-none"
                />

                <div className="relative z-10 pt-2">
                  <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-[#DDD5C7]/85">
                    Atelier Folio · Entry Credential
                  </p>
                  <div className="w-10 h-[1px] bg-[#34B384]/60 mx-auto mt-3" />
                </div>

                <div className="relative z-10 flex flex-col items-center my-auto py-4">
                  <div className="p-2.5 rounded-full border border-[#34B384]/35 bg-[#34B384]/10 shadow-[0_0_36px_rgba(52,179,132,0.22)] mb-6 text-[#F6F3EC]">
                    <BrandLogo size={64} />
                  </div>

                  <span className="font-condensed text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.14em] text-[#DDD5C7] leading-none">
                    PORTFOLIO
                  </span>
                  <span className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-[0.18em] text-[#F6F3EC] mt-1">
                    GUEST FOLIO
                  </span>

                  <p className="font-serif italic text-2xl text-[#34B384] mt-4">
                    {personalInfo.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#9AA8A0] mt-2">
                    Full Stack Developer · Data Analyst
                  </p>
                </div>

                <div className="relative z-10 pb-1 flex flex-col items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#DDD5C7]/30 bg-white/[0.04] hover:bg-[#34B384] hover:border-[#34B384] hover:text-[#0B100E] font-mono text-xs tracking-[0.12em] text-[#F6F3EC] transition-colors">
                    <span>Click Cover to Open Folio</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </motion.button>
            ) : (
              /* ============================================================
                 STATE 2: OPEN TWO-PAGE WARM IVORY EDITORIAL SPREAD
                 ============================================================ */
              <motion.div
                key={savedPass ? "folio-returning" : "folio-spread"}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-[#DDD5C7]/25 shadow-[0_34px_100px_rgba(0,0,0,0.8)] overflow-hidden grid grid-cols-1 md:grid-cols-12 my-auto"
                style={{ backgroundColor: "#F6F3EC", color: "#141B17" }}
              >
                {/* LEFT PAGE: Kavya's Identity Dossier + Animated Stamp */}
                <div
                  className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r relative"
                  style={{
                    backgroundColor: "#EFEAE0",
                    borderColor: "rgba(20, 27, 23, 0.14)",
                    backgroundImage:
                      "radial-gradient(rgba(14, 107, 78, 0.08) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#0E6B4E] pb-4 border-b border-[#141B17]/10">
                      <span>Atelier Pass · KV-2026</span>
                      <span className="text-[#526058]">IND · TUP</span>
                    </div>

                    <div className="mt-5 flex items-start gap-4">
                      <div className="relative w-24 h-28 rounded-xl overflow-hidden border border-[#141B17]/20 shrink-0 shadow-md bg-[#0B100E]">
                        <img
                          src={portraitImg}
                          alt="Kavya Varsini S"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 py-0.5 bg-[#0B100E]/85 text-center font-mono text-[9px] tracking-[0.18em] text-[#34B384]">
                          KV · 2026
                        </div>
                      </div>

                      <div className="space-y-2.5 min-w-0">
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#607066]">
                            Host / Creator
                          </div>
                          <div className="font-condensed text-xl font-extrabold uppercase tracking-wide text-[#141B17] leading-tight">
                            KAVYA VARSINI S
                          </div>
                        </div>

                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#607066]">
                            Discipline
                          </div>
                          <div className="text-xs font-semibold text-[#141B17]">
                            Full Stack Developer &amp; Data Analyst
                          </div>
                        </div>

                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#607066]">
                            Studio &amp; Academic
                          </div>
                          <div className="text-xs text-[#3C4A42]">
                            Tirupur, India · 8.92 CGPA
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Visitor Seal / Live Ink Stamp Area */}
                    <div className="mt-6 p-4 rounded-xl border border-dashed border-[#141B17]/20 bg-[#FBF9F5]/80 flex items-center gap-3.5 relative overflow-hidden">
                      <div className="relative w-16 h-16 rounded-full border border-dashed border-[#0E6B4E]/60 flex flex-col items-center justify-center text-center shrink-0">
                        {stamped ? (
                          <motion.div
                            initial={
                              prefersReduced
                                ? { opacity: 0 }
                                : { scale: 1.7, opacity: 0, rotate: -14 }
                            }
                            animate={{ scale: 1, opacity: 1, rotate: -6 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col items-center text-[#0E6B4E]"
                          >
                            <CheckCircle2 size={18} />
                            <span className="font-mono text-[7px] font-bold uppercase tracking-wider mt-0.5 leading-tight">
                              ADMITTED
                              <br />
                              2026
                            </span>
                          </motion.div>
                        ) : (
                          <div className="flex flex-col items-center text-[#0E6B4E]">
                            {savedPass ? <UserCheck size={15} /> : <Sparkles size={14} />}
                            <span className="font-mono text-[7px] font-semibold uppercase tracking-wider mt-0.5 leading-tight">
                              {savedPass ? "GUEST" : "FOLIO"}
                              <br />
                              {savedPass ? "PASS" : "SEAL"}
                            </span>
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] leading-relaxed text-[#526058]">
                        {stamped
                          ? `Pass stamped for ${activeVisitorName}. Opening Kavya's portfolio atelier...`
                          : savedPass
                          ? `Recognized guest card on file for ${savedPass.name}. Tap once opposite to enter.`
                          : "Sign the guest page opposite with your name, email, and role to stamp your entry pass."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* RIGHT PAGE: Returning Guest Quick Card OR Full Check-In Form */}
                <div
                  className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
                  style={{ backgroundColor: "#FBF9F5" }}
                >
                  {savedPass ? (
                    /* ========================================================
                       RETURNING VISITOR: 1-CLICK RECOGNIZED GUEST CARD
                       ======================================================== */
                    <div className="flex flex-col justify-between h-full gap-6">
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] pb-4 border-b border-[#141B17]/10">
                          <span className="text-[#0E6B4E] font-semibold">
                            Returning Guest Pass
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#607066]">
                            <ShieldCheck size={12} className="text-[#0E6B4E]" />
                            <span>Visit #{(savedPass.visitCount || 1) + 1}</span>
                          </span>
                        </div>

                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141B17] mt-5">
                          Welcome back,{" "}
                          <span className="italic text-[#0E6B4E]">
                            {savedPass.name.split(" ")[0]}
                          </span>
                        </h2>
                        <p className="text-sm text-[#526058] mt-2 leading-relaxed">
                          Your guest pass is remembered from your earlier visit—no need to re-enter your details.
                        </p>

                        {/* Saved Guest Card */}
                        <div className="mt-6 p-5 rounded-2xl border border-[#141B17]/14 bg-[#F6F3EC] space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0E6B4E] font-semibold">
                              Active Guest Card
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#0E6B4E]/12 text-[#0E6B4E] font-mono text-[10px] font-semibold">
                              {savedPass.role}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div>
                              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#607066]">
                                Name
                              </div>
                              <div className="text-sm font-semibold text-[#141B17]">
                                {savedPass.name}
                              </div>
                            </div>
                            <div>
                              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#607066]">
                                Email
                              </div>
                              <div className="text-sm text-[#3C4A42] truncate">
                                {savedPass.email}
                              </div>
                            </div>
                            {savedPass.company && (
                              <div className="sm:col-span-2">
                                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#607066]">
                                  Company / Organisation
                                </div>
                                <div className="text-sm text-[#3C4A42]">
                                  {savedPass.company}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={handleReturningContinue}
                          disabled={submitting || stamped}
                          className="w-full py-3.5 px-6 rounded-full bg-[#0E6B4E] hover:bg-[#141B17] text-[#F6F3EC] font-mono text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-70"
                        >
                          <span>
                            {stamped
                              ? "Welcome Back! Entering..."
                              : submitting
                              ? "Checking In..."
                              : `Continue as ${savedPass.name}`}
                          </span>
                          <ArrowRight size={14} />
                        </button>

                        <button
                          type="button"
                          onClick={handleResetToNewVisitor}
                          disabled={submitting || stamped}
                          className="w-full py-2.5 px-4 rounded-full border border-[#141B17]/15 hover:border-[#0E6B4E] text-[#526058] hover:text-[#141B17] font-mono text-[11px] uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <RefreshCw size={12} />
                          <span>Not {savedPass.name.split(" ")[0]}? Switch Visitor</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ========================================================
                       FIRST-TIME / NEW VISITOR: FULL CHECK-IN FORM
                       ======================================================== */
                    <>
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] pb-4 border-b border-[#141B17]/10">
                          <span className="text-[#0E6B4E] font-semibold">
                            Visitor Check-In
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#607066]">
                            <ShieldCheck size={12} className="text-[#0E6B4E]" />
                            <span>Guest Log</span>
                          </span>
                        </div>

                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141B17] mt-5">
                          Register Your Visit
                        </h2>

                        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                              <label
                                htmlFor="folio-name"
                                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058] mb-1.5"
                              >
                                Your Name *
                              </label>
                              <input
                                id="folio-name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141B17]/15 bg-[#F6F3EC] text-sm text-[#141B17] placeholder:text-[#607066]/65 focus:outline-none focus:border-[#0E6B4E] transition-colors"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="folio-email"
                                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058] mb-1.5"
                              >
                                Email Address *
                              </label>
                              <input
                                id="folio-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-[#141B17]/15 bg-[#F6F3EC] text-sm text-[#141B17] placeholder:text-[#607066]/65 focus:outline-none focus:border-[#0E6B4E] transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="folio-company"
                              className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058] mb-1.5"
                            >
                              Company / Organisation (Optional)
                            </label>
                            <input
                              id="folio-company"
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Company, college, or studio name"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#141B17]/15 bg-[#F6F3EC] text-sm text-[#141B17] placeholder:text-[#607066]/65 focus:outline-none focus:border-[#0E6B4E] transition-colors"
                            />
                          </div>

                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#526058] mb-2">
                              Your Role *
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {visitorRoles.map((r) => {
                                const active = role === r;
                                return (
                                  <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                      active
                                        ? "bg-[#141B17] text-[#F6F3EC] border-[#141B17]"
                                        : "bg-white text-[#3C4A42] border-[#141B17]/15 hover:border-[#0E6B4E]"
                                    }`}
                                  >
                                    {r}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {errorMsg && (
                            <p className="text-xs text-red-600 font-medium">
                              {errorMsg}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={submitting || stamped}
                            className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#0E6B4E] hover:bg-[#141B17] text-[#F6F3EC] font-mono text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-70"
                          >
                            <span>
                              {stamped
                                ? "Stamped! Entering Portfolio..."
                                : submitting
                                ? "Stamping Entry Pass..."
                                : `Enter Portfolio of ${personalInfo.name}`}
                            </span>
                            <ArrowRight size={14} />
                          </button>
                        </form>
                      </div>

                      <p className="mt-4 text-[11px] text-[#607066] text-center">
                        Next time you visit, your details will be saved as a 1-click guest pass.
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
