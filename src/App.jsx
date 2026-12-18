import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Approach from './components/Approach';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ProjectDetails from './pages/ProjectDetails';
import Preloader from './components/Preloader';
import BackgroundAnimation from './components/BackgroundAnimation';
import { PROJECTS } from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];

function getProjectFromHash() {
  const match = window.location.hash.match(/^#\/projects\/(.+)$/);
  if (!match) return null;
  return PROJECTS.find((p) => p.id === match[1]) || null;
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('praveen-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(getProjectFromHash);
  const [theme, setTheme] = useState(getInitialTheme);
  const [loading, setLoading] = useState(true);

  useScrollReveal(selectedProject ? selectedProject.id : 'single-page');
  useSmoothScroll(!loading);

  // Hide preloader after animation completes (2.8s fade-out starts + 0.5s duration)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F8FAFC' : '#111110');
    }
    try {
      localStorage.setItem('praveen-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectProject = (project) => {
    window.location.hash = `#/projects/${project.id}`;
    setSelectedProject(project);
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#projects');
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleSectionClick = (sectionId) => {
    if (selectedProject) {
      setSelectedProject(null);
      window.history.replaceState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
      return;
    }

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`page-shell${loading ? ' page-shell--loading' : ''}`}>
      {loading && <Preloader />}
      <BackgroundAnimation theme={theme} />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        sectionIds={SECTION_IDS}
        isProjectPage={Boolean(selectedProject)}
        onSectionClick={handleSectionClick}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" className="main">
        {selectedProject ? (
          <ProjectDetails
            project={selectedProject}
            allProjects={PROJECTS}
            onBack={handleBackToProjects}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <>
            <Hero introReady={!loading} theme={theme} />
            <About />
            <Projects onSelectProject={handleSelectProject} theme={theme} />
            <Experience />
            <Skills />
            <Certifications />
            <Approach />
            <FAQ />
            <Contact theme={theme} />
            <FinalCTA theme={theme} />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
