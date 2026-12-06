import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { readdir, unlink } from "node:fs/promises";
import { a as resolveSafeCoverPath, o as verifyFirebaseAdminToken, t as COVERS_UPLOAD_DIR } from "./cover-storage_SIYCD0BX.mjs";
// src/pages/api/purge-covers.ts
var purge_covers_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request }) => {
	try {
		const idToken = (request.headers.get("authorization") ?? "").match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
		if (!idToken) return Response.json({ error: "Autentikasi diperlukan." }, { status: 401 });
		if (!await verifyFirebaseAdminToken(idToken)) return Response.json({ error: "Akses ditolak. Pastikan akun admin terverifikasi." }, { status: 403 });
		let deletedCount = 0;
		try {
			const entries = await readdir(COVERS_UPLOAD_DIR);
			for (const name of entries) {
				const target = resolveSafeCoverPath(name);
				if (!target) continue;
				await unlink(target);
				deletedCount += 1;
			}
		} catch (err) {
			if (err?.code !== "ENOENT") throw err;
		}
		return Response.json({ deletedCount });
	} catch (error) {
		console.error("[purge-covers] Unexpected error:", error);
		return Response.json({ error: "Gagal membersihkan berkas cover di server." }, { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/purge-covers@_@ts
var page = () => purge_covers_exports;
export { page };
