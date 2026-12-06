import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { readFile, stat } from "node:fs/promises";
import { a as resolveSafeCoverPath, i as mimeForCoverFilename } from "./cover-storage_SIYCD0BX.mjs";
// src/pages/api/covers/[filename].ts
var _filename__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	HEAD: () => HEAD,
	prerender: () => false
});
var HEAD = async ({ params }) => {
	const filename = params.filename ?? "";
	const targetPath = resolveSafeCoverPath(filename);
	if (!targetPath) return new Response(null, { status: 404 });
	try {
		const info = await stat(targetPath);
		if (!info.isFile()) return new Response(null, { status: 404 });
		return new Response(null, {
			status: 200,
			headers: {
				"Content-Type": mimeForCoverFilename(filename),
				"Content-Length": String(info.size),
				"X-Content-Type-Options": "nosniff",
				"Cache-Control": "public, max-age=31536000, immutable"
			}
		});
	} catch {
		return new Response(null, { status: 404 });
	}
};
var GET = async ({ params }) => {
	const filename = params.filename ?? "";
	const targetPath = resolveSafeCoverPath(filename);
	if (!targetPath) return new Response("Not Found", { status: 404 });
	try {
		const buffer = await readFile(targetPath);
		return new Response(buffer, {
			status: 200,
			headers: {
				"Content-Type": mimeForCoverFilename(filename),
				"Content-Length": String(buffer.byteLength),
				"X-Content-Type-Options": "nosniff",
				"Cache-Control": "public, max-age=31536000, immutable"
			}
		});
	} catch {
		return new Response("Not Found", { status: 404 });
	}
};
// \0virtual:astro:page:src/pages/api/covers/[filename]@_@ts
var page = () => _filename__exports;
export { page };
