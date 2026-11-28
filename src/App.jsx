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
import { useScrollReveal } from './hooks/useScrollReveal';

function parseRoute() {
  const hash = window.location.hash || '#/';
  const projectMatch = hash.match(/^#\/projects\/(.+)$/);
  if (projectMatch) {
    const found = PROJECTS.find((p) => p.id === projectMatch[1]);
    if (found) return { page: 'project-details', project: found };
  }
  if (hash === '#/about') return { page: 'about', project: null };
  if (hash === '#/work') return { page: 'work', project: null };
  if (hash === '#/skills') return { page: 'skills', project: null };
  if (hash === '#/contact') return { page: 'contact', project: null };
  return { page: 'home', project: null };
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
  const [route, setRoute] = useState(parseRoute);
  const [theme, setTheme] = useState(getInitialTheme);

  useScrollReveal(route.page + (route.project?.id || ''));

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
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectProject = (project) => {
    window.location.hash = `#/projects/${project.id}`;
  };

  const handleBackToWork = () => {
    window.location.hash = '#/work';
  };

  const activeNav = route.page === 'project-details' ? 'work' : route.page;

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeNav}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" key={route.page + (route.project?.id || '')} className="page-transition">
        <div className="mobile-route-veil" aria-hidden="true" />
        {route.page === 'home' && <Hero />}
        {route.page === 'about' && <About />}
        {route.page === 'work' && <Projects onSelectProject={handleSelectProject} />}
        {route.page === 'skills' && <Skills />}
        {route.page === 'contact' && <Contact />}
        {route.page === 'project-details' && (
          <ProjectDetails
            project={route.project}
            allProjects={PROJECTS}
            onBack={handleBackToWork}
            onSelectProject={handleSelectProject}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
