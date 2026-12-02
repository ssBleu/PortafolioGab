import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AboutTimelineSection } from './components/AboutTimelineSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import {
  FloatingChapterPill,
  type ChapterMeta,
  type ThemeMode,
} from './components/FloatingChapterPill';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectSceneStage } from './components/ProjectSceneStage';
import { DEFAULT_ATMOSPHERE, PROJECTS, type ProjectCase } from './data/portfolio';

const THEME_STORAGE_KEY = 'gg-portfolio-theme';

const CHAPTERS: ChapterMeta[] = [
  { id: 'portada', index: '00', label: 'Portada', subtitle: 'Intro' },
  ...PROJECTS.map((project, idx) => ({
    id: idx === 0 ? 'obras' : project.id,
    index: project.index,
    label: project.title,
    subtitle: project.year,
  })),
  { id: 'perfil', index: '05', label: 'Perfil', subtitle: 'Enfoque' },
  { id: 'contacto', index: '06', label: 'Contacto', subtitle: 'Brief' },
];

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'paper' || saved === 'ink') return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }
  return 'ink';
}

export function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [heroMounted, setHeroMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [preselectedScope, setPreselectedScope] = useState('');

  const scrollRef = useRef<HTMLElement | null>(null);
  const activeChapterRef = useRef(0);
  const lastStepTimeRef = useRef(0);

  useEffect(() => {
    activeChapterRef.current = activeChapter;
  }, [activeChapter]);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => setHeroMounted(true));
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'ink' ? '#0A0B0E' : '#F4F2EC');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const jumpToSection = useCallback((sectionId: string) => {
    const container = scrollRef.current;
    const target = document.getElementById(sectionId);
    if (!container || !target) return;

    const idx = CHAPTERS.findIndex((c) => c.id === sectionId);
    if (idx !== -1) {
      activeChapterRef.current = idx;
      setActiveChapter(idx);
    }

    container.scrollTo({
      top: target.offsetTop,
      behavior: 'smooth',
    });
  }, []);

  const stepChapter = useCallback(
    (delta: -1 | 1) => {
      const nextIdx = Math.max(
        0,
        Math.min(CHAPTERS.length - 1, activeChapterRef.current + delta),
      );
      if (nextIdx !== activeChapterRef.current) {
        jumpToSection(CHAPTERS[nextIdx].id);
      }
    },
    [jumpToSection],
  );

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const sections = CHAPTERS.map((chapter) => document.getElementById(chapter.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = CHAPTERS.findIndex((c) => c.id === entry.target.id);
          if (idx !== -1) {
            activeChapterRef.current = idx;
            setActiveChapter(idx);
          }
        });
      },
      { root: container, threshold: 0.45 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (event: WheelEvent) => {
      if (selectedProject) return;
      if (Math.abs(event.deltaY) < 16) return;

      const dir = event.deltaY > 0 ? 1 : -1;
      const currentEl = document.getElementById(CHAPTERS[activeChapterRef.current]?.id ?? '');
      if (currentEl) {
        const topEdge = currentEl.offsetTop;
        const bottomEdge = topEdge + currentEl.offsetHeight;
        if (dir > 0 && container.scrollTop + container.clientHeight < bottomEdge - 8) return;
        if (dir < 0 && container.scrollTop > topEdge + 8) return;
      }

      const nextIdx = activeChapterRef.current + dir;
      if (nextIdx < 0 || nextIdx >= CHAPTERS.length) return;

      event.preventDefault();
      const now = Date.now();
      if (now - lastStepTimeRef.current < 620) return;

      lastStepTimeRef.current = now;
      jumpToSection(CHAPTERS[nextIdx].id);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [jumpToSection, selectedProject]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedProject || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }

      if (
        event.key === 'ArrowDown' ||
        event.key === 'PageDown' ||
        (event.key === ' ' && tag !== 'BUTTON' && tag !== 'A')
      ) {
        event.preventDefault();
        stepChapter(event.key === ' ' && event.shiftKey ? -1 : 1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        stepChapter(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, stepChapter]);

  const handleStartBriefFromProject = (category: string) => {
    setSelectedProject(null);
    setPreselectedScope(category);
    jumpToSection('contacto');
  };

  const activeProject =
    activeChapter >= 1 && activeChapter <= PROJECTS.length ? PROJECTS[activeChapter - 1] : null;
  const atmosphere = activeProject ? activeProject.atmosphere : DEFAULT_ATMOSPHERE;
  const glowColor = theme === 'ink' ? atmosphere.inkGlow : atmosphere.paperGlow;

  const themeVars = {
    '--scene-accent': theme === 'ink' ? atmosphere.inkAccent : atmosphere.paperAccent,
    '--scene-accent-bg': theme === 'ink' ? atmosphere.inkAccentBg : atmosphere.paperAccentBg,
    '--scene-accent-ink': theme === 'ink' ? atmosphere.inkAccentOnBg : atmosphere.paperAccentOnBg,
  } as CSSProperties;

  return (
    <div
      style={themeVars}
      className="relative h-[100dvh] overflow-hidden bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-500"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 82% 65% at 56% 14%, ${glowColor}, transparent 75%)`,
        }}
      />
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-10" />

      <main
        ref={scrollRef}
        className="relative z-10 h-[100dvh] snap-y snap-mandatory overflow-y-auto"
      >
        <section
          id={CHAPTERS[0].id}
          className={`flex min-h-[100dvh] snap-start snap-always items-center ${
            activeChapter === 0 && heroMounted ? 'is-visible' : ''
          }`}
        >
          <HeroSection onJumpToSection={jumpToSection} />
        </section>

        {PROJECTS.map((project, idx) => {
          const sectionId = idx === 0 ? 'obras' : project.id;
          const isVisible = activeChapter === idx + 1;
          return (
            <section
              key={project.id}
              id={sectionId}
              className={`flex min-h-[100dvh] snap-start snap-always items-center border-t border-[var(--hairline)] ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <ProjectSceneStage
                project={project}
                reversed={idx % 2 === 1}
                onOpenModal={setSelectedProject}
              />
            </section>
          );
        })}

        <section
          id="perfil"
          className={`flex min-h-[100dvh] snap-start snap-always items-center border-t border-[var(--hairline)] ${
            activeChapter === PROJECTS.length + 1 ? 'is-visible' : ''
          }`}
        >
          <AboutTimelineSection />
        </section>

        <section
          id="contacto"
          className={`flex min-h-[100dvh] snap-start snap-always items-center border-t border-[var(--hairline)] ${
            activeChapter === PROJECTS.length + 2 ? 'is-visible' : ''
          }`}
        >
          <ContactFooterSection preselectedScope={preselectedScope} />
        </section>
      </main>

      <FloatingChapterPill
        chapters={CHAPTERS}
        activeIndex={activeChapter}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'ink' ? 'paper' : 'ink'))}
        onSelectChapter={jumpToSection}
        onStepChapter={stepChapter}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onStartBriefFromProject={handleStartBriefFromProject}
      />
    </div>
  );
}

export default App;
