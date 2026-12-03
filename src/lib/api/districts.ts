import { apiRequest } from '@/lib/api/http';

export type District = {
  id: number;
  name: string;
  name_bn: string;
  slug: string | null;
};

const DISTRICT_BN_ALIASES: Record<string, string> = {
  মুন্সীগঞ্জ: 'মুন্সিগঞ্জ',
  নেত্রকোনা: 'নেত্রকোণা',
};

export const districtsApi = {
  listAll: async (): Promise<District[]> => {
    const response = await apiRequest<District[]>(
      '/districts?limit=100&sortBy=name&sortOrder=asc'
    );
    return response || [];
  },

  resolveId: (districts: District[], banglaName: string): number | null => {
    const exact = districts.find((d) => d.name_bn === banglaName);
    if (exact) return exact.id;

    const alias = DISTRICT_BN_ALIASES[banglaName];
    if (alias) {
      const aliased = districts.find((d) => d.name_bn === alias);
      if (aliased) return aliased.id;
    }

    return null;
  },
};
