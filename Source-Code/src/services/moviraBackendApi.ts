import { dbGetRecord, dbPutRecord } from './moviraDatabase';

export interface YouTubeOEmbedInfo {
  id: string;
  title: string;
  authorName: string;
  thumbnailUrl: string;
  fetchedAt: string;
}

const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
const API_BASE_URL =
  typeof metaEnv?.VITE_API_BASE_URL === 'string'
    ? metaEnv.VITE_API_BASE_URL.replace(/\/+$/, '')
    : '';

/**
 * Fetches live YouTube oEmbed metadata for a video/music ID and caches it in IndexedDB.
 */
export async function fetchLiveYouTubeMetadata(
  youtubeId: string,
): Promise<YouTubeOEmbedInfo | null> {
  const cached = await dbGetRecord<YouTubeOEmbedInfo>('media_cache', youtubeId);
  if (cached) return cached;

  if (typeof fetch !== 'function') return null;

  try {
    const targetUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      `https://www.youtube.com/watch?v=${youtubeId}`,
    )}&format=json`;
    const res = await fetch(targetUrl);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    };
    const record: YouTubeOEmbedInfo = {
      id: youtubeId,
      title: data.title ?? 'Folk Dance Tutorial',
      authorName: data.author_name ?? 'Movira Folk Archive',
      thumbnailUrl: data.thumbnail_url ?? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
      fetchedAt: new Date().toISOString(),
    };
    await dbPutRecord('media_cache', record);
    return record;
  } catch {
    return null;
  }
}

/**
 * Persists a snapshot of user progress or session data to IndexedDB and optional REST backend.
 */
export async function syncRecordToBackend<T extends { id: string }>(
  table: 'users' | 'progress' | 'community_posts',
  record: T,
): Promise<{ ok: boolean; syncedRemote: boolean }> {
  await dbPutRecord(table, record);

  if (!API_BASE_URL || typeof fetch !== 'function') {
    return { ok: true, syncedRemote: false };
  }

  try {
    const res = await fetch(`${API_BASE_URL}/api/${table}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    return { ok: true, syncedRemote: res.ok };
  } catch {
    return { ok: true, syncedRemote: false };
  }
}
