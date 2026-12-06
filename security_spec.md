# Firestore Security Specification (NKNVERSE)

## 1. Data Invariants
- **Published Visibility**: Unauthenticated visitors may only read (`get` and `list`) documents in `/projects`, `/articles`, and `/games` whose `status == 'published'`. Draft documents (`status == 'draft'`) are strictly inaccessible to the public.
- **Public Creator Profile**: Only `/creatorProfile/main` is publicly readable (`get` only, `list` denied). Writes are restricted exclusively to verified administrators.
- **Verified Admin Authority**: Only verified administrators (`request.auth != null && request.auth.token.email_verified == true` and either registered in `/admins/{uid}` or matching the bootstrap admin emails `mainkode4@gmail.com` / `codeversetechno@gmail.com`) may create, update, or delete `/projects`, `/articles`, `/games`, and `/creatorProfile`.
- **Identity & Timestamp Integrity**: Every project, article, game, and creator profile document must record `authorId == request.auth.uid` on creation, preserve `authorId` and `createdAt` immutably on updates, and enforce server timestamps (`request.time`) on `createdAt` (create) and `updatedAt` (create & update).
- **Path & Payload Bounds**: Document IDs must match `^[a-zA-Z0-9_\-]+$` (max 128 chars), strings must satisfy bounded lengths (`content <= 25000`, `bio <= 3000`, `description <= 2000`, `excerpt <= 320`, `title <= 140`, `posterUrl/bannerUrl <= 1000`, `steamUrl/downloadUrl/playUrl <= 500`, `developer/publisher <= 200`, `releaseDate <= 100`, `minOs..recStorage <= 400`), `technologies` is capped at 15 string entries, `screenshots` at 8, `highlights` at 10, `genres` is capped at 8 string entries, `tags` is capped at 10 string entries, `skills` at 20, `interests` at 12, `readingTimeMinutes` is bounded between 1 and 120, and unknown shadow keys are rejected via `hasAll` / `hasOnly` / `affectedKeys().hasOnly(...)`.

## 2. "Dirty Dozen" Adversarial Payloads (Must Return `PERMISSION_DENIED`)
1. Unauthenticated `create` on `/projects/evil-proj` or `/games/evil-game` or `/creatorProfile/main`.
2. Unauthenticated `get` on a `status: 'draft'` project, article, or game document.
3. Unauthenticated `list` on `/projects`, `/articles`, `/games`, or any `list` on `/creatorProfile`.
4. Authenticated user with `email_verified: false` spoofing the admin email attempting `create` on `/games/spoof-game`.
5. Non-admin authenticated user attempting `create` on `/admins/{uid}` (self-assigned role escalation).
6. Admin `create` on `/games/shadow-game` or `/creatorProfile/main` containing an unexpected shadow field (`isAdmin: true`).
7. Admin `create` on `/games/bad-uid` setting `authorId` to another user's UID.
8. Admin `create` on `/games/fake-time` passing a client-forged `createdAt` != `request.time`.
9. Admin `update` on `/games/cyber-quest` mutating immutable `createdAt`, `slug`, or `authorId`.
10. Admin `update` on `/articles/hello-world` setting `tags` to an oversized list (>10 items) or non-string first element, or setting `readingTimeMinutes` outside 1..120.
11. Admin `create` on `/games/invalid-slug!` or `/creatorProfile/arbitrary-id` with invalid path characters or disallowed profile ID.
12. Non-admin authenticated user attempting `delete` on `/projects/lokaraya`, `/articles/hello-world`, `/games/cyber-quest`, or `/creatorProfile/main`.
