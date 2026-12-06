import { collection, getDocs, query, where } from "firebase/firestore";
import { i as isFirebaseConfigured, r as db } from "./projects_DzIAKbtL.mjs";
// src/lib/games.ts
var GAMES_COLLECTION = "games";
function toIsoDate(value) {
	if (value && typeof value.toDate === "function") return value.toDate().toISOString();
}
function mapDocToGame(data) {
	const genres = Array.isArray(data.genres) ? data.genres.filter((g) => typeof g === "string" && Boolean(g.trim())) : typeof data.category === "string" && data.category.trim() ? data.category.split(",").map((s) => s.trim()).filter(Boolean) : ["Interactive"];
	return {
		slug: String(data.slug ?? ""),
		title: String(data.title ?? ""),
		category: genres[0] || "Interactive",
		genres,
		description: typeof data.description === "string" && data.description.trim() ? data.description.trim() : void 0,
		developer: typeof data.developer === "string" ? data.developer.trim() : void 0,
		publisher: typeof data.publisher === "string" ? data.publisher.trim() : void 0,
		releaseDate: typeof data.releaseDate === "string" ? data.releaseDate.trim() : void 0,
		minOs: typeof data.minOs === "string" ? data.minOs.trim() : void 0,
		minCpu: typeof data.minCpu === "string" ? data.minCpu.trim() : void 0,
		minRam: typeof data.minRam === "string" ? data.minRam.trim() : void 0,
		minGpu: typeof data.minGpu === "string" ? data.minGpu.trim() : void 0,
		minStorage: typeof data.minStorage === "string" ? data.minStorage.trim() : void 0,
		recOs: typeof data.recOs === "string" ? data.recOs.trim() : void 0,
		recCpu: typeof data.recCpu === "string" ? data.recCpu.trim() : void 0,
		recRam: typeof data.recRam === "string" ? data.recRam.trim() : void 0,
		recGpu: typeof data.recGpu === "string" ? data.recGpu.trim() : void 0,
		recStorage: typeof data.recStorage === "string" ? data.recStorage.trim() : void 0,
		featured: Boolean(data.featured),
		posterUrl: String(data.posterUrl ?? ""),
		bannerUrl: String(data.bannerUrl ?? ""),
		steamUrl: String(data.steamUrl ?? ""),
		downloadUrl: String(data.downloadUrl ?? ""),
		playUrl: typeof data.playUrl === "string" && data.playUrl.trim() ? data.playUrl.trim() : void 0,
		status: data.status === "draft" ? "draft" : "published",
		authorId: typeof data.authorId === "string" ? data.authorId : void 0,
		createdAt: toIsoDate(data.createdAt),
		updatedAt: toIsoDate(data.updatedAt)
	};
}
function sortGames(games) {
	return [...games].sort((a, b) => {
		if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
		const timeA = Date.parse(a.updatedAt ?? a.createdAt ?? "") || 0;
		const timeB = Date.parse(b.updatedAt ?? b.createdAt ?? "") || 0;
		if (timeB !== timeA) return timeB - timeA;
		return a.title.localeCompare(b.title);
	});
}
async function getPublishedGames() {
	if (!isFirebaseConfigured) return [];
	try {
		const q = query(collection(db, GAMES_COLLECTION), where("status", "==", "published"));
		return sortGames((await getDocs(q)).docs.map((docSnap) => mapDocToGame(docSnap.data())));
	} catch (error) {
		console.warn("[Firebase] Failed to load published games:", error);
		return [];
	}
}
export { getPublishedGames as t };
