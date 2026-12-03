import {
  getFreshCachedData,
  getStaleCachedData,
  writeApiCache,
} from '@/lib/api/cache';
import { env } from '@/lib/env';

type ApiEnvelope<T> = {
  statusCode?: number;
  success?: boolean;
  message?: string | null;
  data?: T;
  meta?: Record<string, unknown>;
  errorMessages?: Array<{ path?: string; message?: string }>;
};

type RequestOptions = Omit<RequestInit, 'body' | 'cache'> & {
  body?: unknown;
  cache?: boolean;
};

const isGetRequest = (options: RequestOptions) => {
  const method = (options.method || 'GET').toUpperCase();
  return method === 'GET' && options.body === undefined;
};

async function parseJsonSafe(response: Response) {
  return (await response.json().catch(() => ({}))) as ApiEnvelope<unknown>;
}

function envelopeErrorMessage(json: ApiEnvelope<unknown>, fallback: string) {
  return json.errorMessages?.[0]?.message || json.message || fallback;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, headers, cache: cacheOpt, ...rest } = options;
  const useCache = cacheOpt !== false && isGetRequest(options);

  if (useCache) {
    const fresh = getFreshCachedData<T>(path);
    if (fresh !== null) return fresh;
  }

  try {
    const response = await fetch(`${env.apiUrl}${path}`, {
      ...rest,
      headers: {
        'Content-Type': 'application/json',
        ...(headers || {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    const json = (await parseJsonSafe(response)) as ApiEnvelope<T>;

    if (!response.ok || json.success === false) {
      throw new Error(envelopeErrorMessage(json, 'Request failed'));
    }

    const data = json.data as T;
    if (useCache) writeApiCache(path, data);
    return data;
  } catch (error) {
    if (useCache) {
      const stale = getStaleCachedData<T>(path);
      if (stale !== null) return stale;
    }
    throw error;
  }
}

export async function apiUpload<T>(
  path: string,
  formData: FormData,
  options: {
    timeoutMs?: number;
    onProgress?: (percent: number) => void;
  } = {}
): Promise<T> {
  const url = `${env.apiUrl}${path}`;
  const timeoutMs = options.timeoutMs ?? 30 * 60 * 1000;

  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url);
    xhr.timeout = timeoutMs;
    xhr.withCredentials = false;

    xhr.upload.onprogress = (event) => {
      if (!options.onProgress || !event.lengthComputable) return;
      options.onProgress(Math.round((event.loaded / event.total) * 100));
    };

    xhr.onload = () => {
      let json: ApiEnvelope<T> = {};
      try {
        json = JSON.parse(xhr.responseText || '{}') as ApiEnvelope<T>;
      } catch {
        // non-JSON
      }

      if (xhr.status >= 200 && xhr.status < 300 && json.success !== false) {
        resolve(json.data as T);
        return;
      }

      if (xhr.status === 413) {
        reject(
          new Error(
            'ফাইলটি সার্ভারের অনুমোদিত সাইজের বেশি (nginx client_max_body_size বাড়ান)।'
          )
        );
        return;
      }

      reject(
        new Error(
          envelopeErrorMessage(
            json,
            xhr.status ? `Upload failed (${xhr.status})` : 'Upload failed'
          )
        )
      );
    };

    xhr.onerror = () => {
      reject(
        new Error(
          `আপলোড সংযোগ ব্যর্থ (${url})। API চালু আছে কি না, CORS, এবং nginx client_max_body_size / proxy timeout চেক করুন।`
        )
      );
    };

    xhr.ontimeout = () => {
      reject(
        new Error(
          'আপলোড timeout হয়েছে। ছোট ফাইল দিয়ে চেষ্টা করুন বা সার্ভার proxy_read_timeout বাড়ান।'
        )
      );
    };

    xhr.send(formData);
  });
}
