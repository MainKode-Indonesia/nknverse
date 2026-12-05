export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  firestoreDatabaseId: string;
}

type GlobConfigModule =
  | { default?: Partial<FirebaseClientConfig> }
  | Partial<FirebaseClientConfig>;

// Optional build-time load: avoids [UNRESOLVED_IMPORT] if firebase-applet-config.json
// is gitignored on a fresh server clone and runtime config or env vars are used instead.
const configModules = import.meta.glob<GlobConfigModule>(
  '/firebase-applet-config.json',
  { eager: true },
);

const loadedModule = configModules['/firebase-applet-config.json'];
const fileConfig: Partial<FirebaseClientConfig> =
  loadedModule && 'default' in loadedModule && loadedModule.default
    ? loadedModule.default
    : (loadedModule as Partial<FirebaseClientConfig> | undefined) ?? {};

function readBrowserMetaConfig(): Partial<FirebaseClientConfig> {
  if (typeof document === 'undefined') return {};
  try {
    const meta = document.querySelector('meta[name="nkn-firebase-config"]');
    const raw = meta?.getAttribute('content');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<FirebaseClientConfig>;
    if (parsed && typeof parsed === 'object') {
      return parsed;
    }
  } catch {
    // Ignore malformed runtime meta tag
  }
  return {};
}

function readEnv(key: string): string {
  const fromImportMeta = (import.meta.env as Record<string, string | undefined>)[
    key
  ];
  if (typeof fromImportMeta === 'string' && fromImportMeta.trim()) {
    return fromImportMeta.trim();
  }
  if (typeof process !== 'undefined' && process.env?.[key]) {
    return String(process.env[key]).trim();
  }
  return '';
}

const runtimeMetaConfig = readBrowserMetaConfig();

const apiKey =
  runtimeMetaConfig.apiKey ||
  fileConfig.apiKey ||
  readEnv('PUBLIC_FIREBASE_API_KEY');
const authDomain =
  runtimeMetaConfig.authDomain ||
  fileConfig.authDomain ||
  readEnv('PUBLIC_FIREBASE_AUTH_DOMAIN');
const projectId =
  runtimeMetaConfig.projectId ||
  fileConfig.projectId ||
  readEnv('PUBLIC_FIREBASE_PROJECT_ID');
const storageBucket =
  runtimeMetaConfig.storageBucket ||
  fileConfig.storageBucket ||
  readEnv('PUBLIC_FIREBASE_STORAGE_BUCKET');
const messagingSenderId =
  runtimeMetaConfig.messagingSenderId ||
  fileConfig.messagingSenderId ||
  readEnv('PUBLIC_FIREBASE_MESSAGING_SENDER_ID');
const appId =
  runtimeMetaConfig.appId ||
  fileConfig.appId ||
  readEnv('PUBLIC_FIREBASE_APP_ID');
const firestoreDatabaseId =
  runtimeMetaConfig.firestoreDatabaseId ||
  fileConfig.firestoreDatabaseId ||
  readEnv('PUBLIC_FIREBASE_DATABASE_ID') ||
  '(default)';

export const isFirebaseConfigured = Boolean(apiKey && projectId && appId);

export const firebaseConfig: FirebaseClientConfig = {
  apiKey: apiKey || 'unconfigured',
  authDomain: authDomain || 'unconfigured.firebaseapp.com',
  projectId: projectId || 'unconfigured',
  storageBucket: storageBucket || '',
  messagingSenderId: messagingSenderId || '',
  appId: appId || '1:000000000000:web:unconfigured',
  firestoreDatabaseId,
};
