import { PageView } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentView: PageView;
  onNavigateView: (view: PageView) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({ currentView, onNavigateView, onNavigateSection }: HeaderProps) {
  const isDirectory = currentView !== 'landing';
  const isAllView = currentView === 'all';
  const isTypologyDirectory =
    currentView === 'buildings' ||
    currentView === 'houses' ||
    currentView === 'malls' ||
    currentView === 'civic';

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 h-20 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigateView('landing')}
          className="flex items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer shrink-0"
        >
          <BrandMark size={36} />
          <div className="flex flex-col">
            <span className="font-body text-[16px] leading-tight tracking-[0.1px] text-light-on-surface whitespace-nowrap">
              Menoscal Tufiño
            </span>
            <span className="font-label text-[11px] leading-[16px] font-medium text-light-primary uppercase tracking-wider whitespace-nowrap">
              Proyectos
            </span>
          </div>
        </button>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() =>
              isDirectory ? onNavigateView('all') : onNavigateSection('projects')
            }
            className={`font-body text-[14px] leading-[20px] tracking-[0.2px] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer ${
              isAllView
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Proyectos
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('typologies')}
            className={`font-body text-[14px] leading-[20px] tracking-[0.2px] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer ${
              isTypologyDirectory
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Tipologías
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('studio')}
            className="font-body text-[14px] leading-[20px] tracking-[0.2px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
          >
            Estudio
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('consultation')}
            className="font-body text-[14px] leading-[20px] tracking-[0.2px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contacto
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection('consultation')}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-light-primary text-light-on-primary px-4 sm:px-6 py-3 rounded-sm font-body text-[14px] leading-[20px] tracking-[0.2px] hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 ease-out cursor-pointer"
          >
            <span>Agendar Consulta</span>
          </button>
        </div>
      </div>
    </header>
  );
}
