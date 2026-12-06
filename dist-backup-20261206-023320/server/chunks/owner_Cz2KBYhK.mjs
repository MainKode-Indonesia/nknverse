import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { T as createComponent, w as createAstro } from "./server_DwzF-Z40.mjs";
import "./compiler_D5wclP2M.mjs";
// src/pages/owner.astro
var owner_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Owner,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://nknverse.nafeka.my.id");
var $$Owner = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Owner;
	return Astro.redirect("/creator", 301);
}, "/home/naufal/nknverse.nafeka.my.id/src/pages/owner.astro", void 0);
var $$file = "/home/naufal/nknverse.nafeka.my.id/src/pages/owner.astro";
var $$url = "/owner";
// \0virtual:astro:page:src/pages/owner@_@astro
var page = () => owner_exports;
export { page };
