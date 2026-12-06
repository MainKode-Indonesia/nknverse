import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { o as verifyFirebaseAdminToken } from "./cover-storage_SIYCD0BX.mjs";
// src/pages/api/steam-app.ts
var steam_app_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
function decodeHtmlEntities(text) {
	return text.replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, "\"").replace(/&#39;/gi, "'").replace(/&nbsp;/gi, " ").replace(/&reg;/gi, "®").replace(/&trade;/gi, "™").replace(/&copy;/gi, "©");
}
function stripHtmlToText(html) {
	if (!html) return "";
	return decodeHtmlEntities(html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n\n").replace(/<\/li>/gi, "\n").replace(/<li[^>]*>/gi, "• ").replace(/<h[1-6][^>]*>/gi, "\n").replace(/<\/h[1-6]>/gi, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function parseSteamRequirementsHtml(html) {
	if (!html) return {};
	const result = {};
	const lines = html.replace(/<\/li>/gi, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").split("\n").map((line) => decodeHtmlEntities(line).replace(/\s+/g, " ").trim()).filter(Boolean);
	for (const line of lines) {
		const colonIdx = line.indexOf(":");
		if (colonIdx === -1) continue;
		const key = line.slice(0, colonIdx).toLowerCase().trim();
		const val = line.slice(colonIdx + 1).trim();
		if (!val) continue;
		if ((key === "os" || key.includes("operating system")) && !result.os) result.os = val;
		else if ((key === "processor" || key === "cpu" || key.includes("processor")) && !result.cpu) result.cpu = val;
		else if ((key === "memory" || key === "ram" || key.includes("memory")) && !result.ram) result.ram = val;
		else if ((key === "graphics" || key === "gpu" || key === "video card" || key.includes("graphics")) && !result.gpu) result.gpu = val;
		else if ((key === "storage" || key === "hard drive" || key.includes("storage") || key.includes("disk space")) && !result.storage) result.storage = val;
	}
	return result;
}
function extractSteamAppId(input) {
	const trimmed = input.trim();
	if (/^\d+$/.test(trimmed)) return trimmed;
	const urlMatch = trimmed.match(/store\.steampowered\.com\/app\/(\d+)/i);
	if (urlMatch?.[1]) return urlMatch[1];
	const steamDbMatch = trimmed.match(/steamdb\.info\/app\/(\d+)/i);
	if (steamDbMatch?.[1]) return steamDbMatch[1];
	return null;
}
async function checkImageExists(url) {
	try {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 3500);
		const res = await fetch(url, {
			method: "HEAD",
			signal: controller.signal
		});
		clearTimeout(timer);
		return res.ok;
	} catch {
		return false;
	}
}
var GET = async ({ request, url }) => {
	try {
		const idToken = (request.headers.get("authorization") ?? "").match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
		if (!idToken) return Response.json({ error: "Autentikasi admin diperlukan untuk menggunakan Steam API." }, { status: 401 });
		if (!await verifyFirebaseAdminToken(idToken)) return Response.json({ error: "Akses ditolak. Pastikan akun admin terverifikasi." }, { status: 403 });
		const searchQuery = url.searchParams.get("search")?.trim();
		if (searchQuery) {
			const searchUrl = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(searchQuery)}&l=english&cc=us`;
			const res = await fetch(searchUrl, { headers: { "User-Agent": "NKNVERSE-GameVault/1.0" } });
			if (!res.ok) return Response.json({ error: "Gagal mencari game di Steam Store." }, { status: 502 });
			const items = ((await res.json()).items ?? []).slice(0, 8).map((item) => ({
				appId: String(item.id),
				name: item.name,
				tinyImage: item.tiny_image ?? "",
				steamUrl: `https://store.steampowered.com/app/${item.id}/`
			}));
			return Response.json({ items });
		}
		const appId = extractSteamAppId(url.searchParams.get("appId") ?? url.searchParams.get("url") ?? "");
		if (!appId) return Response.json({ error: "Masukkan Steam App ID (contoh: 1245620) atau URL Steam Store yang valid." }, { status: 400 });
		const steamApiUrl = `https://store.steampowered.com/api/appdetails?appids=${appId}&cc=us&l=english`;
		const steamRes = await fetch(steamApiUrl, { headers: { "User-Agent": "NKNVERSE-GameVault/1.0" } });
		if (!steamRes.ok) return Response.json({ error: `Steam API merespons dengan status ${steamRes.status}.` }, { status: 502 });
		const entry = (await steamRes.json())[appId];
		if (!entry?.success || !entry.data) return Response.json({ error: `Game dengan App ID ${appId} tidak ditemukan di Steam Store (atau terkunci regional).` }, { status: 404 });
		const d = entry.data;
		const title = d.name?.trim() || `Steam App ${appId}`;
		const genres = (d.genres ?? []).map((g) => g.description?.trim()).filter((g) => Boolean(g));
		const aboutText = stripHtmlToText(d.about_the_game || d.detailed_description || "");
		const shortText = stripHtmlToText(d.short_description || "");
		let description = aboutText || shortText;
		if (description.length > 1950) description = `${description.slice(0, 1940).trim()}...`;
		if (shortText && description.length < shortText.length) description = shortText;
		const poster2x = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900_2x.jpg`;
		const poster1x = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`;
		const heroImg = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/library_hero.jpg`;
		const capsule16x9 = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${appId}/capsule_616x353.jpg`;
		const [hasPoster2x, hasPoster1x, hasHero, hasCapsule] = await Promise.all([
			checkImageExists(poster2x),
			checkImageExists(poster1x),
			checkImageExists(heroImg),
			checkImageExists(capsule16x9)
		]);
		const posterUrl = hasPoster2x ? poster2x : hasPoster1x ? poster1x : d.header_image || d.capsule_image || "";
		const bannerUrl = d.screenshots?.[0]?.path_full || (hasCapsule ? capsule16x9 : "") || (hasHero ? heroImg : "") || d.header_image || "";
		const minSpecs = parseSteamRequirementsHtml(d.pc_requirements?.minimum);
		const recSpecs = parseSteamRequirementsHtml(d.pc_requirements?.recommended);
		return Response.json({
			appId,
			title,
			genres: genres.length > 0 ? genres : ["Action"],
			description,
			developer: (d.developers ?? []).join(", "),
			publisher: (d.publishers ?? []).join(", "),
			releaseDate: d.release_date?.date ?? "",
			posterUrl,
			bannerUrl,
			steamUrl: `https://store.steampowered.com/app/${appId}/`,
			minOs: minSpecs.os ?? "",
			minCpu: minSpecs.cpu ?? "",
			minRam: minSpecs.ram ?? "",
			minGpu: minSpecs.gpu ?? "",
			minStorage: minSpecs.storage ?? "",
			recOs: recSpecs.os ?? "",
			recCpu: recSpecs.cpu ?? "",
			recRam: recSpecs.ram ?? "",
			recGpu: recSpecs.gpu ?? "",
			recStorage: recSpecs.storage ?? ""
		});
	} catch (error) {
		console.error("[steam-app] Error fetching Steam metadata:", error);
		return Response.json({ error: "Terjadi kesalahan saat menghubungi Steam Store API." }, { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/steam-app@_@ts
var page = () => steam_app_exports;
export { page };
