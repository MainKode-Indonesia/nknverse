import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { collection, doc, getDocFromServer, getDocs, getFirestore, limit, query, where } from "firebase/firestore";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// src/data/projects.ts
var PROJECT_CONSTRAINTS = {
	MAX_SLUG_LENGTH: 100,
	SLUG_PATTERN: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
	MAX_TITLE_LENGTH: 120,
	MAX_CATEGORY_LENGTH: 80,
	MAX_DESCRIPTION_LENGTH: 2e3,
	MAX_COVER_URL_LENGTH: 1e3,
	MAX_SCREENSHOTS: 8,
	MAX_HIGHLIGHTS: 10,
	MAX_TECHNOLOGIES: 15,
	MAX_URL_LENGTH: 500
};
var PROJECT_STATUS_META = {
	archived: {
		label: "Archived",
		badgeClass: "border-slate-400/30 bg-slate-500/15 text-slate-300",
		dotClass: "bg-slate-400",
		summary: "Karya ini berstatus arsip historis dan didokumentasikan sebagai portofolio pengembangan di NKNVERSE tanpa layanan aktif publik."
	},
	completed: {
		label: "Completed",
		badgeClass: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
		dotClass: "bg-emerald-400",
		summary: "Karya ini telah selesai dikembangkan dan dipublikasikan sebagai bagian dari ekosistem NKNVERSE."
	},
	concept: {
		label: "Concept",
		badgeClass: "border-[#635BFF]/40 bg-[#635BFF]/15 text-[#B4AEFF]",
		dotClass: "bg-[#A59EFF]",
		summary: "Karya ini masih berada pada tahap eksplorasi konsep, arsitektur, dan perancangan visual."
	},
	development: {
		label: "In Development",
		badgeClass: "border-[#35C8FF]/40 bg-[#35C8FF]/15 text-[#35C8FF]",
		dotClass: "bg-[#35C8FF]",
		summary: "Karya ini sedang berada dalam fase pengembangan aktif dan iterasi berkelanjutan."
	}
};
function isProjectLiveLinkAllowed(project) {
	return Boolean(project.demoUrl?.trim()) && project.status !== "archived" && project.status !== "concept";
}
// firebase-applet-config.json
var firebase_applet_config_exports = /* @__PURE__ */ __exportAll({
	apiKey: () => apiKey$1,
	appId: () => appId$1,
	authDomain: () => authDomain$1,
	default: () => firebase_applet_config_default,
	firestoreDatabaseId: () => firestoreDatabaseId$1,
	measurementId: () => "",
	messagingSenderId: () => messagingSenderId$1,
	oAuthClientId: () => oAuthClientId,
	projectId: () => projectId$1,
	recaptchaSiteKey: () => "",
	storageBucket: () => storageBucket$1
});
var projectId$1 = "gen-lang-client-0841028753";
var appId$1 = "1:1000592241934:web:e137d3bf5cc455188c535f";
var apiKey$1 = "AIzaSyDxwWM_t-uCcMPOEZzHjs9duLlqhjr-KvM";
var authDomain$1 = "gen-lang-client-0841028753.firebaseapp.com";
var firestoreDatabaseId$1 = "ai-studio-mainkode-7fc7bc9d-d6ac-442f-8338-97a3e343ce8b";
var storageBucket$1 = "gen-lang-client-0841028753.firebasestorage.app";
var messagingSenderId$1 = "1000592241934";
var oAuthClientId = "1000592241934-ohr09qk86dkrpd69r9rn720fr07n5d0q.apps.googleusercontent.com";
var firebase_applet_config_default = {
	projectId: projectId$1,
	appId: appId$1,
	apiKey: apiKey$1,
	authDomain: authDomain$1,
	firestoreDatabaseId: firestoreDatabaseId$1,
	storageBucket: storageBucket$1,
	messagingSenderId: messagingSenderId$1,
	measurementId: "",
	oAuthClientId,
	recaptchaSiteKey: ""
};
// src/lib/firebase-config.ts
var loadedModule = (/* @__PURE__ */ Object.assign({ "/firebase-applet-config.json": firebase_applet_config_exports }))["/firebase-applet-config.json"];
var fileConfig = loadedModule && "default" in loadedModule && loadedModule.default ? loadedModule.default : loadedModule ?? {};
function readBrowserMetaConfig() {
	if (typeof document === "undefined") return {};
	try {
		const raw = document.querySelector("meta[name=\"nkn-firebase-config\"]")?.getAttribute("content");
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		if (parsed && typeof parsed === "object") return parsed;
	} catch {}
	return {};
}
function readEnv(key) {
	const fromImportMeta = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://nknverse.nafeka.my.id",
		"SSR": true
	}, { _: "/usr/bin/npm" })[key];
	if (typeof fromImportMeta === "string" && fromImportMeta.trim()) return fromImportMeta.trim();
	if (typeof process !== "undefined" && process.env?.[key]) return String(process.env[key]).trim();
	return "";
}
var runtimeMetaConfig = readBrowserMetaConfig();
var apiKey = runtimeMetaConfig.apiKey || fileConfig.apiKey || readEnv("PUBLIC_FIREBASE_API_KEY");
var authDomain = runtimeMetaConfig.authDomain || fileConfig.authDomain || readEnv("PUBLIC_FIREBASE_AUTH_DOMAIN");
var projectId = runtimeMetaConfig.projectId || fileConfig.projectId || readEnv("PUBLIC_FIREBASE_PROJECT_ID");
var storageBucket = runtimeMetaConfig.storageBucket || fileConfig.storageBucket || readEnv("PUBLIC_FIREBASE_STORAGE_BUCKET");
var messagingSenderId = runtimeMetaConfig.messagingSenderId || fileConfig.messagingSenderId || readEnv("PUBLIC_FIREBASE_MESSAGING_SENDER_ID");
var appId = runtimeMetaConfig.appId || fileConfig.appId || readEnv("PUBLIC_FIREBASE_APP_ID");
var firestoreDatabaseId = runtimeMetaConfig.firestoreDatabaseId || fileConfig.firestoreDatabaseId || readEnv("PUBLIC_FIREBASE_DATABASE_ID") || "(default)";
var isFirebaseConfigured = Boolean(apiKey && projectId && appId);
var firebaseConfig = {
	apiKey: apiKey || "unconfigured",
	authDomain: authDomain || "unconfigured.firebaseapp.com",
	projectId: projectId || "unconfigured",
	storageBucket: storageBucket || "",
	messagingSenderId: messagingSenderId || "",
	appId: appId || "1:000000000000:web:unconfigured",
	firestoreDatabaseId
};
// src/lib/firebase.ts
var app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
var db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
getAuth(app);
var connectionTested = false;
async function testConnection() {
	if (connectionTested || !isFirebaseConfigured) return;
	connectionTested = true;
	try {
		await getDocFromServer(doc(db, "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
testConnection();
// src/lib/projects.ts
var PROJECTS_COLLECTION = "projects";
var DISCONTINUED_DEMO_HOSTS = ["lokaraya.nafeka.my.id", "nexalearn.nafeka.my.id"];
function normalizeProjectStatus(raw) {
	if (raw === "archived" || raw === "completed" || raw === "concept" || raw === "development") return raw;
	return "development";
}
function isDiscontinuedDemoUrl(url) {
	if (!url) return false;
	const lower = url.toLowerCase();
	return DISCONTINUED_DEMO_HOSTS.some((host) => lower.includes(host));
}
function mapDocToProject(data) {
	const slug = String(data.slug ?? "");
	const rawDemoUrl = typeof data.demoUrl === "string" && data.demoUrl ? data.demoUrl : void 0;
	const discontinued = isDiscontinuedDemoUrl(rawDemoUrl);
	let devStatus = normalizeProjectStatus(data.developmentStatus);
	if (discontinued && devStatus === "completed") devStatus = "archived";
	const screenshots = Array.isArray(data.screenshots) ? data.screenshots.filter((s) => typeof s === "string" && Boolean(s.trim())) : [];
	const highlights = Array.isArray(data.highlights) ? data.highlights.filter((h) => typeof h === "string" && Boolean(h.trim())) : [];
	return {
		slug,
		title: String(data.title ?? ""),
		category: String(data.category ?? "Digital Creation"),
		description: String(data.description ?? ""),
		coverUrl: String(data.coverUrl ?? ""),
		screenshots: screenshots.length > 0 ? screenshots : void 0,
		highlights: highlights.length > 0 ? highlights : void 0,
		technologies: Array.isArray(data.technologies) ? data.technologies.filter((t) => typeof t === "string") : [],
		featured: Boolean(data.featured),
		status: devStatus,
		cmsStatus: data.status === "draft" ? "draft" : "published",
		demoUrl: discontinued || devStatus === "archived" || devStatus === "concept" ? void 0 : rawDemoUrl,
		githubUrl: typeof data.githubUrl === "string" && data.githubUrl ? data.githubUrl : void 0,
		authorId: typeof data.authorId === "string" ? data.authorId : void 0,
		updatedAt: data.updatedAt && typeof data.updatedAt.toDate === "function" ? data.updatedAt.toDate().toISOString() : void 0
	};
}
function sortProjectsAlphabetically(list) {
	return [...list].sort((a, b) => {
		if (a.featured !== b.featured) return a.featured ? -1 : 1;
		return a.title.localeCompare(b.title);
	});
}
async function getPublishedProjects() {
	if (!isFirebaseConfigured) return [];
	try {
		const q = query(collection(db, PROJECTS_COLLECTION), where("status", "==", "published"));
		return sortProjectsAlphabetically((await getDocs(q)).docs.map((docSnap) => mapDocToProject(docSnap.data())).filter((item) => Boolean(item.slug)));
	} catch (error) {
		console.warn("[Firebase] Failed to load published projects:", error);
		return [];
	}
}
async function getPublishedProjectBySlug(slug) {
	if (!isFirebaseConfigured || !PROJECT_CONSTRAINTS.SLUG_PATTERN.test(slug)) return null;
	try {
		const q = query(collection(db, PROJECTS_COLLECTION), where("slug", "==", slug), where("status", "==", "published"), limit(1));
		const snap = await getDocs(q);
		if (!snap.empty) return mapDocToProject(snap.docs[0].data());
		return null;
	} catch (error) {
		console.warn(`[Firebase] Failed to lookup project "${slug}":`, error);
		return null;
	}
}
export { PROJECT_CONSTRAINTS as a, isFirebaseConfigured as i, getPublishedProjects as n, PROJECT_STATUS_META as o, db as r, isProjectLiveLinkAllowed as s, getPublishedProjectBySlug as t };
