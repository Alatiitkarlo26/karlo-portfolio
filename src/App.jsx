import { useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorksSection from './components/WorksSection';
import SkillsSection from './components/SkillsSection';
import SystemStudioSection from './components/SystemStudioSection';
import AboutSection from './components/AboutSection';
import TypingSprintSection from './components/TypingSprintSection';
import ContactSection from './components/ContactSection';
import Footer, { SettingsSection } from './components/Footer';
import SettingsDialog from './components/SettingsDialog';
import ScrollProgressRail from './components/ScrollProgressRail';
import CommandPalette from './components/CommandPalette';
import DevTerminal from './components/DevTerminal';
import BackgroundAtmosphere from './components/BackgroundAtmosphere';

function PortfolioShell() {
  const settingsDialogRef = useRef(null);
  const commandDialogRef = useRef(null);
  const terminalDialogRef = useRef(null);
  const projectDialogRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const [preferredModalTab, setPreferredModalTab] = useState('architecture');
  const [highlightedStack, setHighlightedStack] = useState(null);
  const [replaySignal, setReplaySignal] = useState(0);
  const { prefs } = useAccessibility();

  const motionMode =
    prefs.reducedMotion === 'reduce'
      ? 'always'
      : prefs.reducedMotion === 'no-preference'
        ? 'never'
        : 'user';

  const openSettings = () => {
    settingsDialogRef.current?.showModal();
  };

  const openCommandPalette = () => {
    commandDialogRef.current?.showModal();
  };

  const openTerminal = () => {
    terminalDialogRef.current?.showModal();
  };

  const openProjectFromOverlay = (project, tab = 'architecture') => {
    setPreferredModalTab(tab);
    setActiveProject(project);
    projectDialogRef.current?.showModal();
  };

  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setReplaySignal((n) => n + 1);
  };

  return (
    <MotionConfig reducedMotion={motionMode}>
      <Preloader replaySignal={replaySignal} />
      <BackgroundAtmosphere />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgressRail />
      <Navbar
        onOpenSettings={openSettings}
        onOpenCommandPalette={openCommandPalette}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10">
        <Hero />
        <WorksSection
          dialogRef={projectDialogRef}
          activeProject={activeProject}
          preferredModalTab={preferredModalTab}
          onSelectProject={(project, tab = 'architecture') => {
            setPreferredModalTab(tab);
            setActiveProject(project);
          }}
          highlightedStack={highlightedStack}
          onToggleStack={setHighlightedStack}
        />
        <SkillsSection onFilterWorksBySkill={setHighlightedStack} />
        <SystemStudioSection />
        <AboutSection />
        <TypingSprintSection />
        <ContactSection />
        <SettingsSection />
      </main>

      <Footer
        onOpenSettings={openSettings}
        onOpenTerminal={openTerminal}
        onReplayIntro={replayIntro}
      />
      <SettingsDialog dialogRef={settingsDialogRef} />
      <CommandPalette
        dialogRef={commandDialogRef}
        onOpenSettings={openSettings}
        onOpenTerminal={openTerminal}
        onSelectProject={(p) => openProjectFromOverlay(p, 'architecture')}
        onReplayIntro={replayIntro}
      />
      <DevTerminal
        dialogRef={terminalDialogRef}
        onSelectProject={openProjectFromOverlay}
        onReplayIntro={replayIntro}
      />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <AccessibilityProvider>
      <PortfolioShell />
    </AccessibilityProvider>
  );
}
