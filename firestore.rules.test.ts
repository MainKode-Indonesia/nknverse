// Firestore Rules Verification Specification for NKNVERSE
// Covers adversarial "Dirty Dozen" payloads defined in security_spec.md.

export interface DirtyDozenCase {
  id: number;
  description: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid?: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const dirtyDozenCases: DirtyDozenCase[] = [
  {
    id: 1,
    description: 'Unauthenticated create on /projects or /creatorProfile',
    operation: 'create',
    path: '/creatorProfile/main',
    auth: null,
    payload: { displayName: 'Spoof Creator' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    description: 'Unauthenticated get on draft article',
    operation: 'get',
    path: '/articles/draft-post',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    description: 'Unfiltered list query on /projects or /admins collection',
    operation: 'list',
    path: '/admins',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    description: 'Unverified email spoofing admin email on game create',
    operation: 'create',
    path: '/games/spoof-game',
    auth: { uid: 'attacker-1', email: 'mainkode4@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    description: 'Self-assigned admin role escalation in /admins',
    operation: 'create',
    path: '/admins/attacker-1',
    auth: { uid: 'attacker-1', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    description: 'Shadow field injection on /creatorProfile/new-creator create',
    operation: 'create',
    path: '/creatorProfile/new-creator',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { displayName: 'Creator', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    description: 'Author UID spoofing on /articles create',
    operation: 'create',
    path: '/articles/spoof-author',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { slug: 'spoof-author', authorId: 'someone-else' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    description: 'Client-forged createdAt timestamp on game create',
    operation: 'create',
    path: '/games/fake-time',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { slug: 'fake-time', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    description: 'Mutating immutable createdAt/authorId on /games update',
    operation: 'update',
    path: '/games/cyber-quest',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { authorId: 'other-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    description: 'Oversized or non-string tags array on article update',
    operation: 'update',
    path: '/articles/hello-world',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    payload: { tags: [123] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    description: 'Invalid path characters on /creatorProfile create (ID poisoning)',
    operation: 'create',
    path: '/creatorProfile/invalid id!',
    auth: { uid: 'admin-1', email: 'mainkode4@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    description: 'Non-admin delete on /creatorProfile/main',
    operation: 'delete',
    path: '/creatorProfile/main',
    auth: { uid: 'user-2', email: 'user@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
