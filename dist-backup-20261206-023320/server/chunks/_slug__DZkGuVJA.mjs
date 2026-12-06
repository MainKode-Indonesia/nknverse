import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
import { t as $$BaseLayout } from "./BaseLayout_Cx-nRXSN.mjs";
import { r as parseArticleContent } from "./articles_Mp6UnO2u.mjs";
import { t as $$ArticleCard } from "./ArticleCard_2x9UQv8f.mjs";
import { t as $$ShareButtons } from "./ShareButtons_DpyKZcdE.mjs";
import { n as getPublishedArticles, t as getPublishedArticleBySlug } from "./articles_xzyjwBoX.mjs";
// src/pages/journal/[slug].astro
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
	const article = slug ? await getPublishedArticleBySlug(slug) : null;
	if (!article) Astro.response.status = 404;
	const allArticles = await getPublishedArticles();
	const relatedArticles = article ? allArticles.filter((item) => item.slug !== article.slug).slice(0, 3) : allArticles.slice(0, 3);
	const blocks = article ? parseArticleContent(article.content) : [];
	function formatDateId(iso) {
		if (!iso) return "Terbaru";
		try {
			return new Intl.DateTimeFormat("id-ID", {
				day: "numeric",
				month: "long",
				year: "numeric"
			}).format(new Date(iso));
		} catch {
			return "Terbaru";
		}
	}
	const forwardedProto = Astro.request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
	const forwardedHost = Astro.request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() || Astro.request.headers.get("host")?.trim();
	const siteOrigin = forwardedHost && !forwardedHost.startsWith("localhost") && !forwardedHost.startsWith("127.0.0.1") ? `${forwardedProto || "https"}://${forwardedHost}` : Astro.site?.origin ?? Astro.url.origin;
	const shareUrl = article ? new URL(`/journal/${article.slug}`, siteOrigin).href : siteOrigin;
	const ogImage = article?.coverUrl || "/og-image.png";
	const resolvedOgImage = ogImage.startsWith("http://") || ogImage.startsWith("https://") ? ogImage : new URL(ogImage.startsWith("/") ? ogImage : `/${ogImage}`, siteOrigin).href;
	const articleStructuredData = article ? {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: article.title,
		description: article.excerpt,
		url: shareUrl,
		image: resolvedOgImage,
		keywords: article.tags,
		datePublished: article.createdAt,
		dateModified: article.updatedAt,
		author: {
			"@type": "Person",
			name: article.authorName
		},
		publisher: {
			"@type": "Organization",
			name: "NKNVERSE",
			url: siteOrigin
		}
	} : void 0;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": article ? `${article.title} | NKNVERSE Journal` : "Cerita Tidak Ditemukan | NKNVERSE",
		"ogTitle": article ? article.title : "Cerita Tidak Ditemukan | NKNVERSE",
		"description": article ? article.excerpt : "Artikel yang kamu cari tidak ditemukan atau belum dipublikasikan.",
		"ogDescription": article ? article.excerpt : "Artikel yang kamu cari tidak ditemukan atau belum dipublikasikan.",
		"image": ogImage,
		"imageAlt": article ? article.title : "NKNVERSE Journal",
		"type": article ? "article" : "website",
		"tags": article?.tags ?? [],
		"modifiedTime": article?.updatedAt,
		"noindex": !article,
		"structuredData": articleStructuredData
	}, { "default": ($$result) => renderTemplate`${!article ? renderTemplate`${maybeRenderHead($$result)}<section class="py-28 sm:py-36"><div class="mx-auto max-w-3xl px-6 text-center lg:px-10"><span class="font-mono text-xs tracking-[0.25em] text-[#35C8FF]">404 / NOT FOUND</span><h1 class="mt-6 font-display text-4xl font-extrabold tracking-tight text-[#E9F1FF] sm:text-5xl">Artikel tidak ditemukan.</h1><p class="mt-4 text-base leading-7 text-[#9CA9BD]">Tulisan yang kamu akses tidak tersedia, telah dipindahkan, atau masih berstatus draft.</p><a href="/journal" class="mt-8 inline-flex min-h-11 items-center rounded-full bg-[#635BFF] px-6 py-3 text-sm font-semibold text-[#E9F1FF] transition hover:bg-[#756EFF]">Kembali ke Journal ↗</a></div></section>` : renderTemplate`<article><section class="relative isolate overflow-hidden border-b border-white/10 py-20 sm:py-24"><div aria-hidden="true" class="pointer-events-none absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-[#635BFF]/16 blur-3xl"></div><div class="mx-auto max-w-5xl px-6 lg:px-10"><a href="/journal" class="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#9CA9BD] transition-colors duration-150 hover:text-[#35C8FF]"><span aria-hidden="true">←</span><span>Kembali ke NKNVERSE Journal</span></a><div class="nkn-hero-rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9CA9BD]"><span class="text-[#35C8FF]">${article.category}</span><span aria-hidden="true" class="text-white/20">·</span><span class="tabular-nums">${article.readingTimeMinutes} menit baca</span><span aria-hidden="true" class="text-white/20">·</span><span>${formatDateId(article.updatedAt ?? article.createdAt)}</span><span aria-hidden="true" class="text-white/20">·</span><a href="/creator" class="text-[#E9F1FF] hover:text-[#35C8FF]">${article.authorName}</a></div><h1 class="nkn-hero-rise nkn-hero-delay-1 mt-5 max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[#E9F1FF] sm:text-5xl">${article.title}</h1><p class="nkn-hero-rise nkn-hero-delay-2 mt-6 max-w-3xl text-base leading-8 text-[#9CA9BD] sm:text-lg">${article.excerpt}</p>${article.coverUrl && renderTemplate`<div class="nkn-portal-bloom mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#121A2B] shadow-2xl shadow-black/45"><img${addAttribute(article.coverUrl, "src")}${addAttribute(`Cover artikel ${article.title}`, "alt")} referrerpolicy="no-referrer" onerror="this.style.display='none'" class="h-full w-full object-cover"></div>`}</div></section><section class="py-16 sm:py-24"><div class="mx-auto grid max-w-5xl gap-14 px-6 lg:grid-cols-[1fr_300px] lg:px-10"><div class="min-w-0 space-y-6 text-base leading-8 text-[#E9F1FF]/90">${blocks.map((block) => {
		if (block.type === "h2") return renderTemplate`<h2 class="pt-6 font-display text-2xl font-bold tracking-tight text-[#E9F1FF] sm:text-3xl">${block.text}</h2>`;
		if (block.type === "h3") return renderTemplate`<h3 class="pt-4 font-display text-xl font-bold tracking-tight text-[#E9F1FF]">${block.text}</h3>`;
		if (block.type === "quote") return renderTemplate`<blockquote class="rounded-2xl border border-[#635BFF]/30 bg-[#121A2B] px-6 py-5 text-base italic leading-7 text-[#E9F1FF]">${block.text}</blockquote>`;
		if (block.type === "list") return renderTemplate`<ul class="list-disc space-y-2.5 pl-6 text-[#9CA9BD]">${block.items.map((item) => renderTemplate`<li>${item}</li>`)}</ul>`;
		if (block.type === "code") return renderTemplate`<div class="overflow-hidden rounded-xl border border-white/10 bg-[#121A2B]">${block.lang && renderTemplate`<div class="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-[#35C8FF]">${block.lang}</div>`}<pre class="overflow-x-auto p-5 font-mono text-xs leading-6 text-[#E9F1FF] sm:text-sm"><code>${block.code}</code></pre></div>`;
		return renderTemplate`<p class="leading-8 text-[#E9F1FF]/85">${block.text}</p>`;
	})}</div><aside data-anim="slide-right" class="space-y-6"><div class="overflow-hidden rounded-2xl border border-white/10 bg-[#121A2B]"><div class="border-b border-white/10 bg-[#0B1020]/70 px-6 py-4"><h2 class="font-display text-sm font-bold tracking-wide text-[#E9F1FF]">Info Cerita</h2></div><div class="space-y-5 p-6 text-sm"><div><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Penulis</p><a href="/creator" class="mt-1.5 inline-block font-semibold text-[#E9F1FF] hover:text-[#35C8FF]">${article.authorName} ↗</a></div><div class="border-t border-white/10 pt-5"><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Kategori</p><p class="mt-1.5 font-medium text-[#E9F1FF]">${article.category}</p></div>${article.tags.length > 0 && renderTemplate`<div class="border-t border-white/10 pt-5"><p class="font-mono text-xs uppercase tracking-widest text-[#9CA9BD]">Topik</p><p class="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-[#35C8FF]">${article.tags.map((tag) => renderTemplate`<span>#${tag}</span>`)}</p></div>`}</div></div>${renderComponent($$result, "ShareButtons", $$ShareButtons, {
		"title": article.title,
		"excerpt": article.excerpt,
		"shareUrl": shareUrl,
		"heading": "Bagikan Cerita"
	})}</aside></div></section>${relatedArticles.length > 0 && renderTemplate`<section class="border-t border-white/10 bg-[#0E1526] py-20"><div class="mx-auto max-w-5xl px-6 lg:px-10"><div data-anim="curtain-wipe" class="flex flex-wrap items-end justify-between gap-4"><div><p class="font-mono text-xs tracking-[0.2em] text-[#35C8FF]">RELATED STORIES</p><h2 class="mt-3 font-display text-2xl font-bold tracking-tight text-[#E9F1FF] sm:text-3xl">Cerita lainnya di Journal.</h2></div><a href="/journal" class="inline-flex min-h-10 items-center rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-[#E9F1FF] transition hover:border-[#35C8FF]/60 hover:text-[#35C8FF]">Semua Artikel ↗</a></div><div class="mt-10 grid gap-6 md:grid-cols-2">${relatedArticles.map((item, idx) => renderTemplate`<div data-anim="curtain-wipe"${addAttribute(String(idx * 90), "data-delay")} class="flex flex-col">${renderComponent($$result, "ArticleCard", $$ArticleCard, {
		"article": item,
		"index": idx
	})}</div>`)}</div></div></section>`}</article>`}` })}`;
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/journal/[slug].astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/journal/[slug].astro";
var $$url = "/journal/[slug]";
// \0virtual:astro:page:src/pages/journal/[slug]@_@astro
var page = () => _slug__exports;
export { page };
