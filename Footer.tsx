import { PageView } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigateView: (view: PageView) => void;
}

export function Footer({ onNavigateView }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigateView('landing')}
          className="flex items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
        >
          <BrandMark size={28} />
          <span className="font-body text-[14px] leading-[22px] tracking-[0.1px] text-light-on-surface">
            Menoscal Tufiño Proyectos
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-6 text-light-on-surface-variant">
          <a
            href="mailto:estudio@menoscaltufino.com"
            className="font-body text-[14px] leading-[22px] tracking-[0.1px] hover:text-light-primary transition-colors duration-150"
          >
            estudio@menoscaltufino.com
          </a>
          <span className="font-label text-[11px] leading-[16px] font-medium tracking-[0.6px] uppercase">
            Edificios · Casas · Centros Comerciales · Urbano
          </span>
        </div>
      </div>
    </footer>
  );
}
