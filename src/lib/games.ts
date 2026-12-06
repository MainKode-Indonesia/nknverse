import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { GAME_CONSTRAINTS, type Game } from '../data/games';
import { auth, db, handleFirestoreError, isFirebaseConfigured, OperationType } from './firebase';
import { ensureVerifiedAuthToken } from './projects';

export { GAME_CONSTRAINTS, type Game };

const GAMES_COLLECTION = 'games';

function toIsoDate(value: unknown): string | undefined {
  if (
    value &&
    typeof (value as { toDate?: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

function mapDocToGame(data: DocumentData): Game {
  const genres = Array.isArray(data.genres)
    ? data.genres.filter((g): g is string => typeof g === 'string' && Boolean(g.trim()))
    : typeof data.category === 'string' && data.category.trim()
      ? data.category.split(',').map((s) => s.trim()).filter(Boolean)
      : ['Interactive'];

  return {
    slug: String(data.slug ?? ''),
    title: String(data.title ?? ''),
    category: genres[0] || 'Interactive',
    genres,
    description:
      typeof data.description === 'string' && data.description.trim()
        ? data.description.trim()
        : undefined,
    developer: typeof data.developer === 'string' ? data.developer.trim() : undefined,
    publisher: typeof data.publisher === 'string' ? data.publisher.trim() : undefined,
    releaseDate: typeof data.releaseDate === 'string' ? data.releaseDate.trim() : undefined,
    minOs: typeof data.minOs === 'string' ? data.minOs.trim() : undefined,
    minCpu: typeof data.minCpu === 'string' ? data.minCpu.trim() : undefined,
    minRam: typeof data.minRam === 'string' ? data.minRam.trim() : undefined,
    minGpu: typeof data.minGpu === 'string' ? data.minGpu.trim() : undefined,
    minStorage: typeof data.minStorage === 'string' ? data.minStorage.trim() : undefined,
    recOs: typeof data.recOs === 'string' ? data.recOs.trim() : undefined,
    recCpu: typeof data.recCpu === 'string' ? data.recCpu.trim() : undefined,
    recRam: typeof data.recRam === 'string' ? data.recRam.trim() : undefined,
    recGpu: typeof data.recGpu === 'string' ? data.recGpu.trim() : undefined,
    recStorage: typeof data.recStorage === 'string' ? data.recStorage.trim() : undefined,
    featured: Boolean(data.featured),
    posterUrl: String(data.posterUrl ?? ''),
    bannerUrl: String(data.bannerUrl ?? ''),
    steamUrl: String(data.steamUrl ?? ''),
    downloadUrl: String(data.downloadUrl ?? ''),
    playUrl:
      typeof data.playUrl === 'string' && data.playUrl.trim()
        ? data.playUrl.trim()
        : undefined,
    status: data.status === 'draft' ? 'draft' : 'published',
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    createdAt: toIsoDate(data.createdAt),
    updatedAt: toIsoDate(data.updatedAt),
  };
}

function sortGames(games: Game[]): Game[] {
  return [...games].sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    const timeA = Date.parse(a.updatedAt ?? a.createdAt ?? '') || 0;
    const timeB = Date.parse(b.updatedAt ?? b.createdAt ?? '') || 0;
    if (timeB !== timeA) return timeB - timeA;
    return a.title.localeCompare(b.title);
  });
}

export async function getPublishedGames(): Promise<Game[]> {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(
      collection(db, GAMES_COLLECTION),
      where('status', '==', 'published'),
    );
    const snapshot = await getDocs(q);
    return sortGames(
      snapshot.docs.map((docSnap) => mapDocToGame(docSnap.data())),
    );
  } catch (error) {
    console.warn('[Firebase] Failed to load published games:', error);
    return [];
  }
}

export async function getAllGamesForAdmin(): Promise<Game[]> {
  await ensureVerifiedAuthToken();
  const user = auth.currentUser;

  try {
    const snapshot = await getDocs(collection(db, GAMES_COLLECTION));
    return sortGames(
      snapshot.docs.map((docSnap) => mapDocToGame(docSnap.data())),
    );
  } catch (error) {
    if (user) {
      try {
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        if (adminDoc.exists()) {
          const [pubSnap, ownSnap] = await Promise.all([
            getDocs(
              query(
                collection(db, GAMES_COLLECTION),
                where('status', '==', 'published'),
              ),
            ),
            getDocs(
              query(
                collection(db, GAMES_COLLECTION),
                where('authorId', '==', user.uid),
              ),
            ),
          ]);
          const bySlug = new Map<string, Game>();
          for (const docSnap of [...pubSnap.docs, ...ownSnap.docs]) {
            const mapped = mapDocToGame(docSnap.data());
            if (mapped.slug) {
              bySlug.set(mapped.slug, mapped);
            }
          }
          return sortGames(Array.from(bySlug.values()));
        }
      } catch {
        // Fall through
      }
    }
    handleFirestoreError(error, OperationType.LIST, GAMES_COLLECTION);
  }
}

export interface GameInput {
  slug: string;
  title: string;
  genres: string[];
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
}

function isHttpOrLocalImage(url: string): boolean {
  return (
    url.startsWith('/') ||
    url.startsWith('https://') ||
    url.startsWith('http://')
  );
}

function isHttpUrl(url: string): boolean {
  return url.startsWith('https://') || url.startsWith('http://');
}

export function validateGameInput(input: GameInput): string | null {
  const slug = input.slug.trim();
  const title = input.title.trim();
  const genres = (input.genres ?? []).map((g) => g.trim()).filter(Boolean);
  const description = input.description?.trim() ?? '';
  const developer = input.developer?.trim() ?? '';
  const publisher = input.publisher?.trim() ?? '';
  const releaseDate = input.releaseDate?.trim() ?? '';
  const posterUrl = input.posterUrl.trim();
  const bannerUrl = input.bannerUrl.trim();
  const steamUrl = input.steamUrl.trim();
  const downloadUrl = input.downloadUrl.trim();
  const playUrl = input.playUrl?.trim() ?? '';

  if (!slug || slug.length > GAME_CONSTRAINTS.MAX_SLUG_LENGTH) {
    return `Slug game wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_SLUG_LENGTH} karakter).`;
  }
  if (!GAME_CONSTRAINTS.SLUG_PATTERN.test(slug)) {
    return 'Slug game hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).';
  }
  if (!title || title.length > GAME_CONSTRAINTS.MAX_TITLE_LENGTH) {
    return `Judul game wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_TITLE_LENGTH} karakter).`;
  }
  if (genres.length === 0) {
    return 'Pilih atau tambahkan minimal 1 genre untuk game.';
  }
  if (genres.length > GAME_CONSTRAINTS.MAX_GENRES) {
    return `Maksimal ${GAME_CONSTRAINTS.MAX_GENRES} genre per game.`;
  }
  if (genres.some((g) => g.length > GAME_CONSTRAINTS.MAX_CATEGORY_LENGTH)) {
    return `Nama setiap genre maksimal ${GAME_CONSTRAINTS.MAX_CATEGORY_LENGTH} karakter.`;
  }
  if (description.length > GAME_CONSTRAINTS.MAX_DESCRIPTION_LENGTH) {
    return `Deskripsi maksimal ${GAME_CONSTRAINTS.MAX_DESCRIPTION_LENGTH} karakter.`;
  }
  if (developer.length > GAME_CONSTRAINTS.MAX_COMPANY_LENGTH) {
    return `Nama Developer maksimal ${GAME_CONSTRAINTS.MAX_COMPANY_LENGTH} karakter.`;
  }
  if (publisher.length > GAME_CONSTRAINTS.MAX_COMPANY_LENGTH) {
    return `Nama Publisher maksimal ${GAME_CONSTRAINTS.MAX_COMPANY_LENGTH} karakter.`;
  }
  if (releaseDate.length > GAME_CONSTRAINTS.MAX_RELEASE_DATE_LENGTH) {
    return `Tanggal rilis maksimal ${GAME_CONSTRAINTS.MAX_RELEASE_DATE_LENGTH} karakter.`;
  }
  if (!posterUrl || posterUrl.length > GAME_CONSTRAINTS.MAX_IMAGE_URL_LENGTH) {
    return `Poster vertical wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_IMAGE_URL_LENGTH} karakter).`;
  }
  if (!isHttpOrLocalImage(posterUrl)) {
    return 'Poster vertical harus berupa gambar unggahan atau URL http(s) yang valid.';
  }
  if (!bannerUrl || bannerUrl.length > GAME_CONSTRAINTS.MAX_IMAGE_URL_LENGTH) {
    return `Banner game wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_IMAGE_URL_LENGTH} karakter).`;
  }
  if (!isHttpOrLocalImage(bannerUrl)) {
    return 'Banner game harus berupa gambar unggahan atau URL http(s) yang valid.';
  }
  if (!steamUrl || steamUrl.length > GAME_CONSTRAINTS.MAX_URL_LENGTH) {
    return `Link Spec (Steam) wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_URL_LENGTH} karakter).`;
  }
  if (!isHttpUrl(steamUrl)) {
    return 'Link Spec (Steam) harus diawali https:// atau http://.';
  }
  if (!downloadUrl || downloadUrl.length > GAME_CONSTRAINTS.MAX_URL_LENGTH) {
    return `Link Download wajib diisi (maksimal ${GAME_CONSTRAINTS.MAX_URL_LENGTH} karakter).`;
  }
  if (!isHttpUrl(downloadUrl)) {
    return 'Link Download harus diawali https:// atau http://.';
  }
  if (playUrl.length > GAME_CONSTRAINTS.MAX_URL_LENGTH) {
    return `Link Play maksimal ${GAME_CONSTRAINTS.MAX_URL_LENGTH} karakter.`;
  }
  if (playUrl && !isHttpUrl(playUrl)) {
    return 'Link Play harus diawali https:// atau http://.';
  }

  return null;
}

function clampStr(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

export async function createGameInFirestore(input: GameInput): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateGameInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const slug = input.slug.trim();
  const path = `${GAMES_COLLECTION}/${slug}`;
  const cleanGenres = input.genres
    .map((g) => g.trim().slice(0, GAME_CONSTRAINTS.MAX_CATEGORY_LENGTH))
    .filter(Boolean)
    .slice(0, GAME_CONSTRAINTS.MAX_GENRES);

  const payload: Record<string, unknown> = {
    slug,
    title: clampStr(input.title, GAME_CONSTRAINTS.MAX_TITLE_LENGTH),
    category: cleanGenres[0] || 'Interactive',
    genres: cleanGenres,
    featured: Boolean(input.featured),
    posterUrl: input.posterUrl.trim(),
    bannerUrl: input.bannerUrl.trim(),
    steamUrl: input.steamUrl.trim(),
    downloadUrl: input.downloadUrl.trim(),
    status: input.status,
    authorId: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const description = clampStr(input.description, GAME_CONSTRAINTS.MAX_DESCRIPTION_LENGTH);
  const developer = clampStr(input.developer, GAME_CONSTRAINTS.MAX_COMPANY_LENGTH);
  const publisher = clampStr(input.publisher, GAME_CONSTRAINTS.MAX_COMPANY_LENGTH);
  const releaseDate = clampStr(input.releaseDate, GAME_CONSTRAINTS.MAX_RELEASE_DATE_LENGTH);
  const minOs = clampStr(input.minOs, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const minCpu = clampStr(input.minCpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const minRam = clampStr(input.minRam, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const minGpu = clampStr(input.minGpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const minStorage = clampStr(input.minStorage, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const recOs = clampStr(input.recOs, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const recCpu = clampStr(input.recCpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const recRam = clampStr(input.recRam, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const recGpu = clampStr(input.recGpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const recStorage = clampStr(input.recStorage, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH);
  const playUrl = clampStr(input.playUrl, GAME_CONSTRAINTS.MAX_URL_LENGTH);

  if (description) payload.description = description;
  if (developer) payload.developer = developer;
  if (publisher) payload.publisher = publisher;
  if (releaseDate) payload.releaseDate = releaseDate;
  if (minOs) payload.minOs = minOs;
  if (minCpu) payload.minCpu = minCpu;
  if (minRam) payload.minRam = minRam;
  if (minGpu) payload.minGpu = minGpu;
  if (minStorage) payload.minStorage = minStorage;
  if (recOs) payload.recOs = recOs;
  if (recCpu) payload.recCpu = recCpu;
  if (recRam) payload.recRam = recRam;
  if (recGpu) payload.recGpu = recGpu;
  if (recStorage) payload.recStorage = recStorage;
  if (playUrl) payload.playUrl = playUrl;

  try {
    await setDoc(doc(db, GAMES_COLLECTION, slug), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateGameInFirestore(
  slug: string,
  input: GameInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateGameInput({ ...input, slug });
  if (validationError) {
    throw new Error(validationError);
  }

  const path = `${GAMES_COLLECTION}/${slug}`;
  const cleanGenres = input.genres
    .map((g) => g.trim().slice(0, GAME_CONSTRAINTS.MAX_CATEGORY_LENGTH))
    .filter(Boolean)
    .slice(0, GAME_CONSTRAINTS.MAX_GENRES);

  const updatePayload: Record<string, unknown> = {
    title: clampStr(input.title, GAME_CONSTRAINTS.MAX_TITLE_LENGTH),
    category: cleanGenres[0] || 'Interactive',
    genres: cleanGenres,
    description: clampStr(input.description, GAME_CONSTRAINTS.MAX_DESCRIPTION_LENGTH),
    developer: clampStr(input.developer, GAME_CONSTRAINTS.MAX_COMPANY_LENGTH),
    publisher: clampStr(input.publisher, GAME_CONSTRAINTS.MAX_COMPANY_LENGTH),
    releaseDate: clampStr(input.releaseDate, GAME_CONSTRAINTS.MAX_RELEASE_DATE_LENGTH),
    minOs: clampStr(input.minOs, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    minCpu: clampStr(input.minCpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    minRam: clampStr(input.minRam, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    minGpu: clampStr(input.minGpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    minStorage: clampStr(input.minStorage, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    recOs: clampStr(input.recOs, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    recCpu: clampStr(input.recCpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    recRam: clampStr(input.recRam, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    recGpu: clampStr(input.recGpu, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    recStorage: clampStr(input.recStorage, GAME_CONSTRAINTS.MAX_SPEC_FIELD_LENGTH),
    featured: Boolean(input.featured),
    posterUrl: input.posterUrl.trim(),
    bannerUrl: input.bannerUrl.trim(),
    steamUrl: input.steamUrl.trim(),
    downloadUrl: input.downloadUrl.trim(),
    playUrl: clampStr(input.playUrl, GAME_CONSTRAINTS.MAX_URL_LENGTH),
    status: input.status,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, GAMES_COLLECTION, slug), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteGameInFirestore(slug: string): Promise<void> {
  await ensureVerifiedAuthToken();
  const path = `${GAMES_COLLECTION}/${slug}`;
  try {
    await deleteDoc(doc(db, GAMES_COLLECTION, slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
