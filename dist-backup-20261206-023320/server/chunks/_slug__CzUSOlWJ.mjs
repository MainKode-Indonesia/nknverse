import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
// src/pages/blog/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://nknverse.nafeka.my.id");
var $$Slug = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = Astro.params.slug ?? "";
	return Astro.redirect(slug ? `/journal/${slug}` : "/journal", 301);
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/blog/[slug].astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/blog/[slug].astro";
var $$url = "/blog/[slug]";
// \0virtual:astro:page:src/pages/blog/[slug]@_@astro
var page = () => _slug__exports;
export { page };
