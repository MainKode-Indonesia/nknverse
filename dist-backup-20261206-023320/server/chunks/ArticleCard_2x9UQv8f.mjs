import { T as createComponent, d as renderTemplate, f as maybeRenderHead, m as addAttribute, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
// src/components/ArticleCard.astro
createAstro("https://nknverse.nafeka.my.id");
var $$ArticleCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ArticleCard;
	const { article, index = 0 } = Astro.props;
	const number = String(index + 1).padStart(2, "0");
	const coverSrc = article.coverUrl || "";
	function formatDateId(iso) {
		if (!iso) return "Terbaru";
		try {
			return new Intl.DateTimeFormat("id-ID", {
				day: "numeric",
				month: "short",
				year: "numeric"
			}).format(new Date(iso));
		} catch {
			return "Terbaru";
		}
	}
	const dateLabel = formatDateId(article.updatedAt ?? article.createdAt);
	return renderTemplate`${maybeRenderHead($$result)}<article class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121A2B] transition-[border-color,background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-[#35C8FF]/45 hover:bg-[#162036] hover:shadow-2xl hover:shadow-black/45 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><a${addAttribute(`/journal/${article.slug}`, "href")}${addAttribute(`Baca cerita ${article.title}`, "aria-label")} class="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0B1020] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#35C8FF]"><!-- Fallback architectural backdrop --><div aria-hidden="true" class="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1020] px-6 text-center" style="background-image: linear-gradient(to right, rgba(233,241,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(233,241,255,0.035) 1px, transparent 1px); background-size: 28px 28px;"><span class="font-mono text-[11px] uppercase tracking-[0.2em] text-[#35C8FF]/85">${article.category}</span><span class="mt-2 line-clamp-2 font-display text-sm font-semibold text-[#9CA9BD]">${article.title}</span></div>${coverSrc && renderTemplate`<img${addAttribute(coverSrc, "src")}${addAttribute(`Cover artikel ${article.title}`, "alt")} loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none'" class="relative z-10 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">`}<div aria-hidden="true" class="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#121A2B] via-[#121A2B]/20 to-black/25"></div></a><div class="flex flex-1 flex-col p-6"><!-- Clean unboxed metadata --><div class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9CA9BD]"><span class="tabular-nums text-[#35C8FF]">${number}</span><span aria-hidden="true" class="text-white/20">/</span><span class="text-[#E9F1FF]">${article.category}</span><span aria-hidden="true" class="text-white/20">·</span><span class="tabular-nums">${article.readingTimeMinutes} mnt baca</span><span aria-hidden="true" class="text-white/20">·</span><span>${dateLabel}</span></div><h3 class="mt-3.5 font-display text-xl font-bold tracking-tight text-[#E9F1FF]"><a${addAttribute(`/journal/${article.slug}`, "href")} class="inline-block transition-colors duration-150 hover:text-[#35C8FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35C8FF]">${article.title}</a></h3><p class="mt-2.5 line-clamp-3 text-sm leading-6 text-[#9CA9BD]">${article.excerpt}</p>${article.tags.length > 0 && renderTemplate`<p class="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#9CA9BD]">${article.tags.slice(0, 4).map((tag) => renderTemplate`<span>#${tag}</span>`)}</p>`}<div class="mt-auto pt-5"><div class="flex items-center justify-between gap-4 border-t border-white/10 pt-4"><a${addAttribute(`/journal/${article.slug}`, "href")} class="group/link inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#E9F1FF] transition-colors duration-150 hover:text-[#35C8FF] whitespace-nowrap shrink-0"><span>Baca Cerita</span><span aria-hidden="true" class="transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span></a><span class="truncate text-xs text-[#9CA9BD]">${article.authorName}</span></div></div></div></article>`;
}, "/home/naufal/nknverse.nafeka.my.id/src/components/ArticleCard.astro", void 0);
export { $$ArticleCard as t };
