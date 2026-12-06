import path from "node:path";
import { t as getServerFirebaseConfig } from "./firebase-server-config_BtK8oXoa.mjs";
// src/lib/cover-storage.ts
var COVERS_UPLOAD_DIR = path.resolve(process.cwd(), "data", "uploads", "covers");
var MAX_COVER_UPLOAD_BYTES = 5242880;
var SAFE_COVER_FILENAME_RE = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/;
var BOOTSTRAP_ADMIN_EMAILS = /* @__PURE__ */ new Set(["mainkode4@gmail.com", "codeversetechno@gmail.com"]);
function detectImageFormat(bytes) {
	if (bytes.length < 12) return null;
	if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return {
		ext: "jpg",
		mime: "image/jpeg"
	};
	if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10) return {
		ext: "png",
		mime: "image/png"
	};
	if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return {
		ext: "webp",
		mime: "image/webp"
	};
	return null;
}
function resolveSafeCoverPath(filename) {
	if (!SAFE_COVER_FILENAME_RE.test(filename)) return null;
	const resolved = path.resolve(COVERS_UPLOAD_DIR, filename);
	if (!resolved.startsWith(COVERS_UPLOAD_DIR + path.sep)) return null;
	return resolved;
}
function mimeForCoverFilename(filename) {
	const lower = filename.toLowerCase();
	if (lower.endsWith(".png")) return "image/png";
	if (lower.endsWith(".webp")) return "image/webp";
	return "image/jpeg";
}
async function verifyFirebaseAdminToken(idToken) {
	const firebaseConfig = getServerFirebaseConfig();
	if (!firebaseConfig || !idToken || idToken.length > 8192) return null;
	const lookupRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ idToken })
	});
	if (!lookupRes.ok) return null;
	const user = (await lookupRes.json()).users?.[0];
	if (!user || user.disabled || !user.emailVerified || !user.localId || !user.email) return null;
	const normalizedEmail = user.email.toLowerCase();
	if (BOOTSTRAP_ADMIN_EMAILS.has(normalizedEmail)) return {
		uid: user.localId,
		email: user.email
	};
	if ((await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(user.localId)}`, { headers: { Authorization: `Bearer ${idToken}` } })).ok) return {
		uid: user.localId,
		email: user.email
	};
	return null;
}
export { resolveSafeCoverPath as a, mimeForCoverFilename as i, MAX_COVER_UPLOAD_BYTES as n, verifyFirebaseAdminToken as o, detectImageFormat as r, COVERS_UPLOAD_DIR as t };
