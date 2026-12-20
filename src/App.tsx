import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import CustomCursor from "./components/CustomCursor";
import VisitorFolioGate, { type StoredVisitorPass } from "./components/VisitorFolioGate";
import CinematicIntro from "./components/CinematicIntro";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import AtelierBlades from "./components/AtelierBlades";
import About from "./components/About";
import ResearchAndHonors from "./components/ResearchAndHonors";
import ProjectShowcase from "./components/ProjectShowcase";
import DevelopmentShowcase from "./components/DevelopmentShowcase";
import DataAnalyticsShowcase from "./components/DataAnalyticsShowcase";
import SkillsExperience from "./components/SkillsExperience";
import CredentialsVault from "./components/CredentialsVault";
import Contact from "./components/Contact";
import EnquiryModal from "./components/EnquiryModal";
import Footer from "./components/Footer";
import { submitPortfolioForm } from "./utils/formDelivery";

const VISITOR_STORAGE_KEY = "kavya-visitor-pass-v1";
const SESSION_ADMITTED_KEY = "kavya-session-admitted-v1";

function loadStoredPass(): StoredVisitorPass | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredVisitorPass>;
    if (parsed && typeof parsed.name === "string" && typeof parsed.email === "string") {
      return parsed as StoredVisitorPass;
    }
  } catch {
    // Ignore storage/parse errors
  }
  return null;
}

function isSessionAdmitted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_ADMITTED_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [visitorPass, setVisitorPass] = useState<StoredVisitorPass | null>(() => loadStoredPass());
  // Only show the Guest Card on the very first visit; returning visitors enter seamlessly
  const [folioOpen, setFolioOpen] = useState<boolean>(() => loadStoredPass() === null);
  const [introVisible, setIntroVisible] = useState<boolean>(() => loadStoredPass() !== null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const loggedReturnVisitRef = useRef(false);

  // Silently log repeat visits with full history whenever a recognized visitor returns in a new session
  useEffect(() => {
    if (loggedReturnVisitRef.current) return;
    const saved = loadStoredPass();
    if (!saved || isSessionAdmitted()) return;

    loggedReturnVisitRef.current = true;
    const now = new Date().toISOString();
    const nextCount = (saved.visitCount || 1) + 1;
    const prevHistory = saved.visitHistory?.length ? saved.visitHistory : [saved.stampedAt];
    const updatedPass: StoredVisitorPass = {
      ...saved,
      stampedAt: now,
      visitCount: nextCount,
      visitHistory: [...prevHistory, now],
    };

    try {
      window.localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(updatedPass));
      window.sessionStorage.setItem(SESSION_ADMITTED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisitorPass(updatedPass);

    const historyLines = updatedPass.visitHistory!.map((ts, i) => `  #${i + 1}: ${ts}`);
    const message = [
      `RETURN VISIT #${nextCount} — ${updatedPass.name} visited Kavya Varsini's Portfolio again`,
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

    void submitPortfolioForm({
      kind: "visitor-pass",
      name: updatedPass.name,
      email: updatedPass.email,
      role: updatedPass.role,
      company: updatedPass.company,
      message,
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleVisitorAdmitted = (pass: StoredVisitorPass) => {
    try {
      window.localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(pass));
      window.sessionStorage.setItem(SESSION_ADMITTED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisitorPass(pass);
    setFolioOpen(false);
    setIntroVisible(false);
  };

  const handleSwitchVisitor = () => {
    try {
      window.localStorage.removeItem(VISITOR_STORAGE_KEY);
      window.sessionStorage.removeItem(SESSION_ADMITTED_KEY);
    } catch {
      // Ignore storage errors
    }
    setVisitorPass(null);
  };

  const handleReopenFolio = () => {
    setFolioOpen(true);
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-hidden">
          {/* Subtle Film Grain Overlay */}
          <div className="noise-overlay" aria-hidden="true" />

          {/* Desktop Editorial Cursor */}
          <CustomCursor />

          {/* Visitor Entry Credential (Full form on 1st visit, 1-click pass on return) */}
          <VisitorFolioGate
            isOpen={folioOpen}
            savedPass={visitorPass}
            onAdmitted={handleVisitorAdmitted}
            onSwitchVisitor={handleSwitchVisitor}
          />

          {/* Section 01: Full-Screen Cinematic Dark-to-Light Intro (Returning Visitors / Replay) */}
          <CinematicIntro
            isVisible={!folioOpen && introVisible}
            onComplete={() => setIntroVisible(false)}
          />

          {/* Section 03: Sticky Editorial Navigation */}
          <Navbar
            onOpenEnquiry={() => setEnquiryOpen(true)}
            onOpenPalette={() => setPaletteOpen(true)}
          />

          {/* Main Experience Flow */}
          <main className="relative z-10">
            {/* Section 02: Main Hero */}
            <Hero onOpenEnquiry={() => setEnquiryOpen(true)} />

            {/* Section 04: Kinetic Atelier Blades */}
            <AtelierBlades />

            {/* Section 05: Editorial About & Journey */}
            <About />

            {/* Published Research, Honors & Campus Leadership */}
            <ResearchAndHonors />

            {/* Section 06: Image-First Project Showcase */}
            <ProjectShowcase />

            {/* Section 07: Full-Stack Development Showcase */}
            <DevelopmentShowcase />

            {/* Section 08: Data Analytics & Research Showcase */}
            <DataAnalyticsShowcase />

            {/* Section 09: Interactive Skills */}
            <SkillsExperience />

            {/* Separate Credentials Section (4 + 1 Interactive Deck & Live Inspector) */}
            <CredentialsVault />

            {/* Section 10: Contact Experience */}
            <Contact onOpenEnquiry={() => setEnquiryOpen(true)} />
          </main>

          {/* Section 11: Minimalist Editorial Footer */}
          <Footer
            onReplayIntro={() => setIntroVisible(true)}
            onOpenFolio={handleReopenFolio}
            visitorPass={visitorPass}
          />

          {/* Interactive Project Enquiry Modal */}
          <EnquiryModal
            isOpen={enquiryOpen}
            onClose={() => setEnquiryOpen(false)}
          />

          {/* Quick Jump Command Palette (Ctrl+K / Cmd+K) */}
          <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenEnquiry={() => setEnquiryOpen(true)}
            onReplayIntro={() => setIntroVisible(true)}
            onOpenFolio={handleReopenFolio}
          />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
