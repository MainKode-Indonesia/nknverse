import type { APIRoute } from 'astro';
import { getPublishedArticles } from '../../lib/articles';
import { getPublishedGames } from '../../lib/games';
import { getPublishedProjects } from '../../lib/projects';

export const prerender = false;

export const GET: APIRoute = async () => {
  const [projects, articles, games] = await Promise.all([
    getPublishedProjects(),
    getPublishedArticles(),
    getPublishedGames(),
  ]);

  const items = [
    ...projects.map((p) => ({
      type: 'project' as const,
      title: p.title,
      subtitle: `${p.category} · ${p.description}`,
      href: `/project/${p.slug}`,
      badge: 'Project',
    })),
    ...articles.map((a) => ({
      type: 'journal' as const,
      title: a.title,
      subtitle: `${a.category} · ${a.excerpt}`,
      href: `/journal/${a.slug}`,
      badge: 'Journal',
    })),
    ...games.map((g) => ({
      type: 'game' as const,
      title: g.title,
      subtitle: g.description || g.category || 'Koleksi GameVault NKNVERSE',
      href: `/gamevault#${g.slug}`,
      badge: 'GameVault',
    })),
  ];

  return new Response(JSON.stringify({ items }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
};
