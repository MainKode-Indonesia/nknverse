import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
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

function mapDocToCreator(id: string, data: DocumentData): CreatorProfile {
  return {
    id,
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
    githubUrl:
      typeof data.githubUrl === 'string' && data.githubUrl
        ? data.githubUrl
        : undefined,
    websiteUrl:
      typeof data.websiteUrl === 'string' && data.websiteUrl
        ? data.websiteUrl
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

function sortCreators(list: CreatorProfile[]): CreatorProfile[] {
  return [...list].sort((a, b) => {
    if (a.id === CREATOR_DOC_ID && b.id !== CREATOR_DOC_ID) return -1;
    if (b.id === CREATOR_DOC_ID && a.id !== CREATOR_DOC_ID) return 1;
    const timeA = Date.parse(a.createdAt ?? '') || 0;
    const timeB = Date.parse(b.createdAt ?? '') || 0;
    if (timeA && timeB && timeA !== timeB) return timeA - timeB;
    return a.displayName.localeCompare(b.displayName);
  });
}

export async function getAllCreatorProfiles(): Promise<CreatorProfile[]> {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(
      collection(db, CREATOR_COLLECTION),
      where('displayName', '>', ''),
      limit(50),
    );
    const snapshot = await getDocs(q);
    return sortCreators(
      snapshot.docs.map((docSnap) => mapDocToCreator(docSnap.id, docSnap.data())),
    );
  } catch (error) {
    console.warn('[Firebase] Failed to load creator profiles:', error);
    return [];
  }
}

export async function getCreatorProfileById(id: string): Promise<CreatorProfile | null> {
  if (!isFirebaseConfigured || !id) return null;
  try {
    const snap = await getDoc(doc(db, CREATOR_COLLECTION, id));
    if (snap.exists()) {
      return mapDocToCreator(snap.id, snap.data());
    }
    return null;
  } catch (error) {
    console.warn(`[Firebase] Failed to load creator profile "${id}":`, error);
    return null;
  }
}

export async function getCreatorProfile(): Promise<CreatorProfile | null> {
  if (!isFirebaseConfigured) return null;
  const mainDoc = await getCreatorProfileById(CREATOR_DOC_ID);
  if (mainDoc) return mainDoc;
  const all = await getAllCreatorProfiles();
  return all[0] ?? null;
}

export interface CreatorProfileInput {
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
}

export function slugifyCreatorId(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, CREATOR_CONSTRAINTS.MAX_ID_LENGTH);
}

export function validateCreatorId(id: string): string | null {
  const cleanId = id.trim();
  if (!cleanId || cleanId.length > CREATOR_CONSTRAINTS.MAX_ID_LENGTH) {
    return `ID / Slug kreator wajib diisi (maksimal ${CREATOR_CONSTRAINTS.MAX_ID_LENGTH} karakter).`;
  }
  if (!CREATOR_CONSTRAINTS.ID_PATTERN.test(cleanId)) {
    return 'ID / Slug kreator hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).';
  }
  return null;
}

export function validateCreatorInput(input: CreatorProfileInput): string | null {
  const displayName = input.displayName.trim();
  const role = input.role.trim();
  const headline = input.headline.trim();
  const bio = input.bio.trim();
  const journeySummary = input.journeySummary.trim();
  const avatarUrl = input.avatarUrl?.trim() ?? '';
  const location = input.location?.trim() ?? '';
  const githubUrl = input.githubUrl?.trim() ?? '';
  const websiteUrl = input.websiteUrl?.trim() ?? '';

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
  if (githubUrl.length > CREATOR_CONSTRAINTS.MAX_URL_LENGTH) {
    return `URL GitHub maksimal ${CREATOR_CONSTRAINTS.MAX_URL_LENGTH} karakter.`;
  }
  if (githubUrl && !githubUrl.startsWith('https://') && !githubUrl.startsWith('http://')) {
    return 'URL GitHub harus diawali http:// atau https://.';
  }
  if (websiteUrl.length > CREATOR_CONSTRAINTS.MAX_URL_LENGTH) {
    return `URL Website maksimal ${CREATOR_CONSTRAINTS.MAX_URL_LENGTH} karakter.`;
  }
  if (websiteUrl && !websiteUrl.startsWith('https://') && !websiteUrl.startsWith('http://')) {
    return 'URL Website harus diawali http:// atau https://.';
  }
  if (input.skills.length > CREATOR_CONSTRAINTS.MAX_SKILLS) {
    return `Maksimal ${CREATOR_CONSTRAINTS.MAX_SKILLS} keahlian.`;
  }
  if (input.interests.length > CREATOR_CONSTRAINTS.MAX_INTERESTS) {
    return `Maksimal ${CREATOR_CONSTRAINTS.MAX_INTERESTS} minat.`;
  }

  return null;
}

export async function createCreatorProfileInFirestore(
  id: string,
  input: CreatorProfileInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const idError = validateCreatorId(id);
  if (idError) {
    throw new Error(idError);
  }
  const validationError = validateCreatorInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const cleanId = id.trim();
  const ref = doc(db, CREATOR_COLLECTION, cleanId);
  const path = `${CREATOR_COLLECTION}/${cleanId}`;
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
      throw new Error(`Creator dengan ID "${cleanId}" sudah terdaftar. Gunakan ID/slug lain.`);
    }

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
    if (input.githubUrl?.trim()) {
      createPayload.githubUrl = input.githubUrl.trim();
    }
    if (input.websiteUrl?.trim()) {
      createPayload.websiteUrl = input.websiteUrl.trim();
    }
    await setDoc(ref, createPayload);
  } catch (error) {
    if (error instanceof Error && error.message.includes('sudah terdaftar')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCreatorProfileInFirestore(
  id: string,
  input: CreatorProfileInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const idError = validateCreatorId(id);
  if (idError) {
    throw new Error(idError);
  }
  const validationError = validateCreatorInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const cleanId = id.trim();
  const ref = doc(db, CREATOR_COLLECTION, cleanId);
  const path = `${CREATOR_COLLECTION}/${cleanId}`;
  const cleanSkills = input.skills
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, CREATOR_CONSTRAINTS.MAX_SKILLS);
  const cleanInterests = input.interests
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, CREATOR_CONSTRAINTS.MAX_INTERESTS);

  try {
    await updateDoc(ref, {
      displayName: input.displayName.trim(),
      role: input.role.trim(),
      headline: input.headline.trim(),
      bio: input.bio.trim(),
      journeySummary: input.journeySummary.trim(),
      avatarUrl: input.avatarUrl?.trim() ?? '',
      location: input.location?.trim() ?? '',
      githubUrl: input.githubUrl?.trim() ?? '',
      websiteUrl: input.websiteUrl?.trim() ?? '',
      skills: cleanSkills,
      interests: cleanInterests,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveCreatorProfileInFirestore(
  input: CreatorProfileInput,
  id: string = CREATOR_DOC_ID,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const cleanId = id.trim() || CREATOR_DOC_ID;
  const ref = doc(db, CREATOR_COLLECTION, cleanId);
  const existing = await getDoc(ref);
  if (existing.exists()) {
    await updateCreatorProfileInFirestore(cleanId, input);
  } else {
    await createCreatorProfileInFirestore(cleanId, input);
  }
}

export async function deleteCreatorProfileInFirestore(
  id: string = CREATOR_DOC_ID,
): Promise<boolean> {
  await ensureVerifiedAuthToken();
  const cleanId = id.trim() || CREATOR_DOC_ID;
  const ref = doc(db, CREATOR_COLLECTION, cleanId);
  const path = `${CREATOR_COLLECTION}/${cleanId}`;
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

export async function deleteAllCreatorProfilesInFirestore(): Promise<number> {
  await ensureVerifiedAuthToken();
  const all = await getAllCreatorProfiles();
  if (all.length === 0) return 0;
  let deleted = 0;
  for (const creator of all) {
    const ok = await deleteCreatorProfileInFirestore(creator.id);
    if (ok) deleted += 1;
  }
  return deleted;
}
