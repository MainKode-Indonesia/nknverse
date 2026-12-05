export type ProjectStatus = 'archived' | 'completed' | 'concept' | 'development';

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  coverUrl: string;
  screenshots?: string[];
  highlights?: string[];
  technologies: string[];
  featured: boolean;
  status: ProjectStatus;
  cmsStatus: 'draft' | 'published';
  demoUrl?: string;
  githubUrl?: string;
  authorId?: string;
  updatedAt?: string;
}

export const PROJECT_CONSTRAINTS = {
  MAX_SLUG_LENGTH: 100,
  SLUG_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  MAX_TITLE_LENGTH: 120,
  MAX_CATEGORY_LENGTH: 80,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_COVER_URL_LENGTH: 1000,
  MAX_SCREENSHOTS: 8,
  MAX_HIGHLIGHTS: 10,
  MAX_TECHNOLOGIES: 15,
  MAX_URL_LENGTH: 500,
} as const;

export const PROJECT_STATUS_META: Record<
  ProjectStatus,
  {
    label: string;
    badgeClass: string;
    dotClass: string;
    summary: string;
  }
> = {
  archived: {
    label: 'Archived',
    badgeClass: 'border-slate-400/30 bg-slate-500/15 text-slate-300',
    dotClass: 'bg-slate-400',
    summary:
      'Karya ini berstatus arsip historis dan didokumentasikan sebagai portofolio pengembangan di NKNVERSE tanpa layanan aktif publik.',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
    dotClass: 'bg-emerald-400',
    summary:
      'Karya ini telah selesai dikembangkan dan dipublikasikan sebagai bagian dari ekosistem NKNVERSE.',
  },
  concept: {
    label: 'Concept',
    badgeClass: 'border-[#635BFF]/40 bg-[#635BFF]/15 text-[#B4AEFF]',
    dotClass: 'bg-[#A59EFF]',
    summary:
      'Karya ini masih berada pada tahap eksplorasi konsep, arsitektur, dan perancangan visual.',
  },
  development: {
    label: 'In Development',
    badgeClass: 'border-[#35C8FF]/40 bg-[#35C8FF]/15 text-[#35C8FF]',
    dotClass: 'bg-[#35C8FF]',
    summary:
      'Karya ini sedang berada dalam fase pengembangan aktif dan iterasi berkelanjutan.',
  },
};

export function isProjectLiveLinkAllowed(
  project: Pick<Project, 'status' | 'demoUrl'>,
): boolean {
  return (
    Boolean(project.demoUrl?.trim()) &&
    project.status !== 'archived' &&
    project.status !== 'concept'
  );
}
