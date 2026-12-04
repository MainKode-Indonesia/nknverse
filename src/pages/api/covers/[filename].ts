import type { APIRoute } from 'astro';
import { readFile, stat } from 'node:fs/promises';
import {
  mimeForCoverFilename,
  resolveSafeCoverPath,
} from '../../../lib/cover-storage';

export const prerender = false;

export const HEAD: APIRoute = async ({ params }) => {
  const filename = params.filename ?? '';
  const targetPath = resolveSafeCoverPath(filename);

  if (!targetPath) {
    return new Response(null, { status: 404 });
  }

  try {
    const info = await stat(targetPath);
    if (!info.isFile()) {
      return new Response(null, { status: 404 });
    }
    return new Response(null, {
      status: 200,
      headers: {
        'Content-Type': mimeForCoverFilename(filename),
        'Content-Length': String(info.size),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
};

export const GET: APIRoute = async ({ params }) => {
  const filename = params.filename ?? '';
  const targetPath = resolveSafeCoverPath(filename);

  if (!targetPath) {
    return new Response('Not Found', { status: 404 });
  }

  try {
    const buffer = await readFile(targetPath);
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': mimeForCoverFilename(filename),
        'Content-Length': String(buffer.byteLength),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('Not Found', { status: 404 });
  }
};
