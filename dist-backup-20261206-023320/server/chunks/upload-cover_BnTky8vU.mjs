import { a as __exportAll } from "./server_BYJBwqbW.mjs";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { a as resolveSafeCoverPath, o as verifyFirebaseAdminToken, r as detectImageFormat, t as COVERS_UPLOAD_DIR } from "./cover-storage_SIYCD0BX.mjs";
// src/pages/api/upload-cover.ts
var upload_cover_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request }) => {
	try {
		const idToken = (request.headers.get("authorization") ?? "").match(/^Bearer\s+(.+)$/i)?.[1]?.trim();
		if (!idToken) return Response.json({ error: "Autentikasi diperlukan untuk mengunggah cover." }, { status: 401 });
		if (!await verifyFirebaseAdminToken(idToken)) return Response.json({ error: "Akses ditolak. Pastikan akun admin terverifikasi." }, { status: 403 });
		if (Number(request.headers.get("content-length") ?? "0") > 5505024) return Response.json({ error: "Ukuran file melebihi batas maksimal 5 MB." }, { status: 413 });
		let bytes = null;
		let rawSlug = "cover";
		if ((request.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
			let jsonBody;
			try {
				jsonBody = await request.json();
			} catch {
				return Response.json({ error: "Format JSON unggahan tidak valid." }, { status: 400 });
			}
			if (typeof jsonBody.dataBase64 !== "string" || !jsonBody.dataBase64) return Response.json({ error: "Data gambar tidak ditemukan." }, { status: 400 });
			if (typeof jsonBody.slug === "string") rawSlug = jsonBody.slug;
			const cleanBase64 = jsonBody.dataBase64.replace(/^data:[^;]+;base64,/, "");
			bytes = new Uint8Array(Buffer.from(cleanBase64, "base64"));
		} else {
			let formData;
			try {
				formData = await request.formData();
			} catch {
				return Response.json({ error: "Format payload unggahan tidak valid." }, { status: 400 });
			}
			const file = formData.get("file");
			if (!(file instanceof File) || file.size === 0) return Response.json({ error: "Pilih file gambar yang valid terlebih dahulu." }, { status: 400 });
			if (file.size > 5242880) return Response.json({ error: "Ukuran gambar maksimal 5 MB." }, { status: 413 });
			bytes = new Uint8Array(await file.arrayBuffer());
			const slugField = formData.get("slug");
			if (typeof slugField === "string") rawSlug = slugField;
		}
		if (!bytes || bytes.byteLength === 0 || bytes.byteLength > 5242880) return Response.json({ error: "Ukuran gambar tidak valid atau melebihi 5 MB." }, { status: 413 });
		const format = detectImageFormat(bytes);
		if (!format) return Response.json({ error: "Format gambar harus PNG, JPG/JPEG, atau WebP." }, { status: 400 });
		const filename = `${rawSlug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "cover"}-${Date.now()}-${randomUUID().slice(0, 8)}.${format.ext}`;
		const targetPath = resolveSafeCoverPath(filename);
		if (!targetPath) return Response.json({ error: "Nama file tidak valid." }, { status: 400 });
		await mkdir(COVERS_UPLOAD_DIR, { recursive: true });
		await writeFile(targetPath, bytes);
		return Response.json({
			url: `/api/covers/${filename}`,
			size: bytes.byteLength,
			mime: format.mime
		});
	} catch (error) {
		console.error("[upload-cover] Unexpected error:", error);
		return Response.json({ error: "Terjadi kesalahan server saat menyimpan gambar cover." }, { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/upload-cover@_@ts
var page = () => upload_cover_exports;
export { page };
