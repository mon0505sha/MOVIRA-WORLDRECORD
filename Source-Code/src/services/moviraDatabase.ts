/**
 * Movira Local Relational Database (IndexedDB + localStorage fallback)
 * Stores users, progress, community posts, and live-fetched YouTube/music metadata.
 */

export type MoviraTableName = 'users' | 'progress' | 'community_posts' | 'media_cache';

const DB_NAME = 'movira_academy_db';
const DB_VERSION = 1;
const TABLES: MoviraTableName[] = ['users', 'progress', 'community_posts', 'media_cache'];
const FALLBACK_PREFIX = 'movira_idb_fallback_';
const memoryFallback: Record<string, string> = {};

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const table of TABLES) {
        if (!db.objectStoreNames.contains(table)) {
          db.createObjectStore(table, { keyPath: 'id' });
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open IndexedDB'));
  });
}

function readFallback<T>(table: MoviraTableName): Record<string, T> {
  const key = `${FALLBACK_PREFIX}${table}`;
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function') {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as Record<string, T>) : {};
    }
  } catch {
    // fall through to memoryFallback
  }
  const raw = memoryFallback[key];
  return raw ? (JSON.parse(raw) as Record<string, T>) : {};
}

function writeFallback<T>(table: MoviraTableName, map: Record<string, T>): void {
  const key = `${FALLBACK_PREFIX}${table}`;
  const serialized = JSON.stringify(map);
  memoryFallback[key] = serialized;
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
      localStorage.setItem(key, serialized);
    }
  } catch {
    // ignore storage quota / Node localStorage errors
  }
}

export async function dbPutRecord<T extends { id: string }>(
  table: MoviraTableName,
  record: T,
): Promise<void> {
  const fallback = readFallback<T>(table);
  fallback[record.id] = record;
  writeFallback(table, fallback);

  if (!hasIndexedDB()) return;
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(table, 'readwrite');
      tx.objectStore(table).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('IndexedDB write failed'));
    });
    db.close();
  } catch {
    // fallback already saved in localStorage
  }
}

export async function dbGetRecord<T extends { id: string }>(
  table: MoviraTableName,
  id: string,
): Promise<T | null> {
  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      const result = await new Promise<T | null>((resolve, reject) => {
        const tx = db.transaction(table, 'readonly');
        const req = tx.objectStore(table).get(id);
        req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
        req.onerror = () => reject(req.error ?? new Error('IndexedDB read failed'));
      });
      db.close();
      if (result) return result;
    } catch {
      // fall through to localStorage
    }
  }
  const fallback = readFallback<T>(table);
  return fallback[id] ?? null;
}

export async function dbGetAllRecords<T extends { id: string }>(
  table: MoviraTableName,
): Promise<T[]> {
  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      const result = await new Promise<T[]>((resolve, reject) => {
        const tx = db.transaction(table, 'readonly');
        const req = tx.objectStore(table).getAll();
        req.onsuccess = () => resolve((req.result as T[]) ?? []);
        req.onerror = () => reject(req.error ?? new Error('IndexedDB getAll failed'));
      });
      db.close();
      if (result.length > 0) return result;
    } catch {
      // fall through to localStorage
    }
  }
  return Object.values(readFallback<T>(table));
}
