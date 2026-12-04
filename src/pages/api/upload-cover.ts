import type { APIRoute } from 'astro';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import {
  COVERS_UPLOAD_DIR,
  detectImageFormat,
  MAX_COVER_UPLOAD_BYTES,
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
        { error: 'Autentikasi diperlukan untuk mengunggah cover.' },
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

    const contentLength = Number(request.headers.get('content-length') ?? '0');
    if (contentLength > MAX_COVER_UPLOAD_BYTES + 256 * 1024) {
      return Response.json(
        { error: 'Ukuran file melebihi batas maksimal 5 MB.' },
        { status: 413 },
      );
    }

    let bytes: Uint8Array | null = null;
    let rawSlug = 'cover';
    const contentType = (request.headers.get('content-type') ?? '').toLowerCase();

    if (contentType.includes('application/json')) {
      let jsonBody: { dataBase64?: unknown; slug?: unknown };
      try {
        jsonBody = (await request.json()) as { dataBase64?: unknown; slug?: unknown };
      } catch {
        return Response.json(
          { error: 'Format JSON unggahan tidak valid.' },
          { status: 400 },
        );
      }
      if (typeof jsonBody.dataBase64 !== 'string' || !jsonBody.dataBase64) {
        return Response.json(
          { error: 'Data gambar tidak ditemukan.' },
          { status: 400 },
        );
      }
      if (typeof jsonBody.slug === 'string') {
        rawSlug = jsonBody.slug;
      }
      const cleanBase64 = jsonBody.dataBase64.replace(/^data:[^;]+;base64,/, '');
      bytes = new Uint8Array(Buffer.from(cleanBase64, 'base64'));
    } else {
      let formData: FormData;
      try {
        formData = await request.formData();
      } catch {
        return Response.json(
          { error: 'Format payload unggahan tidak valid.' },
          { status: 400 },
        );
      }

      const file = formData.get('file');
      if (!(file instanceof File) || file.size === 0) {
        return Response.json(
          { error: 'Pilih file gambar yang valid terlebih dahulu.' },
          { status: 400 },
        );
      }

      if (file.size > MAX_COVER_UPLOAD_BYTES) {
        return Response.json(
          { error: 'Ukuran gambar maksimal 5 MB.' },
          { status: 413 },
        );
      }

      bytes = new Uint8Array(await file.arrayBuffer());
      const slugField = formData.get('slug');
      if (typeof slugField === 'string') {
        rawSlug = slugField;
      }
    }

    if (!bytes || bytes.byteLength === 0 || bytes.byteLength > MAX_COVER_UPLOAD_BYTES) {
      return Response.json(
        { error: 'Ukuran gambar tidak valid atau melebihi 5 MB.' },
        { status: 413 },
      );
    }

    const format = detectImageFormat(bytes);
    if (!format) {
      return Response.json(
        { error: 'Format gambar harus PNG, JPG/JPEG, atau WebP.' },
        { status: 400 },
      );
    }

    const safePrefix =
      rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'cover';

    const filename = `${safePrefix}-${Date.now()}-${randomUUID().slice(0, 8)}.${format.ext}`;
    const targetPath = resolveSafeCoverPath(filename);
    if (!targetPath) {
      return Response.json(
        { error: 'Nama file tidak valid.' },
        { status: 400 },
      );
    }

    await mkdir(COVERS_UPLOAD_DIR, { recursive: true });
    await writeFile(targetPath, bytes);

    return Response.json({
      url: `/api/covers/${filename}`,
      size: bytes.byteLength,
      mime: format.mime,
    });
  } catch (error) {
    console.error('[upload-cover] Unexpected error:', error);
    return Response.json(
      { error: 'Terjadi kesalahan server saat menyimpan gambar cover.' },
      { status: 500 },
    );
  }
};
