import type { PublicClient } from '@/lib/api/clients';

const STORAGE_KEY = 'jano_client_session';

export type ClientSession = {
  client: PublicClient;
  form: {
    name: string;
    district: string;
    phone: string;
    consent: boolean;
  };
};

export const clientSession = {
  get(): ClientSession | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as ClientSession;
      if (!parsed?.client?.is_verified || !parsed?.client?.mobile_number) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  set(session: ClientSession) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  },

  clear() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },
};
