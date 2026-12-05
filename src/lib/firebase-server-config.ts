import fs from 'node:fs';
import path from 'node:path';
import type { FirebaseClientConfig } from './firebase-config';

function parseDotEnvFile(envPath: string): Record<string, string> {
  const result: Record<string, string> = {};
  try {
    if (!fs.existsSync(envPath)) return result;
    const raw = fs.readFileSync(envPath, 'utf-8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      result[key] = val;
    }
  } catch {
    // Ignore unreadable .env
  }
  return result;
}

export function getServerFirebaseConfig(): FirebaseClientConfig | null {
  let fileConfig: Partial<FirebaseClientConfig> = {};

  const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  try {
    if (fs.existsSync(configPath)) {
      const raw = fs.readFileSync(configPath, 'utf-8');
      fileConfig = JSON.parse(raw) as Partial<FirebaseClientConfig>;
    }
  } catch {
    // Fallback to environment variables
  }

  const dotenv = parseDotEnvFile(path.resolve(process.cwd(), '.env'));
  const readEnv = (key: string): string =>
    (process.env[key] || dotenv[key] || '').trim();

  const apiKey = (fileConfig.apiKey || readEnv('PUBLIC_FIREBASE_API_KEY')).trim();
  const authDomain = (
    fileConfig.authDomain || readEnv('PUBLIC_FIREBASE_AUTH_DOMAIN')
  ).trim();
  const projectId = (
    fileConfig.projectId || readEnv('PUBLIC_FIREBASE_PROJECT_ID')
  ).trim();
  const storageBucket = (
    fileConfig.storageBucket || readEnv('PUBLIC_FIREBASE_STORAGE_BUCKET')
  ).trim();
  const messagingSenderId = (
    fileConfig.messagingSenderId ||
    readEnv('PUBLIC_FIREBASE_MESSAGING_SENDER_ID')
  ).trim();
  const appId = (fileConfig.appId || readEnv('PUBLIC_FIREBASE_APP_ID')).trim();
  const firestoreDatabaseId = (
    fileConfig.firestoreDatabaseId ||
    readEnv('PUBLIC_FIREBASE_DATABASE_ID') ||
    '(default)'
  ).trim();

  if (!apiKey || !projectId || !appId) {
    return null;
  }

  return {
    apiKey,
    authDomain: authDomain || `${projectId}.firebaseapp.com`,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    firestoreDatabaseId: firestoreDatabaseId || '(default)',
  };
}
