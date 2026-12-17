import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import CustomCursor from "./components/CustomCursor";
import CinematicIntro from "./components/CinematicIntro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InteractiveDoors from "./components/InteractiveDoors";
import About from "./components/About";
import ProjectShowcase from "./components/ProjectShowcase";
import DevelopmentShowcase from "./components/DevelopmentShowcase";
import DataAnalyticsShowcase from "./components/DataAnalyticsShowcase";
import SkillsExperience from "./components/SkillsExperience";
import Contact from "./components/Contact";
import EnquiryModal from "./components/EnquiryModal";
import Footer from "./components/Footer";

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen overflow-x-hidden">
          {/* Subtle Film Grain Overlay */}
          <div className="noise-overlay" aria-hidden="true" />

          {/* Desktop Editorial Cursor */}
          <CustomCursor />

          {/* Section 01: Full-Screen Cinematic Dark-to-Light Intro */}
          <CinematicIntro
            isVisible={introVisible}
            onComplete={() => setIntroVisible(false)}
          />

          {/* Section 03: Sticky Editorial Navigation */}
          <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />

          {/* Main Experience Flow */}
          <main className="relative z-10">
            {/* Section 02: Main Hero */}
            <Hero onOpenEnquiry={() => setEnquiryOpen(true)} />

            {/* Section 04: Interactive Architectural Doors */}
            <InteractiveDoors />

            {/* Section 05: Editorial About & Journey */}
            <About />

            {/* Section 06: Image-First Project Showcase */}
            <ProjectShowcase />

            {/* Section 07: Full-Stack Development Showcase */}
            <DevelopmentShowcase />

            {/* Section 08: Data Analytics & Research Showcase */}
            <DataAnalyticsShowcase />

            {/* Section 09: Interactive Skills & Credentials Vault */}
            <SkillsExperience />

            {/* Section 10: Contact Experience */}
            <Contact onOpenEnquiry={() => setEnquiryOpen(true)} />
          </main>

          {/* Section 11: Minimalist Editorial Footer */}
          <Footer onReplayIntro={() => setIntroVisible(true)} />

          {/* Interactive Project Enquiry Modal */}
          <EnquiryModal
            isOpen={enquiryOpen}
            onClose={() => setEnquiryOpen(false)}
          />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
