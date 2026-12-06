import { S as unescapeHTML, T as createComponent, c as renderSlot, d as renderTemplate, f as maybeRenderHead, h as createRenderInstruction, i as renderComponent, m as addAttribute, p as renderHead, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
import { t as getServerFirebaseConfig } from "./firebase-server-config_BtK8oXoa.mjs";
// node_modules/astro/dist/runtime/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/NknverseLogo.astro
createAstro("https://nknverse.nafeka.my.id");
var $$NknverseLogo = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NknverseLogo;
	const { size = "md", showDescriptor = false } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span class="inline-flex items-center gap-3 select-none"><span${addAttribute(["relative inline-flex shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#121A2B] shadow-inner shadow-black/40", {
		sm: "h-8 w-8",
		md: "h-9 w-9",
		lg: "h-11 w-11"
	}[size]], "class:list")} aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" class="h-[78%] w-[78%]"><ellipse cx="32" cy="32" rx="24" ry="11" transform="rotate(-24 32 32)" stroke="url(#nkn-logo-grad)" stroke-width="3" stroke-linecap="round"></ellipse><path d="M20 45V19L44 45V19" stroke="#E9F1FF" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="50" cy="20" r="3.4" fill="#35C8FF"></circle><defs><linearGradient id="nkn-logo-grad" x1="8" y1="32" x2="56" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#635BFF"></stop><stop offset="1" stop-color="#35C8FF"></stop></linearGradient></defs></svg></span><span class="flex flex-col leading-none"><span${addAttribute(["font-display font-extrabold tracking-[0.12em] text-[#E9F1FF] whitespace-nowrap", {
		sm: "text-base",
		md: "text-lg",
		lg: "text-xl"
	}[size]], "class:list")}>NKN<span class="text-[#35C8FF]">VERSE</span></span>${showDescriptor && renderTemplate`<span class="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#9CA9BD] uppercase whitespace-nowrap">by Nafeka Kreasi Nusantara</span>`}</span></span>`;
}, "/home/naufal/nknverse.nafeka.my.id/src/components/NknverseLogo.astro", void 0);
// src/components/Navbar.astro
createAstro("https://nknverse.nafeka.my.id");
var $$Navbar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Navbar;
	const links = [
		{
			label: "Home",
			href: "/",
			matchPrefix: ""
		},
		{
			label: "Journal",
			href: "/journal",
			matchPrefix: "/journal"
		},
		{
			label: "Creator",
			href: "/creator",
			matchPrefix: "/creator"
		},
		{
			label: "Projects",
			href: "/projects",
			matchPrefix: "/project"
		},
		{
			label: "GameVault",
			href: "/gamevault",
			matchPrefix: "/gamevault"
		},
		{
			label: "About",
			href: "/about",
			matchPrefix: "/about"
		}
	];
	const pathname = Astro.url.pathname;
	function isActive(href, matchPrefix) {
		if (href === "/") return pathname === "/";
		if (pathname === href) return true;
		if (matchPrefix && pathname.startsWith(matchPrefix)) return true;
		return false;
	}
	return renderTemplate`${maybeRenderHead($$result)}<header class="sticky top-0 z-50 border-b border-white/10 bg-[#0B1020]/88 backdrop-blur-xl"><nav class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:px-10" aria-label="Navigasi utama"><a href="/" aria-label="NKNVERSE Home" class="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35C8FF]">${renderComponent($$result, "NknverseLogo", $$NknverseLogo, { "size": "md" })}</a><div class="hidden items-center gap-7 lg:flex">${links.map((link) => {
		const active = isActive(link.href, link.matchPrefix);
		return renderTemplate`<a${addAttribute(link.href, "href")}${addAttribute(active ? "page" : void 0, "aria-current")}${addAttribute(["text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35C8FF]", active ? "text-[#E9F1FF] underline decoration-[#35C8FF] decoration-2 underline-offset-8" : "text-[#9CA9BD] hover:text-[#E9F1FF]"], "class:list")}>${link.label}</a>`;
	})}</div><div class="flex items-center gap-3 shrink-0"><button id="global-search-trigger" type="button" aria-label="Cari di NKNVERSE" class="inline-flex min-h-10 items-center gap-2.5 rounded-xl border border-white/12 bg-[#121A2B] px-3.5 py-2 text-xs font-medium text-[#9CA9BD] transition hover:border-[#35C8FF]/50 hover:text-[#E9F1FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35C8FF]"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-[#35C8FF]"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><span class="hidden sm:inline">Search</span><kbd class="hidden rounded border border-white/15 bg-[#0B1020] px-1.5 py-0.5 font-mono text-[10px] text-[#9CA9BD] xl:inline">⌘K</kbd></button><a href="/contact" class="hidden min-h-10 items-center rounded-xl border border-[#635BFF]/40 bg-[#635BFF]/12 px-4 py-2 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#635BFF] hover:bg-[#635BFF]/25 whitespace-nowrap shrink-0 sm:inline-flex">Contact</a><details class="relative lg:hidden"><summary class="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl border border-white/15 bg-[#121A2B] px-3.5 py-2 text-xs font-semibold text-[#E9F1FF] whitespace-nowrap"><span>Menu</span><span aria-hidden="true" class="text-[#35C8FF]">☰</span></summary><div class="absolute right-0 top-12 flex w-60 flex-col gap-1 rounded-2xl border border-white/12 bg-[#121A2B] p-2.5 shadow-2xl shadow-black/60">${links.map((link) => {
		const active = isActive(link.href, link.matchPrefix);
		return renderTemplate`<a${addAttribute(link.href, "href")}${addAttribute(active ? "page" : void 0, "aria-current")}${addAttribute(["rounded-xl px-4 py-2.5 text-sm transition hover:bg-white/8", active ? "bg-[#635BFF]/20 font-semibold text-[#E9F1FF]" : "text-[#9CA9BD] hover:text-[#E9F1FF]"], "class:list")}>${link.label}</a>`;
	})}<a href="/contact" class="mt-1 border-t border-white/10 px-4 py-2.5 text-sm text-[#35C8FF] hover:bg-white/8">Contact</a></div></details></div></nav></header><!-- Global NKNVERSE Search Overlay --><div id="nknverse-search-modal" role="dialog" aria-modal="true" aria-label="Pencarian NKNVERSE" class="fixed inset-0 z-[70] hidden items-start justify-center bg-[#060913]/80 px-4 pt-20 backdrop-blur-md sm:pt-28"><div class="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#121A2B] shadow-2xl shadow-black/70"><div class="flex items-center gap-3 border-b border-white/10 bg-[#0B1020]/70 px-5 py-4"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0 text-[#35C8FF]"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg><input id="global-search-input" type="search" autocomplete="off" placeholder="Cari cerita Journal, Projects, atau koleksi GameVault..." class="w-full bg-transparent text-sm text-[#E9F1FF] outline-none placeholder:text-[#9CA9BD]/70"><button id="global-search-close" type="button" aria-label="Tutup pencarian" class="rounded-lg border border-white/10 px-2.5 py-1 font-mono text-[11px] text-[#9CA9BD] transition hover:border-white/25 hover:text-[#E9F1FF]">ESC</button></div><div id="global-search-results" class="max-h-[60vh] overflow-y-auto p-3"><p class="px-3 py-6 text-center text-xs text-[#9CA9BD]">Ketik kata kunci untuk menjelajahi semesta NKNVERSE.</p></div><div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B1020]/60 px-5 py-3 text-[11px] text-[#9CA9BD]"><span>Jelajahi cepat: Projects · Journal · GameVault · Creator</span><span class="font-mono text-[#35C8FF]">NKNVERSE Index</span></div></div></div>${renderScript($$result, "/home/naufal/nknverse.nafeka.my.id/src/components/Navbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/components/Navbar.astro", void 0);
// src/components/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const contactEmail = "mainkode4@gmail.com";
	return renderTemplate`${maybeRenderHead($$result)}<footer id="kontak" class="border-t border-white/10 bg-[#080C18]" aria-label="Footer NKNVERSE"><div class="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20"><div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-12"><!-- Brand & Positioning --><div data-anim="rise-subtle" data-anim-delay="0" class="lg:col-span-4"><a href="/" aria-label="NKNVERSE Home" class="inline-block">${renderComponent($$result, "NknverseLogo", $$NknverseLogo, {
		"size": "md",
		"showDescriptor": true
	})}</a><p class="mt-5 max-w-sm text-sm leading-7 text-[#9CA9BD]">A Digital Universe of Creativity, Ideas, and Experiences. Rumah bagi karya digital, publikasi Journal, identitas Creator, Projects, dan GameVault.</p><p class="mt-5 font-mono text-xs tracking-wide text-[#35C8FF]/85">One Universe. Endless Creations.</p></div><!-- Navigation --><div data-anim="rise-subtle" data-anim-delay="80" class="lg:col-span-3"><p class="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#E9F1FF]">Explore Universe</p><nav aria-label="Navigasi footer" class="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#9CA9BD]"><a href="/" class="w-fit transition hover:text-[#35C8FF]">Home</a><a href="/journal" class="w-fit transition hover:text-[#35C8FF]">Journal</a><a href="/creator" class="w-fit transition hover:text-[#35C8FF]">Creator</a><a href="/projects" class="w-fit transition hover:text-[#35C8FF]">Projects</a><a href="/gamevault" class="w-fit transition hover:text-[#35C8FF]">GameVault</a><a href="/about" class="w-fit transition hover:text-[#35C8FF]">About</a><a href="/contact" class="w-fit transition hover:text-[#35C8FF]">Contact</a><a href="/admin" class="w-fit transition hover:text-[#35C8FF]">Admin</a></nav></div><!-- Contact --><div data-anim="rise-subtle" data-anim-delay="160" class="lg:col-span-3"><p class="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#E9F1FF]">Contact &amp; Inquiry</p><div class="space-y-3.5 text-sm text-[#9CA9BD]"><p class="leading-6">Terbuka untuk kolaborasi kreatif, pengembangan produk digital, dan kemitraan ekosistem.</p><div class="flex flex-wrap items-center gap-2"><a${addAttribute(`mailto:${contactEmail}`, "href")} class="font-mono text-xs text-[#35C8FF] transition hover:text-[#E9F1FF]">${contactEmail}</a><button id="copy-footer-email-btn" type="button"${addAttribute(contactEmail, "data-email")} class="rounded-lg border border-white/15 bg-[#121A2B] px-2.5 py-1 font-mono text-[11px] text-[#E9F1FF] transition hover:border-[#35C8FF]/50 hover:text-[#35C8FF]">Salin</button></div><div class="pt-1"><a href="/contact" class="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#635BFF]/45 bg-[#635BFF]/15 px-5 py-2 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#635BFF] hover:bg-[#635BFF]/30 whitespace-nowrap"><span>Buka Halaman Kontak</span><span aria-hidden="true">↗</span></a></div></div></div><!-- Ecosystem Links --><div data-anim="rise-subtle" data-anim-delay="240" class="lg:col-span-2"><p class="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[#E9F1FF]">Ecosystem</p><div class="flex flex-col gap-2.5 text-sm text-[#9CA9BD]"><a href="https://nafeka.my.id/" target="_blank" rel="noopener noreferrer" class="w-fit transition hover:text-[#35C8FF]">Nafeka Kreasi Nusantara ↗</a><a href="/projects" class="w-fit transition hover:text-[#35C8FF]">Projects Archive</a><a href="/journal" class="w-fit transition hover:text-[#35C8FF]">NKNVERSE Journal</a><a href="https://github.com/MainKode-Indonesia" target="_blank" rel="noopener noreferrer" class="w-fit transition hover:text-[#35C8FF]">GitHub ↗</a></div></div></div><div data-anim="rise-subtle" data-anim-delay="180" class="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-xs text-[#9CA9BD]/80 md:flex-row"><p>© ${year} NKNVERSE · Nafeka Kreasi Nusantara. All rights reserved.</p><p class="font-mono">An Ecosystem by Nafeka Kreasi Nusantara</p></div></div></footer>${renderScript($$result, "/home/naufal/nknverse.nafeka.my.id/src/components/Footer.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/components/Footer.astro", void 0);
// src/layouts/BaseLayout.astro
createAstro("https://nknverse.nafeka.my.id");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const runtimeFirebaseConfig = getServerFirebaseConfig();
	const { title = "NKNVERSE | One Universe. Endless Creations.", ogTitle, description = "NKNVERSE adalah digital universe oleh Nafeka Kreasi Nusantara — ruang bagi karya digital, publikasi Journal, profil Creator, Projects, dan GameVault.", ogDescription, image = "/og-image.png", imageAlt = "NKNVERSE — One Universe. Endless Creations.", type = "website", tags = [], modifiedTime, noindex = false, structuredData } = Astro.props;
	const socialTitle = ogTitle ?? title;
	const socialDescription = ogDescription ?? description;
	const forwardedProto = Astro.request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
	const forwardedHost = Astro.request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() || Astro.request.headers.get("host")?.trim();
	const siteOrigin = forwardedHost && !forwardedHost.startsWith("localhost") && !forwardedHost.startsWith("127.0.0.1") ? `${forwardedProto || "https"}://${forwardedHost}` : Astro.site?.origin ?? Astro.url.origin;
	const canonical = new URL(Astro.url.pathname, siteOrigin);
	const resolvedImage = image.startsWith("http://") || image.startsWith("https://") ? image : new URL(image.startsWith("/") ? image : `/${image}`, siteOrigin).href;
	const lowerImg = resolvedImage.toLowerCase();
	const imageType = lowerImg.endsWith(".png") ? "image/png" : lowerImg.endsWith(".webp") ? "image/webp" : "image/jpeg";
	const defaultGraph = [{
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "NKNVERSE",
		alternateName: "Nafeka Kreasi Nusantara Universe",
		url: siteOrigin,
		description: "A Digital Universe of Creativity, Ideas, and Experiences — An Ecosystem by Nafeka Kreasi Nusantara.",
		inLanguage: "id-ID"
	}, {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "NKNVERSE",
		parentOrganization: {
			"@type": "Organization",
			name: "Nafeka Kreasi Nusantara",
			url: "https://nafeka.my.id/"
		},
		url: siteOrigin,
		logo: new URL("/favicon.svg", siteOrigin).href,
		email: "mainkode4@gmail.com",
		sameAs: ["https://github.com/MainKode-Indonesia", "https://nafeka.my.id/"]
	}];
	const extraSchemas = structuredData ? Array.isArray(structuredData) ? structuredData : [structuredData] : [];
	const allSchemas = [...defaultGraph, ...extraSchemas];
	return renderTemplate`<html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" href="/favicon.ico" sizes="any"><meta name="theme-color" content="#0B1020"><meta name="color-scheme" content="dark">${runtimeFirebaseConfig && renderTemplate`<meta name="nkn-firebase-config"${addAttribute(JSON.stringify(runtimeFirebaseConfig), "content")}>`}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap" rel="stylesheet"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><meta name="author" content="NKNVERSE — Nafeka Kreasi Nusantara"><meta name="robots"${addAttribute(noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large", "content")}><link rel="canonical"${addAttribute(canonical.href, "href")}><!-- Schema.org Microdata --><meta itemprop="name"${addAttribute(socialTitle, "content")}><meta itemprop="description"${addAttribute(socialDescription, "content")}><meta itemprop="image"${addAttribute(resolvedImage, "content")}><!-- Open Graph --><meta property="og:type"${addAttribute(type, "content")}><meta property="og:locale" content="id_ID"><meta property="og:site_name" content="NKNVERSE"><meta property="og:title"${addAttribute(socialTitle, "content")}><meta property="og:description"${addAttribute(socialDescription, "content")}><meta property="og:url"${addAttribute(canonical.href, "content")}><meta name="image" property="og:image"${addAttribute(resolvedImage, "content")}><meta property="og:image:secure_url"${addAttribute(resolvedImage, "content")}><meta property="og:image:type"${addAttribute(imageType, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(imageAlt, "content")}>${type === "article" && modifiedTime && renderTemplate`<meta property="article:modified_time"${addAttribute(modifiedTime, "content")}>`}${type === "article" && tags.map((tag) => renderTemplate`<meta property="article:tag"${addAttribute(tag, "content")}>`)}<!-- Twitter / X Cards --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(socialTitle, "content")}><meta name="twitter:description"${addAttribute(socialDescription, "content")}><meta name="twitter:image"${addAttribute(resolvedImage, "content")}><meta name="twitter:image:alt"${addAttribute(imageAlt, "content")}><!-- Schema.org JSON-LD -->${allSchemas.map((schema) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(schema))}<\/script>`)}<!-- Progressive Motion Gate (safe fallback if JS disabled or reduced-motion preferred) --><script>
      try {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          document.documentElement.classList.add('nkn-motion');
        }
      } catch {}
    <\/script>${renderHead($$result)}</head><body class="flex min-h-screen flex-col bg-[#0B1020] font-sans text-[#E9F1FF] antialiased selection:bg-[#635BFF]/30 selection:text-[#E9F1FF]">${renderComponent($$result, "Navbar", $$Navbar, {})}<main id="main-content" class="flex-1">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", $$Footer, {})}${renderScript($$result, "/home/naufal/nknverse.nafeka.my.id/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/home/naufal/nknverse.nafeka.my.id/src/layouts/BaseLayout.astro", void 0);
export { $$NknverseLogo as n, renderScript as r, $$BaseLayout as t };
