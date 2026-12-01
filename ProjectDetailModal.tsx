import { useEffect } from 'react';
import { CATEGORY_TO_VIEW } from '../data/projects';
import { ArchitecturalProject, PageView, ProjectCategory } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectDetailModalProps {
  project: ArchitecturalProject | null;
  onClose: () => void;
  onNavigateView: (view: PageView) => void;
  onRequestConsultation: (category: ProjectCategory) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onNavigateView,
  onRequestConsultation,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const targetDirectory = CATEGORY_TO_VIEW[project.category];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full bg-light-surface-container overflow-hidden">
          <ArchitecturalImage
            src={project.imageUrl}
            alt={project.imageAlt}
            title={project.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de proyecto"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant flex items-center justify-center hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2 font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase">
              <span className="text-light-primary">{project.categoryLabel}</span>
              <span className="text-light-on-surface-variant" aria-hidden="true">·</span>
              <span className="text-light-on-surface-variant">{project.subCategoryLabel}</span>
              <span className="text-light-on-surface-variant tabular-nums" aria-hidden="true">·</span>
              <span className="text-light-on-surface-variant tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-headline text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] font-medium text-light-on-surface text-balance"
            >
              {project.title}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant">
              {project.architecturalNote}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase text-light-on-surface-variant">
                Superficie y Escala
              </span>
              <span className="font-body text-[15px] text-light-on-surface tabular-nums">
                {project.area} · {project.scaleAndStatus}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase text-light-on-surface-variant">
                Emplazamiento
              </span>
              <span className="font-body text-[15px] text-light-on-surface">
                {project.location}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase text-light-on-surface-variant">
                Sistema Estructural
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface">
                {project.structuralSystem}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase text-light-on-surface-variant">
                Materialidad
              </span>
              <span className="font-body text-[14px] leading-[22px] text-light-on-surface">
                {project.materials}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateView(targetDirectory);
              }}
              className="inline-flex items-center gap-2 font-body text-[14px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
            >
              <span>Ver directorio de {project.categoryLabel}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const cat = project.category;
                onClose();
                onRequestConsultation(cat);
              }}
              className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-sm font-body text-[14px] leading-[20px] tracking-[0.2px] hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-150 cursor-pointer"
            >
              <span>Consultar proyecto similar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
