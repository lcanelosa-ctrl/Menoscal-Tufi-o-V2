import { useCallback, useEffect, useState } from 'react';
import { DIRECTORY_META } from './data/projects';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { DirectoryPage } from './components/DirectoryPage';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ArchitecturalProject, PageView, ProjectCategory } from './types';

function getViewFromHash(): PageView {
  const hash = window.location.hash.replace(/^#/, '');
  if (
    hash === 'all' ||
    hash === 'buildings' ||
    hash === 'houses' ||
    hash === 'malls' ||
    hash === 'civic'
  ) {
    return hash;
  }
  return 'landing';
}

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>(() => getViewFromHash());
  const [selectedProject, setSelectedProject] = useState<ArchitecturalProject | null>(null);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [preselectedConsultationType, setPreselectedConsultationType] = useState<
    ProjectCategory | ''
  >('');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(getViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (currentView === 'landing') {
      document.title = 'Menoscal Tufiño Proyectos — Arquitectura y Diseño Urbano';
    } else {
      document.title = DIRECTORY_META[currentView].documentTitle;
    }
  }, [currentView]);

  useEffect(() => {
    if (currentView === 'landing' && pendingSection) {
      const targetId = pendingSection;
      setPendingSection(null);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, [currentView, pendingSection]);

  const handleNavigateView = useCallback((view: PageView) => {
    setCurrentView(view);
    if (view === 'landing') {
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
    } else {
      window.location.hash = view;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (currentView !== 'landing') {
        setPendingSection(sectionId);
        setCurrentView('landing');
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [currentView]
  );

  const handleRequestConsultation = useCallback(
    (category: ProjectCategory) => {
      setPreselectedConsultationType(category);
      handleNavigateSection('consultation');
    },
    [handleNavigateSection]
  );

  const handleClearPreselectedType = useCallback(() => {
    setPreselectedConsultationType('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentView={currentView}
        onNavigateView={handleNavigateView}
        onNavigateSection={handleNavigateSection}
      />

      <main id="top" className="flex-1">
        {currentView === 'landing' ? (
          <LandingPage
            preselectedType={preselectedConsultationType}
            onClearPreselectedType={handleClearPreselectedType}
            onNavigateView={handleNavigateView}
            onSelectProject={setSelectedProject}
          />
        ) : (
          <DirectoryPage
            view={currentView}
            onNavigateView={handleNavigateView}
            onSelectProject={setSelectedProject}
          />
        )}
      </main>

      <Footer onNavigateView={handleNavigateView} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateView={handleNavigateView}
        onRequestConsultation={handleRequestConsultation}
      />
    </div>
  );
}
