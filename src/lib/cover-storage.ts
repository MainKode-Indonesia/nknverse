import path from 'node:path';
import { getServerFirebaseConfig } from './firebase-server-config';

export const COVERS_UPLOAD_DIR = path.resolve(
  process.cwd(),
  'data',
  'uploads',
  'covers',
);

export const MAX_COVER_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export const SAFE_COVER_FILENAME_RE = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/;

const BOOTSTRAP_ADMIN_EMAILS = new Set([
  'mainkode4@gmail.com',
  'codeversetechno@gmail.com',
]);

export interface VerifiedAdmin {
  uid: string;
  email: string;
}

export function detectImageFormat(
  bytes: Uint8Array,
): { ext: 'jpg' | 'png' | 'webp'; mime: string } | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }

  return null;
}

export function resolveSafeCoverPath(filename: string): string | null {
  if (!SAFE_COVER_FILENAME_RE.test(filename)) {
    return null;
  }
  const resolved = path.resolve(COVERS_UPLOAD_DIR, filename);
  if (!resolved.startsWith(COVERS_UPLOAD_DIR + path.sep)) {
    return null;
  }
  return resolved;
}

export function mimeForCoverFilename(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

export async function verifyFirebaseAdminToken(
  idToken: string,
): Promise<VerifiedAdmin | null> {
  const firebaseConfig = getServerFirebaseConfig();
  if (!firebaseConfig || !idToken || idToken.length > 8192) {
    return null;
  }

  const lookupRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    },
  );

  if (!lookupRes.ok) {
    return null;
  }

  const lookupData = (await lookupRes.json()) as {
    users?: Array<{
      localId?: string;
      email?: string;
      emailVerified?: boolean;
      disabled?: boolean;
    }>;
  };

  const user = lookupData.users?.[0];
  if (!user || user.disabled || !user.emailVerified || !user.localId || !user.email) {
    return null;
  }

  const normalizedEmail = user.email.toLowerCase();
  if (BOOTSTRAP_ADMIN_EMAILS.has(normalizedEmail)) {
    return { uid: user.localId, email: user.email };
  }

  // Fallback: check /admins/{uid} using the caller's own verified ID token
  const adminDocRes = await fetch(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(user.localId)}`,
    {
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    },
  );

  if (adminDocRes.ok) {
    return { uid: user.localId, email: user.email };
  }

  return null;
}
