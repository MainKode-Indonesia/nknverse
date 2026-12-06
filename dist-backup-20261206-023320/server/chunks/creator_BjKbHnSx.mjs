import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, a as Fragment, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
import { t as $$BaseLayout } from "./BaseLayout_Cx-nRXSN.mjs";
import { t as $$ProjectCard } from "./ProjectCard_Dc_seE4-.mjs";
import { doc, getDoc } from "firebase/firestore";
import { i as isFirebaseConfigured, n as getPublishedProjects, r as db } from "./projects_DzIAKbtL.mjs";
// src/lib/creator.ts
var CREATOR_COLLECTION = "creatorProfile";
var CREATOR_DOC_ID = "main";
function toIsoDate(value) {
	if (value && typeof value.toDate === "function") return value.toDate().toISOString();
}
function mapDocToCreator(data) {
	return {
		displayName: String(data.displayName ?? ""),
		role: String(data.role ?? ""),
		headline: String(data.headline ?? ""),
		bio: String(data.bio ?? ""),
		journeySummary: String(data.journeySummary ?? ""),
		avatarUrl: typeof data.avatarUrl === "string" && data.avatarUrl ? data.avatarUrl : void 0,
		location: typeof data.location === "string" && data.location ? data.location : void 0,
		skills: Array.isArray(data.skills) ? data.skills.filter((s) => typeof s === "string") : [],
		interests: Array.isArray(data.interests) ? data.interests.filter((s) => typeof s === "string") : [],
		authorId: typeof data.authorId === "string" ? data.authorId : void 0,
		createdAt: toIsoDate(data.createdAt),
		updatedAt: toIsoDate(data.updatedAt)
	};
}
async function getCreatorProfile() {
	if (!isFirebaseConfigured) return null;
	try {
		const snap = await getDoc(doc(db, CREATOR_COLLECTION, CREATOR_DOC_ID));
		if (snap.exists()) return mapDocToCreator(snap.data());
		return null;
	} catch (error) {
		console.warn("[Firebase] Failed to load creator profile:", error);
		return null;
	}
}
// src/pages/creator.astro
var creator_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Creator,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://nknverse.nafeka.my.id");
var $$Creator = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Creator;
	const [profile, projects] = await Promise.all([getCreatorProfile(), getPublishedProjects()]);
	const selectedWorks = projects.slice(0, 3);
	const contactEmail = "mainkode4@gmail.com";
	const siteOrigin = Astro.site?.origin ?? Astro.url.origin;
	const creatorSchema = profile ? {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		name: `${profile.displayName} — Creator of NKNVERSE`,
		url: new URL("/creator", siteOrigin).href,
		mainEntity: {
			"@type": "Person",
			name: profile.displayName,
			jobTitle: profile.role,
			description: profile.bio,
			email: contactEmail,
			sameAs: ["https://github.com/MainKode-Indonesia", "https://nafeka.my.id/"]
		}
	} : void 0;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": profile ? `Creator | ${profile.displayName} — NKNVERSE` : "Creator | NKNVERSE",
		"description": profile ? profile.headline : "Halaman identitas kreator di ekosistem NKNVERSE — Nafeka Kreasi Nusantara.",
		"image": "/og-image.png",
		"imageAlt": profile ? `${profile.displayName} — Creator of NKNVERSE` : "Creator of NKNVERSE",
		"structuredData": creatorSchema
	}, { "default": ($$result) => renderTemplate`${profile ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<!-- Editorial Creator Hero -->${maybeRenderHead($$result)}<section class="relative isolate overflow-hidden border-b border-white/10 py-20 sm:py-28"><div aria-hidden="true" class="pointer-events-none absolute -top-24 left-1/3 -z-10 h-96 w-96 rounded-full bg-[#635BFF]/18 blur-3xl"></div><div class="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10"><div class="lg:col-span-7"><span class="nkn-hero-rise block font-mono text-xs tracking-[0.22em] text-[#35C8FF] uppercase" style="--nkn-delay: 0ms;">CREATOR PROFILE · ${profile.location || "Indonesia · Nafeka Ecosystem"}</span><h1 class="nkn-hero-rise mt-6 text-balance font-display text-4xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-6xl" style="--nkn-delay: 80ms;">${profile.displayName}</h1><p class="nkn-hero-rise mt-3 font-mono text-sm text-[#A59EFF]" style="--nkn-delay: 140ms;">${profile.role}</p><p class="nkn-hero-rise mt-6 max-w-2xl text-xl font-medium leading-8 text-[#E9F1FF]/95" style="--nkn-delay: 200ms;">${profile.headline}</p><p class="nkn-hero-rise mt-5 max-w-2xl text-base leading-8 text-[#9CA9BD]" style="--nkn-delay: 260ms;">${profile.bio}</p><div class="nkn-hero-rise mt-9 flex flex-wrap items-center gap-4" style="--nkn-delay: 320ms;"><a href="/contact" class="nkn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#635BFF] px-7 py-3 text-sm font-bold text-[#E9F1FF] transition hover:bg-[#756EFF] whitespace-nowrap"><span>Hubungi Creator</span><span aria-hidden="true">↗</span></a><a href="https://github.com/MainKode-Indonesia" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#121A2B] px-6 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF] whitespace-nowrap"><span>GitHub ↗</span></a><a href="https://nafeka.my.id/" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#121A2B] px-6 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF] whitespace-nowrap"><span>Nafeka ↗</span></a></div></div><div class="nkn-portal-bloom lg:col-span-5"><div class="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#121A2B] p-2 shadow-2xl shadow-black/60"><div class="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-[#0B1020]">${profile.avatarUrl ? renderTemplate`<img${addAttribute(profile.avatarUrl, "src")}${addAttribute(`Potret ${profile.displayName}`, "alt")} loading="eager" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none'" class="h-full w-full object-cover object-top">` : renderTemplate`<span class="font-mono text-2xl tracking-[0.25em] text-[#35C8FF]">NKNVERSE</span>`}<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/90 via-transparent to-transparent"></div><div class="absolute inset-x-5 bottom-5"><p class="font-mono text-[11px] uppercase tracking-widest text-[#35C8FF]">An Ecosystem by Nafeka</p><p class="mt-1 font-display text-lg font-bold text-[#E9F1FF]">${profile.displayName}</p></div></div></div></div></div></section><!-- Creative Journey, Skills & Interests --><section class="border-b border-white/10 bg-[#0E1526] py-20 sm:py-24"><div class="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10"><div data-anim="slide-left" class="space-y-8 lg:col-span-7"><div><span class="font-mono text-xs tracking-[0.22em] text-[#35C8FF] uppercase">Creative Journey &amp; Experience</span><h2 class="mt-4 font-display text-3xl font-bold tracking-tight text-[#E9F1FF] sm:text-4xl">From Ideas to Living Digital Experiences.</h2><p class="mt-5 text-base leading-8 text-[#9CA9BD]">${profile.journeySummary}</p></div></div><div class="space-y-6 lg:col-span-5">${profile.skills.length > 0 && renderTemplate`<div data-anim="focus-blur" data-anim-delay="120" class="rounded-2xl border border-white/10 bg-[#121A2B] p-7"><h2 class="font-display text-lg font-bold text-[#E9F1FF]">Skills &amp; Expertise</h2><div class="mt-4 flex flex-wrap gap-2">${profile.skills.map((skill) => renderTemplate`<span class="rounded-lg border border-white/10 bg-[#0B1020] px-3 py-1.5 font-mono text-xs text-[#E9F1FF]">${skill}</span>`)}</div></div>`}${profile.interests.length > 0 && renderTemplate`<div data-anim="focus-blur" data-anim-delay="240" class="rounded-2xl border border-white/10 bg-[#121A2B] p-7"><h2 class="font-display text-lg font-bold text-[#E9F1FF]">Personal Interests</h2><ul class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">${profile.interests.map((interest) => renderTemplate`<li class="flex items-center gap-2 text-sm text-[#9CA9BD]"><span aria-hidden="true" class="text-[#35C8FF]">◆</span><span>${interest}</span></li>`)}</ul></div>`}</div></div></section>` })}` : renderTemplate`<section class="relative isolate overflow-hidden border-b border-white/10 py-24 sm:py-32"><div aria-hidden="true" class="pointer-events-none absolute -top-24 left-1/3 -z-10 h-96 w-96 rounded-full bg-[#635BFF]/16 blur-3xl"></div><div class="mx-auto max-w-3xl px-6 text-center lg:px-10"><span class="nkn-hero-rise inline-block font-mono text-xs tracking-[0.22em] text-[#35C8FF] uppercase">CREATOR PROFILE</span><h1 class="nkn-hero-rise mt-6 font-display text-4xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-5xl" style="--nkn-delay: 80ms;">Profil Creator belum diatur.</h1><p class="nkn-hero-rise mt-5 text-base leading-8 text-[#9CA9BD]" style="--nkn-delay: 160ms;">Belum ada data identitas kreator yang tersimpan di database. Lengkapi foto, biografi, perjalanan karya, keahlian, dan minat melalui panel Admin.</p><div class="nkn-hero-rise mt-9 flex flex-wrap justify-center gap-4" style="--nkn-delay: 240ms;"><a href="/admin?tab=creator" class="nkn-sheen inline-flex min-h-11 items-center rounded-full bg-[#635BFF] px-7 py-3 text-xs font-bold text-[#E9F1FF] transition hover:bg-[#756EFF]">Isi Profil di Admin ↗</a><a href="/contact" class="inline-flex min-h-11 items-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF]">Hubungi NKNVERSE</a></div></div></section>`}${selectedWorks.length > 0 && renderTemplate`<section class="border-b border-white/10 py-20 sm:py-24"><div class="mx-auto max-w-7xl px-6 lg:px-10"><div class="flex flex-wrap items-end justify-between gap-4"><div><span class="font-mono text-xs tracking-[0.22em] text-[#35C8FF] uppercase">Selected Works</span><h2 class="mt-4 font-display text-3xl font-bold tracking-tight text-[#E9F1FF] sm:text-4xl">Karya Pilihan dalam Ekosistem.</h2></div><a href="/projects" class="inline-flex min-h-10 items-center rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF]">Semua Projects ↗</a></div><div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${selectedWorks.map((project, index) => renderTemplate`<div data-anim="skew-glide"${addAttribute(String(index * 110), "data-anim-delay")} class="h-full">${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"project": project,
		"index": index
	})}</div>`)}</div></div></section>`}<section class="bg-[#0E1526] py-16"><div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10"><div><p class="font-mono text-xs tracking-[0.2em] text-[#35C8FF] uppercase">Connect</p><h2 class="mt-2 font-display text-2xl font-bold text-[#E9F1FF]">Tertarik berdiskusi atau berkolaborasi?</h2><p class="mt-1 font-mono text-xs text-[#9CA9BD]">${contactEmail}</p></div><div class="flex flex-wrap gap-3"><a href="/contact" class="inline-flex min-h-11 items-center rounded-full bg-[#35C8FF] px-6 py-2.5 text-xs font-bold text-[#0B1020] transition hover:bg-[#66D7FF]">Kirim Pesan ↗</a><a href="/admin?tab=creator" class="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#635BFF] hover:text-[#A59EFF]">Kelola Profil di Admin</a></div></div></section>` })}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/creator.astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/creator.astro";
var $$url = "/creator";
// \0virtual:astro:page:src/pages/creator@_@astro
var page = () => creator_exports;
export { page };
