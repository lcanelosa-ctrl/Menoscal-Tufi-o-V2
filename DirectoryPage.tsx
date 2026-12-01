import { DIRECTORY_META, PROJECTS } from '../data/projects';
import { ArchitecturalProject, PageView } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';

interface DirectoryPageProps {
  view: Exclude<PageView, 'landing'>;
  onNavigateView: (view: PageView) => void;
  onSelectProject: (project: ArchitecturalProject) => void;
}

const FILTER_TABS: Exclude<PageView, 'landing'>[] = [
  'all',
  'buildings',
  'houses',
  'malls',
  'civic',
];

export function DirectoryPage({
  view,
  onNavigateView,
  onSelectProject,
}: DirectoryPageProps) {
  const meta = DIRECTORY_META[view];
  const filteredProjects = meta.category
    ? PROJECTS.filter((p) => p.category === meta.category)
    : PROJECTS;

  return (
    <>
      {/* Page Header & Back Navigation */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-8 pt-8 pb-6 flex flex-col gap-6">
        <div>
          <button
            type="button"
            onClick={() => onNavigateView('landing')}
            className="inline-flex items-center gap-1 font-body text-[14px] leading-[20px] tracking-[0.2px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Volver al Inicio</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] text-light-primary uppercase">
              {meta.kicker}
            </span>
            <h1 className="font-display text-[28px] leading-[34px] tracking-[-0.25px] md:text-[42px] md:leading-[48px] md:tracking-[-0.5px] font-semibold text-light-on-surface text-balance">
              {meta.title}
            </h1>
          </div>

          {/* Typology Filter Controls */}
          <nav
            aria-label="Tipologías de proyectos"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tabView) => {
              const tabMeta = DIRECTORY_META[tabView];
              const isActive = view === tabView;
              return (
                <button
                  key={tabView}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigateView(tabView)}
                  className={`inline-flex items-center gap-1 px-4 py-2 rounded-full font-body text-[12px] leading-[16px] tracking-[0.4px] whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
                  }`}
                >
                  <span>{tabMeta.filterLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Projects List */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 flex flex-col gap-4">
          {filteredProjects.map((project) => {
            const kickerLabel =
              view === 'all' ? project.categoryLabel : project.subCategoryLabel;
            const summaryText =
              view === 'all'
                ? project.description
                : (project.directoryDescription ?? project.description);

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Ver ficha de ${project.title}`}
                className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer"
              >
                <div className="md:col-span-4 aspect-[4/3] md:aspect-[16/10] w-full bg-light-surface-container overflow-hidden">
                  <ArchitecturalImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    title={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ease-out"
                  />
                </div>

                <div className="md:col-span-8 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] text-light-primary uppercase">
                        {kickerLabel}
                      </span>
                      <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] text-light-on-surface-variant uppercase tabular-nums">
                        · {project.year}
                      </span>
                    </div>
                    <h2 className="font-headline text-[28px] leading-[34px] font-medium text-light-on-surface group-hover:text-light-primary transition-colors duration-150">
                      {project.title}
                    </h2>
                    <p className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface-variant">
                      {summaryText}
                    </p>
                  </div>

                  <div className="flex sm:flex-col sm:items-end gap-4 sm:gap-1 shrink-0">
                    <span className="font-body text-[16px] leading-[24px] tracking-[0.1px] text-light-on-surface tabular-nums">
                      {project.area}
                    </span>
                    <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] text-light-on-surface-variant uppercase tabular-nums">
                      {project.scaleAndStatus}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
