import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetails from './pages/ProjectDetails';
import { PROJECTS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollReveal } from './hooks/useScrollReveal';

const SECTION_IDS = ['top', 'about', 'skills', 'work', 'contact'];

function getProjectFromHash() {
  const match = window.location.hash.match(/^#\/projects\/(.+)$/);
  if (!match) return null;
  return PROJECTS.find((p) => p.id === match[1]) || null;
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('praveen-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(getProjectFromHash);
  const [theme, setTheme] = useState(getInitialTheme);
  const activeSection = useActiveSection(selectedProject ? [] : SECTION_IDS);

  useScrollReveal(selectedProject ? selectedProject.id : 'single-page');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('praveen-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectProject = (project) => {
    window.location.hash = `#/projects/${project.id}`;
    setSelectedProject(project);
  };

  const handleBackToWork = () => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#work');
    requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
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
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={selectedProject ? 'work' : activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSectionClick={handleSectionClick}
      />

      <main id="main-content" className="page-transition">
        {selectedProject ? (
          <ProjectDetails
            project={selectedProject}
            allProjects={PROJECTS}
            onBack={handleBackToWork}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects onSelectProject={handleSelectProject} />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
