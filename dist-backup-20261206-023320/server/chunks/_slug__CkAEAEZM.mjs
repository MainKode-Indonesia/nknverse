import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
import { t as $$BaseLayout } from "./BaseLayout_Cx-nRXSN.mjs";
import { t as $$ProjectCard } from "./ProjectCard_Dc_seE4-.mjs";
import { t as $$ShareButtons } from "./ShareButtons_DpyKZcdE.mjs";
import { n as getPublishedProjects, o as PROJECT_STATUS_META, s as isProjectLiveLinkAllowed, t as getPublishedProjectBySlug } from "./projects_DzIAKbtL.mjs";
// src/pages/project/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://nknverse.nafeka.my.id");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = Astro.params.slug ?? "";
	const project = slug ? await getPublishedProjectBySlug(slug) : null;
	if (!project) Astro.response.status = 404;
	const allProjects = await getPublishedProjects();
	const currentIndex = project ? allProjects.findIndex((item) => item.slug === project.slug) : -1;
	const projectIndex = currentIndex >= 0 ? currentIndex : 0;
	const relatedProjects = project ? allProjects.filter((item) => item.slug !== project.slug).slice(0, 2) : allProjects.slice(0, 2);
	const statusMeta = project ? PROJECT_STATUS_META[project.status] ?? PROJECT_STATUS_META.development : PROJECT_STATUS_META.development;
	const allowLiveLink = project ? isProjectLiveLinkAllowed(project) : false;
	const isArchived = project?.status === "archived";
	const projectNumber = String(projectIndex + 1).padStart(2, "0");
	const coverSrc = project?.coverUrl || "";
	const ogCoverSrc = coverSrc || "/og-image.png";
	const galleryShots = project ? project.screenshots && project.screenshots.length > 0 ? project.screenshots : coverSrc ? [coverSrc] : [] : [];
	let previewHost = project ? isArchived ? `archive/${project.slug}` : `nknverse.id/${project.slug}` : "nknverse.id";
	if (allowLiveLink && project?.demoUrl) try {
		previewHost = new URL(project.demoUrl).hostname.replace(/^www\./, "");
	} catch {
		previewHost = project.slug;
	}
	const forwardedProto = Astro.request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
	const forwardedHost = Astro.request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() || Astro.request.headers.get("host")?.trim();
	const siteOrigin = forwardedHost && !forwardedHost.startsWith("localhost") && !forwardedHost.startsWith("127.0.0.1") ? `${forwardedProto || "https"}://${forwardedHost}` : Astro.site?.origin ?? Astro.url.origin;
	function buildExcerpt(text, maxLength = 160) {
		const normalized = text.replace(/\s+/g, " ").trim();
		if (normalized.length <= maxLength) return normalized;
		const sliced = normalized.slice(0, maxLength - 1);
		const lastSpace = sliced.lastIndexOf(" ");
		return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
	}
	const projectExcerpt = project ? buildExcerpt(project.description) : "";
	const shareUrl = project ? new URL(`/project/${project.slug}`, siteOrigin).href : siteOrigin;
	const resolvedCoverMeta = ogCoverSrc.startsWith("http://") || ogCoverSrc.startsWith("https://") ? ogCoverSrc : new URL(ogCoverSrc.startsWith("/") ? ogCoverSrc : `/${ogCoverSrc}`, siteOrigin).href;
	const projectStructuredData = project ? {
		"@context": "https://schema.org",
		"@type": "CreativeWork",
		name: project.title,
		description: projectExcerpt,
		creativeWorkStatus: statusMeta.label,
		url: shareUrl,
		image: resolvedCoverMeta,
		keywords: project.technologies,
		dateModified: project.updatedAt,
		creator: {
			"@type": "Organization",
			name: "NKNVERSE — Nafeka Kreasi Nusantara",
			url: siteOrigin
		}
	} : void 0;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": project ? `${project.title} | NKNVERSE Projects Archive` : "Karya Tidak Ditemukan | NKNVERSE",
		"ogTitle": project ? project.title : "Karya Tidak Ditemukan | NKNVERSE",
		"description": project ? projectExcerpt : "Karya yang kamu cari tidak ditemukan atau belum dipublikasikan.",
		"ogDescription": project ? projectExcerpt : "Karya yang kamu cari tidak ditemukan atau belum dipublikasikan.",
		"image": project ? ogCoverSrc : "/og-image.png",
		"imageAlt": project ? project.title : "NKNVERSE",
		"type": project ? "article" : "website",
		"tags": project?.technologies ?? [],
		"modifiedTime": project?.updatedAt,
		"noindex": !project,
		"structuredData": projectStructuredData
	}, { "default": ($$result) => renderTemplate`${!project ? renderTemplate`${maybeRenderHead($$result)}<section class="py-28 sm:py-36"><div class="mx-auto max-w-3xl px-6 text-center lg:px-10"><span class="font-mono text-xs tracking-[0.25em] text-[#35C8FF]">404 / NOT FOUND</span><h1 class="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-5xl">Karya tidak ditemukan.</h1><p class="mt-4 text-base leading-7 text-[#9CA9BD]">Karya yang kamu akses tidak tersedia, telah dihapus, atau masih berstatus draft.</p><a href="/projects" class="mt-8 inline-flex min-h-11 items-center rounded-full bg-[#635BFF] px-6 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:bg-[#756EFF]">Kembali ke Projects ↗</a></div></section>` : renderTemplate`<article><section class="relative isolate overflow-hidden border-b border-white/10 py-20 sm:py-28"><div aria-hidden="true" class="pointer-events-none absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-[#635BFF]/18 blur-3xl"></div><div aria-hidden="true" class="universe-grid pointer-events-none absolute inset-0 -z-10 opacity-45"></div><div class="mx-auto max-w-6xl px-6 lg:px-10"><a href="/projects" class="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#9CA9BD] transition-colors duration-150 hover:text-[#35C8FF]"><span aria-hidden="true">←</span><span>Kembali ke Projects Archive</span></a><div class="mt-10 grid items-center gap-12 lg:grid-cols-12"><div class="lg:col-span-6"><div class="nkn-hero-rise flex flex-wrap items-center gap-3 text-xs"><span class="font-mono tabular-nums text-[#35C8FF]">${projectNumber}</span><span aria-hidden="true" class="text-white/20">/</span><span class="font-mono uppercase tracking-[0.18em] text-[#E9F1FF]">${project.category}</span><span aria-hidden="true" class="text-white/20">·</span><span${addAttribute(["inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider", statusMeta.badgeClass], "class:list")}><span aria-hidden="true"${addAttribute(["h-1.5 w-1.5 rounded-full", statusMeta.dotClass], "class:list")}></span><span>${statusMeta.label}</span></span></div><h1 class="nkn-hero-rise nkn-hero-delay-1 mt-6 text-balance font-display text-4xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-5xl xl:text-6xl">${project.title}</h1><p class="nkn-hero-rise nkn-hero-delay-2 mt-6 max-w-xl text-base leading-8 text-[#9CA9BD] sm:text-lg">${project.description}</p>${isArchived && renderTemplate`<div class="nkn-hero-rise nkn-hero-delay-3 mt-6 rounded-xl border border-slate-400/25 bg-[#121A2B] px-4 py-3.5 text-xs leading-6 text-slate-300"><span class="font-mono font-semibold uppercase tracking-wider text-[#35C8FF]">Historical Showcase ·</span>${" "}${project.title} telah diarsipkan dan tidak lagi beroperasi sebagai layanan aktif yang dapat diakses publik. Halaman ini berfungsi sebagai dokumentasi pengembangan &amp; portofolio karya.</div>`}${(allowLiveLink && project.demoUrl || project.githubUrl) && renderTemplate`<div class="nkn-hero-rise nkn-hero-delay-3 mt-9 flex flex-wrap items-center gap-4">${allowLiveLink && project.demoUrl && renderTemplate`<a${addAttribute(project.demoUrl, "href")} target="_blank" rel="noopener noreferrer" class="nkn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-[#635BFF] px-7 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:bg-[#756EFF] whitespace-nowrap"><span>Kunjungi Website</span><span aria-hidden="true">↗</span></a>`}${project.githubUrl && renderTemplate`<a${addAttribute(project.githubUrl, "href")} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-[#121A2B] px-6 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF] whitespace-nowrap"><span>GitHub Repository</span><span aria-hidden="true">↗</span></a>`}</div>`}</div><div class="nkn-portal-bloom lg:col-span-6"><div class="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#121A2B] shadow-2xl shadow-black/50"><div aria-hidden="true" class="absolute inset-0 flex items-center justify-center bg-[#0B1020]" style="background-image: linear-gradient(to right, rgba(233,241,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(233,241,255,0.035) 1px, transparent 1px); background-size: 26px 26px;"><span class="font-mono text-xs tracking-widest text-[#9CA9BD]">${project.title}</span></div>${coverSrc && renderTemplate`<img${addAttribute(coverSrc, "src")}${addAttribute(`Visual karya ${project.title}`, "alt")} decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none'" class="relative z-10 h-full w-full object-cover">`}<div aria-hidden="true" class="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0B1020]/80 via-transparent to-black/20"></div><div aria-hidden="true" class="pointer-events-none absolute inset-x-4 bottom-3.5 z-30 flex items-center justify-between gap-2"><span class="rounded-md border border-white/15 bg-[#0B1020]/85 px-2.5 py-1 font-mono text-[11px] text-[#E9F1FF] backdrop-blur-md">${previewHost}</span><span class="rounded-md border border-white/15 bg-[#0B1020]/85 px-2 py-1 font-mono text-[11px] tabular-nums text-[#35C8FF] backdrop-blur-md">${projectNumber}</span></div></div></div></div></div></section><section class="py-20 sm:py-28"><div class="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_340px] lg:px-10"><div class="space-y-12"><div><span class="font-mono text-xs tracking-[0.2em] text-[#35C8FF] uppercase">PROJECT OVERVIEW &amp; ARCHIVE</span><h2 class="mt-5 font-display text-3xl font-bold tracking-tight text-[#E9F1FF]">Tentang ${project.title}</h2><p class="mt-6 text-base leading-8 text-[#9CA9BD]">${project.description}</p></div>${project.highlights && project.highlights.length > 0 && renderTemplate`<div class="border-t border-white/10 pt-10"><span class="font-mono text-xs tracking-[0.2em] text-[#35C8FF] uppercase">DEVELOPMENT HIGHLIGHTS</span><h3 class="mt-3 font-display text-2xl font-bold text-[#E9F1FF]">Fitur &amp; Sorotan Pengembangan</h3><ul class="mt-6 space-y-3">${project.highlights.map((item, idx) => renderTemplate`<li data-anim="focus-blur"${addAttribute(String(Math.min(idx * 70, 280)), "data-delay")} class="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#121A2B] px-5 py-4 text-sm leading-6 text-[#E9F1FF]/90"><span class="mt-0.5 font-mono text-xs font-semibold text-[#35C8FF]">${String(idx + 1).padStart(2, "0")}</span><span>${item}</span></li>`)}</ul></div>`}${galleryShots.length > 0 && renderTemplate`<div class="border-t border-white/10 pt-10"><span class="font-mono text-xs tracking-[0.2em] text-[#35C8FF] uppercase">PROJECT VISUALS &amp; SCREENSHOTS</span><h3 class="mt-3 font-display text-2xl font-bold text-[#E9F1FF]">Dokumentasi Visual Karya</h3><div${addAttribute(["mt-6 grid gap-5", galleryShots.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"], "class:list")}>${galleryShots.map((shotUrl, shotIndex) => renderTemplate`<figure data-anim="tilt-unfold"${addAttribute(String(Math.min(shotIndex * 90, 270)), "data-delay")} class="group overflow-hidden rounded-2xl border border-white/10 bg-[#121A2B]"><div class="aspect-[16/10] w-full overflow-hidden bg-[#0B1020]"><img${addAttribute(shotUrl, "src")}${addAttribute(`${project.title} visual dokumentasi ${shotIndex + 1}`, "alt")} loading="lazy" decoding="async" referrerpolicy="no-referrer" class="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"></div><figcaption class="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#9CA9BD]"><span>${project.title}</span><span>Visual #${String(shotIndex + 1).padStart(2, "0")}</span></figcaption></figure>`)}</div></div>`}<div class="border-t border-white/10 pt-10"><h3 class="font-display text-lg font-semibold text-[#E9F1FF]">Status Siklus Hidup Karya</h3><p class="mt-3 text-base leading-8 text-[#9CA9BD]">${statusMeta.summary}</p></div></div><aside data-anim="slide-right" class="space-y-6"><div class="overflow-hidden rounded-2xl border border-white/10 bg-[#121A2B]"><div class="border-b border-white/10 bg-[#0B1020]/70 px-6 py-4"><h2 class="font-display text-sm font-bold tracking-wide text-[#E9F1FF]">Detail Informasi</h2></div><div class="space-y-6 p-6"><div><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Kategori</p><p class="mt-2 text-sm font-medium text-[#E9F1FF]">${project.category}</p></div><div class="border-t border-white/10 pt-6"><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Status</p><div class="mt-2.5"><span${addAttribute(["inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider", statusMeta.badgeClass], "class:list")}><span aria-hidden="true"${addAttribute(["h-1.5 w-1.5 rounded-full", statusMeta.dotClass], "class:list")}></span><span>${statusMeta.label}</span></span></div></div>${project.technologies.length > 0 && renderTemplate`<div class="border-t border-white/10 pt-6"><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Technology Stack &amp; Kapabilitas</p><ul class="mt-3 flex flex-wrap gap-1.5">${project.technologies.map((tech) => renderTemplate`<li class="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] leading-none tracking-tight text-[#E9F1FF] whitespace-nowrap">${tech}</li>`)}</ul></div>`}${project.githubUrl && renderTemplate`<div class="border-t border-white/10 pt-6"><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Source Repository</p><a${addAttribute(project.githubUrl, "href")} target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#35C8FF] transition hover:text-[#E9F1FF]"><span>Buka di GitHub</span><span aria-hidden="true">↗</span></a></div>`}</div></div>${renderComponent($$result, "ShareButtons", $$ShareButtons, {
		"title": project.title,
		"excerpt": projectExcerpt,
		"shareUrl": shareUrl
	})}</aside></div></section><section class="border-t border-white/10 bg-[#0E1526] py-20 sm:py-24"><div class="mx-auto max-w-6xl px-6 lg:px-10"><div data-anim="rise-subtle" class="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"><div><p class="font-mono text-xs tracking-[0.2em] text-[#35C8FF]">EXPLORE MORE</p><h2 class="mt-3 font-display text-3xl font-bold tracking-tight text-[#E9F1FF]">Karya lainnya di NKNVERSE.</h2></div><a href="/projects" class="inline-flex min-h-10 items-center rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF] whitespace-nowrap">Semua Karya ↗</a></div>${relatedProjects.length > 0 && renderTemplate`<div class="mt-12 grid gap-6 md:grid-cols-2">${relatedProjects.map((item, idx) => renderTemplate`<div data-anim="skew-glide"${addAttribute(String(idx * 100), "data-delay")} class="flex flex-col">${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"project": item,
		"index": idx
	})}</div>`)}</div>`}</div></section></article>`}` })}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/project/[slug].astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/project/[slug].astro";
var $$url = "/project/[slug]";
// \0virtual:astro:page:src/pages/project/[slug]@_@astro
var page = () => _slug__exports;
export { page };
