import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, a as Fragment, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
import { r as renderScript, t as $$BaseLayout } from "./BaseLayout_Cx-nRXSN.mjs";
import { t as $$ProjectCard } from "./ProjectCard_Dc_seE4-.mjs";
import { n as getPublishedProjects } from "./projects_DzIAKbtL.mjs";
// src/pages/projects/index.astro
var projects_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://nknverse.nafeka.my.id");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const projects = await getPublishedProjects();
	const categories = ["Semua", ...new Set(projects.map((p) => p.category))];
	const archivedCount = projects.filter((p) => p.status === "archived").length;
	const completedCount = projects.filter((p) => p.status === "completed").length;
	const conceptCount = projects.filter((p) => p.status === "concept").length;
	const devCount = projects.filter((p) => p.status === "development").length;
	const siteOrigin = Astro.site?.origin ?? Astro.url.origin;
	const projectsSchema = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: "Projects Archive | NKNVERSE",
		description: "Portofolio dan arsip karya pengembangan digital di ekosistem Nafeka Kreasi Nusantara & NKNVERSE.",
		url: new URL("/projects", siteOrigin).href,
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: projects.length,
			itemListElement: projects.map((project, index) => ({
				"@type": "ListItem",
				position: index + 1,
				url: new URL(`/project/${project.slug}`, siteOrigin).href,
				name: project.title
			}))
		}
	};
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Projects Archive | NKNVERSE — Portfolio & Digital Works",
		"description": "Portofolio dan arsip karya pengembangan digital NKNVERSE & Nafeka Kreasi Nusantara.",
		"image": "/og-image.png",
		"imageAlt": "NKNVERSE Projects Archive",
		"structuredData": projectsSchema
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="relative isolate overflow-hidden border-b border-white/10 py-24 sm:py-32"><div aria-hidden="true" class="pointer-events-none absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-[#635BFF]/18 blur-3xl"></div><div aria-hidden="true" class="universe-grid pointer-events-none absolute inset-0 -z-10 opacity-50"></div><div class="mx-auto max-w-7xl px-6 lg:px-10"><span class="nkn-hero-rise block font-mono text-xs tracking-[0.22em] text-[#35C8FF] uppercase" style="--nkn-delay: 0ms;">NKNVERSE PROJECTS · PORTFOLIO &amp; ARCHIVE</span><h1 class="nkn-hero-rise mt-7 max-w-4xl text-balance font-display text-5xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-7xl" style="--nkn-delay: 90ms;">Digital Works &amp;${" "}<span class="text-[#35C8FF]">Project Archive.</span></h1><p class="nkn-hero-rise mt-7 max-w-2xl text-lg leading-8 text-[#9CA9BD]" style="--nkn-delay: 170ms;">Etalase portofolio dan arsip pengembangan karya digital di dalam ekosistem Nafeka Kreasi Nusantara dan NKNVERSE.</p><div class="nkn-hero-rise mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-8 text-sm" style="--nkn-delay: 250ms;"><div class="flex items-baseline gap-2.5"><span class="font-mono text-2xl font-bold tabular-nums text-[#E9F1FF]">${String(projects.length).padStart(2, "0")}</span><span class="text-[#9CA9BD]">Total Karya</span></div><span aria-hidden="true" class="hidden h-4 w-px bg-white/15 sm:inline-block"></span><div class="flex items-baseline gap-2.5"><span class="font-mono text-2xl font-bold tabular-nums text-slate-300">${String(archivedCount).padStart(2, "0")}</span><span class="text-[#9CA9BD]">Archived</span></div><span aria-hidden="true" class="hidden h-4 w-px bg-white/15 sm:inline-block"></span><div class="flex items-baseline gap-2.5"><span class="font-mono text-2xl font-bold tabular-nums text-emerald-400">${String(completedCount).padStart(2, "0")}</span><span class="text-[#9CA9BD]">Completed</span></div><span aria-hidden="true" class="hidden h-4 w-px bg-white/15 sm:inline-block"></span><div class="flex items-baseline gap-2.5"><span class="font-mono text-2xl font-bold tabular-nums text-[#B4AEFF]">${String(conceptCount).padStart(2, "0")}</span><span class="text-[#9CA9BD]">Concept</span></div><span aria-hidden="true" class="hidden h-4 w-px bg-white/15 sm:inline-block"></span><div class="flex items-baseline gap-2.5"><span class="font-mono text-2xl font-bold tabular-nums text-amber-300">${String(devCount).padStart(2, "0")}</span><span class="text-[#9CA9BD]">In Development</span></div></div></div></section><section class="bg-[#0E1526] py-20 sm:py-28"><div class="mx-auto max-w-7xl px-6 lg:px-10">${projects.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<!-- Minimalist Search & Filter Toolbar --><div class="mb-6 flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between"><div class="relative flex-1 lg:max-w-sm"><svg class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA9BD]/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><input id="projects-search-input" type="search" placeholder="Cari judul, kategori, atau teknologi..." class="h-10 w-full rounded-xl border border-white/12 bg-[#121A2B] pl-10 pr-4 text-xs text-[#E9F1FF] outline-none transition placeholder:text-[#9CA9BD]/60 focus:border-[#35C8FF]"></div><div class="flex flex-wrap items-center gap-2.5"><select id="projects-cat-select" aria-label="Filter kategori proyek" class="h-10 rounded-xl border border-white/12 bg-[#121A2B] px-3.5 text-xs font-medium text-[#E9F1FF] outline-none transition focus:border-[#35C8FF]">${categories.map((category) => renderTemplate`<option${addAttribute(category, "value")}>${category === "Semua" ? "Semua Kategori" : category}</option>`)}</select><select id="projects-status-select" aria-label="Filter status proyek" class="h-10 rounded-xl border border-white/12 bg-[#121A2B] px-3.5 text-xs font-medium text-[#E9F1FF] outline-none transition focus:border-[#35C8FF]"><option value="all">Semua Status</option><option value="completed">Completed</option><option value="development">In Development</option><option value="concept">Concept</option><option value="archived">Archived</option></select><span id="projects-count" class="font-mono text-xs tabular-nums text-[#35C8FF] whitespace-nowrap px-1">${String(projects.length).padStart(2, "0")} Projects</span></div></div><div id="projects-grid" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">${projects.map((project, index) => renderTemplate`<div data-project-item${addAttribute(project.category, "data-category")}${addAttribute(project.status, "data-status")}${addAttribute(`${project.title} ${project.description} ${project.category} ${project.technologies.join(" ")}`.toLowerCase(), "data-search")} data-anim="skew-glide"${addAttribute(String(index % 3 * 100), "data-anim-delay")} class="h-full">${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"project": project,
		"index": index
	})}</div>`)}</div><!-- Pagination --><div id="projects-pagination" class="mt-10 hidden flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"><p id="projects-page-info" class="font-mono text-xs text-[#9CA9BD]"></p><div id="projects-page-buttons" class="flex flex-wrap items-center gap-1.5"></div></div><div id="projects-empty-filter" class="hidden rounded-2xl border border-white/10 bg-[#121A2B] px-6 py-14 text-center"><h2 class="font-display text-lg font-semibold text-[#E9F1FF]">Tidak ada karya yang sesuai filter</h2><p class="mt-2 text-sm text-[#9CA9BD]">Coba pilih kata kunci, kategori, atau status lain untuk melihat koleksi arsip karya.</p><button id="reset-project-filters" type="button" class="mt-6 inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF]">Reset Filter</button></div>` })}` : renderTemplate`<div class="rounded-2xl border border-white/10 bg-[#121A2B] px-6 py-14 text-center"><h2 class="font-display text-xl font-semibold text-[#E9F1FF]">Belum ada proyek</h2><p class="mt-3 text-[#9CA9BD]">Karya baru akan segera didokumentasikan ke NKNVERSE.</p></div>`}</div></section>` })}${renderScript($$result, "/home/naufal/nknverse.nafeka.my.id/src/pages/projects/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/projects/index.astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/projects/index.astro";
var $$url = "/projects";
// \0virtual:astro:page:src/pages/projects/index@_@astro
var page = () => projects_exports;
export { page };
