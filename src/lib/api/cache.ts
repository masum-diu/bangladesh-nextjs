const CACHE_PREFIX = 'kb:cache:v1:';
const SETTINGS_TTL_MS = 5 * 60 * 1000;

type CacheEntry<T> = {
  data: T;
  fetchedAt: number;
};

const isBrowser = () => typeof window !== 'undefined' && !!window.localStorage;

export const cacheKeyForPath = (path: string) => `${CACHE_PREFIX}${path}`;

export const ttlForPath = (_path: string) => {
  void _path;
  return SETTINGS_TTL_MS;
};

export const readApiCache = <T>(path: string): CacheEntry<T> | null => {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(cacheKeyForPath(path));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    if (!parsed || typeof parsed.fetchedAt !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
};

export const writeApiCache = <T>(path: string, data: T) => {
  if (!isBrowser()) return;
  try {
    const entry: CacheEntry<T> = { data, fetchedAt: Date.now() };
    window.localStorage.setItem(cacheKeyForPath(path), JSON.stringify(entry));
  } catch {
    // quota / private mode
  }
};

export const isCacheFresh = (fetchedAt: number, path: string) =>
  Date.now() - fetchedAt < ttlForPath(path);

export const getFreshCachedData = <T>(path: string): T | null => {
  const entry = readApiCache<T>(path);
  if (!entry) return null;
  if (!isCacheFresh(entry.fetchedAt, path)) return null;
  return entry.data;
};

export const getStaleCachedData = <T>(path: string): T | null => {
  const entry = readApiCache<T>(path);
  return entry?.data ?? null;
};
