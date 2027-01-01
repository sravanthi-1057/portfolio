import { useCallback, useState } from "react";
import "./App.css";
import { ScrollProvider } from "./context/ScrollProvider";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

const INTRO_STORAGE_KEY = "sravanthi_portfolio_intro_seen";

function hasSeenIntroInSession() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function SectionSquiggle() {
  return (
    <div className="section-divider" aria-hidden="true">
      <svg viewBox="0 0 260 18" width="220" height="16" fill="none">
        <path
          d="M4 9C24 2 44 16 64 9C84 2 104 16 124 9C144 2 164 16 184 9C204 2 224 16 256 9"
          stroke="#30221F"
          strokeOpacity="0.24"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function App() {
  const [showPreloader, setShowPreloader] = useState(
    () => !hasSeenIntroInSession()
  );
  const [heroReady, setHeroReady] = useState(() => hasSeenIntroInSession());

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleIntroFinish = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    setShowPreloader(false);
  }, []);

  return (
    <ScrollProvider locked={showPreloader}>
      {showPreloader && (
        <Preloader
          onRevealStart={handleRevealStart}
          onFinish={handleIntroFinish}
        />
      )}

      <div
        className="portfolio-shell"
        inert={showPreloader ? true : undefined}
        aria-hidden={showPreloader || undefined}
      >
        <Navbar />
        <main>
          <Hero ready={heroReady} />
          <SectionSquiggle />
          <About />
          <SectionSquiggle />
          <Projects />
          <SectionSquiggle />
          <Journey />
          <SectionSquiggle />
          <Skills />
          <SectionSquiggle />
          <Achievements />
          <SectionSquiggle />
          <Contact />
        </main>
      </div>
    </ScrollProvider>
  );
}

export default App;
