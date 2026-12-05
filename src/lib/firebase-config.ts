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
// is gitignored on a fresh server clone and env vars are used instead.
const configModules = import.meta.glob<GlobConfigModule>(
  '/firebase-applet-config.json',
  { eager: true },
);

const loadedModule = configModules['/firebase-applet-config.json'];
const fileConfig: Partial<FirebaseClientConfig> =
  loadedModule && 'default' in loadedModule && loadedModule.default
    ? loadedModule.default
    : (loadedModule as Partial<FirebaseClientConfig> | undefined) ?? {};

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

const apiKey = fileConfig.apiKey || readEnv('PUBLIC_FIREBASE_API_KEY');
const authDomain =
  fileConfig.authDomain || readEnv('PUBLIC_FIREBASE_AUTH_DOMAIN');
const projectId = fileConfig.projectId || readEnv('PUBLIC_FIREBASE_PROJECT_ID');
const storageBucket =
  fileConfig.storageBucket || readEnv('PUBLIC_FIREBASE_STORAGE_BUCKET');
const messagingSenderId =
  fileConfig.messagingSenderId ||
  readEnv('PUBLIC_FIREBASE_MESSAGING_SENDER_ID');
const appId = fileConfig.appId || readEnv('PUBLIC_FIREBASE_APP_ID');
const firestoreDatabaseId =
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
