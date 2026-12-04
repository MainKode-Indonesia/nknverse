import type { APIRoute } from 'astro';
import { readdir, unlink } from 'node:fs/promises';
import {
  COVERS_UPLOAD_DIR,
  resolveSafeCoverPath,
  verifyFirebaseAdminToken,
} from '../../lib/cover-storage';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const authHeader = request.headers.get('authorization') ?? '';
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    const idToken = match?.[1]?.trim();

    if (!idToken) {
      return Response.json(
        { error: 'Autentikasi diperlukan.' },
        { status: 401 },
      );
    }

    const admin = await verifyFirebaseAdminToken(idToken);
    if (!admin) {
      return Response.json(
        { error: 'Akses ditolak. Pastikan akun admin terverifikasi.' },
        { status: 403 },
      );
    }

    let deletedCount = 0;
    try {
      const entries = await readdir(COVERS_UPLOAD_DIR);
      for (const name of entries) {
        const target = resolveSafeCoverPath(name);
        if (!target) continue;
        await unlink(target);
        deletedCount += 1;
      }
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code !== 'ENOENT') {
        throw err;
      }
    }

    return Response.json({ deletedCount });
  } catch (error) {
    console.error('[purge-covers] Unexpected error:', error);
    return Response.json(
      { error: 'Gagal membersihkan berkas cover di server.' },
      { status: 500 },
    );
  }
};
