export type ProjectCategory = 'building' | 'house' | 'mall' | 'civic';

export type PageView = 'landing' | 'all' | 'buildings' | 'houses' | 'malls' | 'civic';

export interface ArchitecturalProject {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  subCategoryLabel: string;
  title: string;
  year: string;
  area: string;
  scaleAndStatus: string;
  description: string;
  directoryDescription?: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  location: string;
  structuralSystem: string;
  materials: string;
  architecturalNote: string;
}

export interface DirectoryMeta {
  view: Exclude<PageView, 'landing'>;
  category?: ProjectCategory;
  kicker: string;
  title: string;
  filterLabel: string;
  documentTitle: string;
}
