import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore';
import {
  CREATOR_CONSTRAINTS,
  type CreatorProfile,
} from '../data/creator';
import { auth, db, handleFirestoreError, isFirebaseConfigured, OperationType } from './firebase';
import { ensureVerifiedAuthToken } from './projects';

export { CREATOR_CONSTRAINTS, type CreatorProfile };

const CREATOR_COLLECTION = 'creatorProfile';
const CREATOR_DOC_ID = 'main';

function toIsoDate(value: unknown): string | undefined {
  if (
    value &&
    typeof (value as { toDate?: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

function mapDocToCreator(data: DocumentData): CreatorProfile {
  return {
    displayName: String(data.displayName ?? ''),
    role: String(data.role ?? ''),
    headline: String(data.headline ?? ''),
    bio: String(data.bio ?? ''),
    journeySummary: String(data.journeySummary ?? ''),
    avatarUrl:
      typeof data.avatarUrl === 'string' && data.avatarUrl
        ? data.avatarUrl
        : undefined,
    location:
      typeof data.location === 'string' && data.location
        ? data.location
        : undefined,
    skills: Array.isArray(data.skills)
      ? data.skills.filter((s): s is string => typeof s === 'string')
      : [],
    interests: Array.isArray(data.interests)
      ? data.interests.filter((s): s is string => typeof s === 'string')
      : [],
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    createdAt: toIsoDate(data.createdAt),
    updatedAt: toIsoDate(data.updatedAt),
  };
}

export async function getCreatorProfile(): Promise<CreatorProfile | null> {
  if (!isFirebaseConfigured) return null;
  try {
    const snap = await getDoc(doc(db, CREATOR_COLLECTION, CREATOR_DOC_ID));
    if (snap.exists()) {
      return mapDocToCreator(snap.data());
    }
    return null;
  } catch (error) {
    console.warn('[Firebase] Failed to load creator profile:', error);
    return null;
  }
}

export interface CreatorProfileInput {
  displayName: string;
  role: string;
  headline: string;
  bio: string;
  journeySummary: string;
  avatarUrl?: string;
  location?: string;
  skills: string[];
  interests: string[];
}

export function validateCreatorInput(input: CreatorProfileInput): string | null {
  const displayName = input.displayName.trim();
  const role = input.role.trim();
  const headline = input.headline.trim();
  const bio = input.bio.trim();
  const journeySummary = input.journeySummary.trim();
  const avatarUrl = input.avatarUrl?.trim() ?? '';
  const location = input.location?.trim() ?? '';

  if (!displayName || displayName.length > CREATOR_CONSTRAINTS.MAX_DISPLAY_NAME_LENGTH) {
    return `Nama kreator wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_DISPLAY_NAME_LENGTH} karakter).`;
  }
  if (!role || role.length > CREATOR_CONSTRAINTS.MAX_ROLE_LENGTH) {
    return `Peran kreator wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_ROLE_LENGTH} karakter).`;
  }
  if (!headline || headline.length > CREATOR_CONSTRAINTS.MAX_HEADLINE_LENGTH) {
    return `Headline profil wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_HEADLINE_LENGTH} karakter).`;
  }
  if (!bio || bio.length > CREATOR_CONSTRAINTS.MAX_BIO_LENGTH) {
    return `Biografi wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_BIO_LENGTH} karakter).`;
  }
  if (!journeySummary || journeySummary.length > CREATOR_CONSTRAINTS.MAX_JOURNEY_LENGTH) {
    return `Ringkasan perjalanan kreatif wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_JOURNEY_LENGTH} karakter).`;
  }
  if (avatarUrl.length > CREATOR_CONSTRAINTS.MAX_AVATAR_URL_LENGTH) {
    return `URL foto profil maksimal ${CREATOR_CONSTRAINTS.MAX_AVATAR_URL_LENGTH} karakter.`;
  }
  if (
    avatarUrl &&
    !avatarUrl.startsWith('/') &&
    !avatarUrl.startsWith('https://') &&
    !avatarUrl.startsWith('http://')
  ) {
    return 'Foto profil harus berupa gambar unggahan atau URL http(s) yang valid.';
  }
  if (location.length > CREATOR_CONSTRAINTS.MAX_LOCATION_LENGTH) {
    return `Lokasi maksimal ${CREATOR_CONSTRAINTS.MAX_LOCATION_LENGTH} karakter.`;
  }
  if (input.skills.length > CREATOR_CONSTRAINTS.MAX_SKILLS) {
    return `Maksimal ${CREATOR_CONSTRAINTS.MAX_SKILLS} keahlian.`;
  }
  if (input.interests.length > CREATOR_CONSTRAINTS.MAX_INTERESTS) {
    return `Maksimal ${CREATOR_CONSTRAINTS.MAX_INTERESTS} minat.`;
  }

  return null;
}

export async function saveCreatorProfileInFirestore(
  input: CreatorProfileInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateCreatorInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const ref = doc(db, CREATOR_COLLECTION, CREATOR_DOC_ID);
  const path = `${CREATOR_COLLECTION}/${CREATOR_DOC_ID}`;
  const cleanSkills = input.skills
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, CREATOR_CONSTRAINTS.MAX_SKILLS);
  const cleanInterests = input.interests
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, CREATOR_CONSTRAINTS.MAX_INTERESTS);

  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        displayName: input.displayName.trim(),
        role: input.role.trim(),
        headline: input.headline.trim(),
        bio: input.bio.trim(),
        journeySummary: input.journeySummary.trim(),
        avatarUrl: input.avatarUrl?.trim() ?? '',
        location: input.location?.trim() ?? '',
        skills: cleanSkills,
        interests: cleanInterests,
        updatedAt: serverTimestamp(),
      });
    } else {
      const createPayload: Record<string, unknown> = {
        displayName: input.displayName.trim(),
        role: input.role.trim(),
        headline: input.headline.trim(),
        bio: input.bio.trim(),
        journeySummary: input.journeySummary.trim(),
        skills: cleanSkills,
        interests: cleanInterests,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (input.avatarUrl?.trim()) {
        createPayload.avatarUrl = input.avatarUrl.trim();
      }
      if (input.location?.trim()) {
        createPayload.location = input.location.trim();
      }
      await setDoc(ref, createPayload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCreatorProfileInFirestore(): Promise<boolean> {
  await ensureVerifiedAuthToken();
  const ref = doc(db, CREATOR_COLLECTION, CREATOR_DOC_ID);
  const path = `${CREATOR_COLLECTION}/${CREATOR_DOC_ID}`;
  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      return false;
    }
    await deleteDoc(ref);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
