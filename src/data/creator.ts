export interface CreatorProfile {
  id: string;
  displayName: string;
  role: string;
  headline: string;
  bio: string;
  journeySummary: string;
  avatarUrl?: string;
  location?: string;
  githubUrl?: string;
  websiteUrl?: string;
  skills: string[];
  interests: string[];
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const CREATOR_CONSTRAINTS = {
  MAX_ID_LENGTH: 100,
  ID_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  MAX_DISPLAY_NAME_LENGTH: 80,
  MAX_ROLE_LENGTH: 100,
  MAX_HEADLINE_LENGTH: 160,
  MAX_BIO_LENGTH: 3000,
  MAX_JOURNEY_LENGTH: 2000,
  MAX_AVATAR_URL_LENGTH: 1000,
  MAX_LOCATION_LENGTH: 80,
  MAX_URL_LENGTH: 500,
  MAX_SKILLS: 20,
  MAX_INTERESTS: 12,
} as const;
