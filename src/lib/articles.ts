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
  ARTICLE_CONSTRAINTS,
  estimateReadingTimeMinutes,
  parseArticleContent,
  type Article,
  type ArticleContentBlock,
} from '../data/articles';
import { auth, db, handleFirestoreError, isFirebaseConfigured, OperationType } from './firebase';
import { ensureVerifiedAuthToken } from './projects';

export {
  ARTICLE_CONSTRAINTS,
  estimateReadingTimeMinutes,
  parseArticleContent,
  type Article,
  type ArticleContentBlock,
};

const ARTICLES_COLLECTION = 'articles';

interface FirestoreArticleDoc {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverUrl?: string;
  tags: string[];
  readingTimeMinutes: number;
  featured: boolean;
  status: 'draft' | 'published';
  authorName: string;
  authorId: string;
}

function toIsoDate(value: unknown): string | undefined {
  if (
    value &&
    typeof (value as { toDate?: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

function mapDocToArticle(data: DocumentData): Article {
  const content = String(data.content ?? '');
  const rawMinutes = Number(data.readingTimeMinutes);
  const readingTimeMinutes =
    Number.isFinite(rawMinutes) && rawMinutes >= 1
      ? Math.min(ARTICLE_CONSTRAINTS.MAX_READING_MINUTES, Math.round(rawMinutes))
      : estimateReadingTimeMinutes(content);

  return {
    slug: String(data.slug ?? ''),
    title: String(data.title ?? ''),
    category: String(data.category ?? 'Creative Tech'),
    excerpt: String(data.excerpt ?? ''),
    content,
    coverUrl:
      typeof data.coverUrl === 'string' && data.coverUrl ? data.coverUrl : undefined,
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === 'string')
      : [],
    readingTimeMinutes,
    featured: Boolean(data.featured),
    status: data.status === 'draft' ? 'draft' : 'published',
    authorName: String(data.authorName ?? 'NKNVERSE'),
    authorId: typeof data.authorId === 'string' ? data.authorId : undefined,
    createdAt: toIsoDate(data.createdAt),
    updatedAt: toIsoDate(data.updatedAt),
  };
}

function sortArticlesDesc(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    const timeA = Date.parse(a.updatedAt ?? a.createdAt ?? '') || 0;
    const timeB = Date.parse(b.updatedAt ?? b.createdAt ?? '') || 0;
    if (timeB !== timeA) return timeB - timeA;
    return a.title.localeCompare(b.title);
  });
}

export async function getPublishedArticles(): Promise<Article[]> {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(
      collection(db, ARTICLES_COLLECTION),
      where('status', '==', 'published'),
    );
    const snapshot = await getDocs(q);
    return sortArticlesDesc(
      snapshot.docs.map((docSnap) => mapDocToArticle(docSnap.data())),
    );
  } catch (error) {
    console.warn('[Firebase] Failed to load published articles:', error);
    return [];
  }
}

export async function getPublishedArticleBySlug(
  slug: string,
): Promise<Article | null> {
  if (!isFirebaseConfigured || !ARTICLE_CONSTRAINTS.SLUG_PATTERN.test(slug)) {
    return null;
  }

  try {
    const q = query(
      collection(db, ARTICLES_COLLECTION),
      where('slug', '==', slug),
      where('status', '==', 'published'),
      limit(1),
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return mapDocToArticle(snap.docs[0].data());
    }
    return null;
  } catch (error) {
    console.warn(`[Firebase] Failed to lookup article "${slug}":`, error);
    return null;
  }
}

export async function getAllArticlesForAdmin(): Promise<Article[]> {
  await ensureVerifiedAuthToken();
  const user = auth.currentUser;

  try {
    const snapshot = await getDocs(collection(db, ARTICLES_COLLECTION));
    return sortArticlesDesc(
      snapshot.docs.map((docSnap) => mapDocToArticle(docSnap.data())),
    );
  } catch (error) {
    if (user) {
      try {
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        if (adminDoc.exists()) {
          const [pubSnap, ownSnap] = await Promise.all([
            getDocs(
              query(
                collection(db, ARTICLES_COLLECTION),
                where('status', '==', 'published'),
              ),
            ),
            getDocs(
              query(
                collection(db, ARTICLES_COLLECTION),
                where('authorId', '==', user.uid),
              ),
            ),
          ]);
          const bySlug = new Map<string, Article>();
          for (const docSnap of [...pubSnap.docs, ...ownSnap.docs]) {
            const mapped = mapDocToArticle(docSnap.data());
            if (mapped.slug) {
              bySlug.set(mapped.slug, mapped);
            }
          }
          return sortArticlesDesc(Array.from(bySlug.values()));
        }
      } catch {
        // Fall through to structured error reporting
      }
    }
    handleFirestoreError(error, OperationType.LIST, ARTICLES_COLLECTION);
  }
}

export interface ArticleInput {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverUrl?: string;
  tags: string[];
  featured: boolean;
  status: 'draft' | 'published';
  authorName: string;
}

export function validateArticleInput(input: ArticleInput): string | null {
  const slug = input.slug.trim();
  const title = input.title.trim();
  const category = input.category.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  const coverUrl = input.coverUrl?.trim() ?? '';
  const authorName = input.authorName.trim();

  if (!slug || slug.length > ARTICLE_CONSTRAINTS.MAX_SLUG_LENGTH) {
    return `Slug artikel wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_SLUG_LENGTH} karakter).`;
  }
  if (!ARTICLE_CONSTRAINTS.SLUG_PATTERN.test(slug)) {
    return 'Slug artikel hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).';
  }
  if (!title || title.length > ARTICLE_CONSTRAINTS.MAX_TITLE_LENGTH) {
    return `Judul artikel wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_TITLE_LENGTH} karakter).`;
  }
  if (!category || category.length > ARTICLE_CONSTRAINTS.MAX_CATEGORY_LENGTH) {
    return `Kategori artikel wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_CATEGORY_LENGTH} karakter).`;
  }
  if (!excerpt || excerpt.length > ARTICLE_CONSTRAINTS.MAX_EXCERPT_LENGTH) {
    return `Ringkasan artikel wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_EXCERPT_LENGTH} karakter).`;
  }
  if (!content || content.length > ARTICLE_CONSTRAINTS.MAX_CONTENT_LENGTH) {
    return `Isi artikel wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_CONTENT_LENGTH} karakter).`;
  }
  if (coverUrl.length > ARTICLE_CONSTRAINTS.MAX_COVER_URL_LENGTH) {
    return `URL Cover maksimal ${ARTICLE_CONSTRAINTS.MAX_COVER_URL_LENGTH} karakter.`;
  }
  if (
    coverUrl &&
    !coverUrl.startsWith('/') &&
    !coverUrl.startsWith('https://') &&
    !coverUrl.startsWith('http://')
  ) {
    return 'Cover harus berupa gambar unggahan atau URL http(s) yang valid.';
  }
  if (!authorName || authorName.length > ARTICLE_CONSTRAINTS.MAX_AUTHOR_NAME_LENGTH) {
    return `Nama penulis wajib diisi (maksimal ${ARTICLE_CONSTRAINTS.MAX_AUTHOR_NAME_LENGTH} karakter).`;
  }
  if (input.tags.length > ARTICLE_CONSTRAINTS.MAX_TAGS) {
    return `Maksimal ${ARTICLE_CONSTRAINTS.MAX_TAGS} tag.`;
  }

  return null;
}

export async function createArticleInFirestore(
  input: ArticleInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateArticleInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const slug = input.slug.trim();
  const path = `${ARTICLES_COLLECTION}/${slug}`;
  const cleanContent = input.content.trim();
  const readingTimeMinutes = estimateReadingTimeMinutes(cleanContent);

  const payload: Omit<FirestoreArticleDoc, 'coverUrl'> & {
    coverUrl?: string;
    createdAt: ReturnType<typeof serverTimestamp>;
    updatedAt: ReturnType<typeof serverTimestamp>;
  } = {
    slug,
    title: input.title.trim(),
    category: input.category.trim(),
    excerpt: input.excerpt.trim(),
    content: cleanContent,
    tags: input.tags
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, ARTICLE_CONSTRAINTS.MAX_TAGS),
    readingTimeMinutes,
    featured: Boolean(input.featured),
    status: input.status,
    authorName: input.authorName.trim(),
    authorId: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.coverUrl?.trim()) {
    payload.coverUrl = input.coverUrl.trim();
  }

  try {
    await setDoc(doc(db, ARTICLES_COLLECTION, slug), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateArticleInFirestore(
  slug: string,
  input: ArticleInput,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Silakan login sebagai admin terlebih dahulu.');
  }
  await ensureVerifiedAuthToken();

  const validationError = validateArticleInput({ ...input, slug });
  if (validationError) {
    throw new Error(validationError);
  }

  const path = `${ARTICLES_COLLECTION}/${slug}`;
  const cleanContent = input.content.trim();
  const readingTimeMinutes = estimateReadingTimeMinutes(cleanContent);

  const updatePayload: Record<string, unknown> = {
    title: input.title.trim(),
    category: input.category.trim(),
    excerpt: input.excerpt.trim(),
    content: cleanContent,
    coverUrl: input.coverUrl?.trim() ?? '',
    tags: input.tags
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, ARTICLE_CONSTRAINTS.MAX_TAGS),
    readingTimeMinutes,
    featured: Boolean(input.featured),
    status: input.status,
    authorName: input.authorName.trim(),
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(doc(db, ARTICLES_COLLECTION, slug), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteArticleInFirestore(slug: string): Promise<void> {
  await ensureVerifiedAuthToken();
  const path = `${ARTICLES_COLLECTION}/${slug}`;
  try {
    await deleteDoc(doc(db, ARTICLES_COLLECTION, slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
