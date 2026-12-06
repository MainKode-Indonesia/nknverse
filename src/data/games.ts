export interface Game {
  slug: string;
  title: string;
  category?: string;
  genres?: string[];
  description?: string;
  developer?: string;
  publisher?: string;
  releaseDate?: string;
  minOs?: string;
  minCpu?: string;
  minRam?: string;
  minGpu?: string;
  minStorage?: string;
  recOs?: string;
  recCpu?: string;
  recRam?: string;
  recGpu?: string;
  recStorage?: string;
  featured?: boolean;
  posterUrl: string;
  bannerUrl: string;
  steamUrl: string;
  downloadUrl: string;
  playUrl?: string;
  status: 'draft' | 'published';
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const GAME_CONSTRAINTS = {
  MAX_SLUG_LENGTH: 100,
  SLUG_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  MAX_TITLE_LENGTH: 120,
  MAX_CATEGORY_LENGTH: 60,
  MAX_GENRES: 8,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_COMPANY_LENGTH: 200,
  MAX_RELEASE_DATE_LENGTH: 100,
  MAX_SPEC_FIELD_LENGTH: 400,
  MAX_IMAGE_URL_LENGTH: 1000,
  MAX_URL_LENGTH: 500,
} as const;

