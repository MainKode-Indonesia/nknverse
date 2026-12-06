import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { n as estimateReadingTimeMinutes, t as ARTICLE_CONSTRAINTS } from "./articles_Mp6UnO2u.mjs";
import { i as isFirebaseConfigured, r as db } from "./projects_DzIAKbtL.mjs";
// src/lib/articles.ts
var ARTICLES_COLLECTION = "articles";
function toIsoDate(value) {
	if (value && typeof value.toDate === "function") return value.toDate().toISOString();
}
function mapDocToArticle(data) {
	const content = String(data.content ?? "");
	const rawMinutes = Number(data.readingTimeMinutes);
	const readingTimeMinutes = Number.isFinite(rawMinutes) && rawMinutes >= 1 ? Math.min(ARTICLE_CONSTRAINTS.MAX_READING_MINUTES, Math.round(rawMinutes)) : estimateReadingTimeMinutes(content);
	return {
		slug: String(data.slug ?? ""),
		title: String(data.title ?? ""),
		category: String(data.category ?? "Creative Tech"),
		excerpt: String(data.excerpt ?? ""),
		content,
		coverUrl: typeof data.coverUrl === "string" && data.coverUrl ? data.coverUrl : void 0,
		tags: Array.isArray(data.tags) ? data.tags.filter((t) => typeof t === "string") : [],
		readingTimeMinutes,
		featured: Boolean(data.featured),
		status: data.status === "draft" ? "draft" : "published",
		authorName: String(data.authorName ?? "NKNVERSE"),
		authorId: typeof data.authorId === "string" ? data.authorId : void 0,
		createdAt: toIsoDate(data.createdAt),
		updatedAt: toIsoDate(data.updatedAt)
	};
}
function sortArticlesDesc(articles) {
	return [...articles].sort((a, b) => {
		const timeA = Date.parse(a.updatedAt ?? a.createdAt ?? "") || 0;
		const timeB = Date.parse(b.updatedAt ?? b.createdAt ?? "") || 0;
		if (timeB !== timeA) return timeB - timeA;
		return a.title.localeCompare(b.title);
	});
}
async function getPublishedArticles() {
	if (!isFirebaseConfigured) return [];
	try {
		const q = query(collection(db, ARTICLES_COLLECTION), where("status", "==", "published"));
		return sortArticlesDesc((await getDocs(q)).docs.map((docSnap) => mapDocToArticle(docSnap.data())));
	} catch (error) {
		console.warn("[Firebase] Failed to load published articles:", error);
		return [];
	}
}
async function getPublishedArticleBySlug(slug) {
	if (!isFirebaseConfigured || !ARTICLE_CONSTRAINTS.SLUG_PATTERN.test(slug)) return null;
	try {
		const q = query(collection(db, ARTICLES_COLLECTION), where("slug", "==", slug), where("status", "==", "published"), limit(1));
		const snap = await getDocs(q);
		if (!snap.empty) return mapDocToArticle(snap.docs[0].data());
		return null;
	} catch (error) {
		console.warn(`[Firebase] Failed to lookup article "${slug}":`, error);
		return null;
	}
}
export { getPublishedArticles as n, getPublishedArticleBySlug as t };
