import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { n as getPublishedArticles } from "./articles_xzyjwBoX.mjs";
import { t as getPublishedGames } from "./games_Dix73RRJ.mjs";
import { n as getPublishedProjects } from "./projects_DzIAKbtL.mjs";
// src/pages/api/search.json.ts
var search_json_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async () => {
	const [projects, articles, games] = await Promise.all([
		getPublishedProjects(),
		getPublishedArticles(),
		getPublishedGames()
	]);
	const items = [
		...projects.map((p) => ({
			type: "project",
			title: p.title,
			subtitle: `${p.category} · ${p.description}`,
			href: `/project/${p.slug}`,
			badge: "Project"
		})),
		...articles.map((a) => ({
			type: "journal",
			title: a.title,
			subtitle: `${a.category} · ${a.excerpt}`,
			href: `/journal/${a.slug}`,
			badge: "Journal"
		})),
		...games.map((g) => ({
			type: "game",
			title: g.title,
			subtitle: g.description || g.category || "Koleksi GameVault NKNVERSE",
			href: `/gamevault#${g.slug}`,
			badge: "GameVault"
		}))
	];
	return new Response(JSON.stringify({ items }), {
		status: 200,
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "no-store"
		}
	});
};
// \0virtual:astro:page:src/pages/api/search.json@_@ts
var page = () => search_json_exports;
export { page };
