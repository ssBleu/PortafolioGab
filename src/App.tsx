import { useState } from 'react';
import { AboutTimelineSection } from './components/AboutTimelineSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import type { ProjectCase } from './data/portfolio';

export function App() {
  const [fxEnabled, setFxEnabled] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [preselectedScope, setPreselectedScope] = useState('');

  const handleStartBriefFromProject = (category: string) => {
    setSelectedProject(null);
    setPreselectedScope(category);
    const target = document.getElementById('contacto');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#07080C] text-[#F2F4F8]">
      {fxEnabled && (
        <>
          <div
            aria-hidden="true"
            className="cyber-grid-bg pointer-events-none fixed inset-0 z-0 opacity-65"
          />
          <div
            aria-hidden="true"
            className="cyber-scanlines pointer-events-none fixed inset-0 z-30 opacity-25"
          />
        </>
      )}

      <div className="relative z-10">
        <Navbar fxEnabled={fxEnabled} onToggleFx={() => setFxEnabled((prev) => !prev)} />
        <main>
          <HeroSection fxEnabled={fxEnabled} />
          <MarqueeStrip />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CapabilitiesSection />
          <AboutTimelineSection />
        </main>
        <ContactFooterSection preselectedScope={preselectedScope} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onStartBriefFromProject={(category) => handleStartBriefFromProject(category)}
      />
    </div>
  );
}

export default App;
