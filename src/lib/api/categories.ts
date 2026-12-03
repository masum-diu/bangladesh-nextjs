import { apiRequest } from '@/lib/api/http';

export type Category = {
  id: number;
  name: string;
  slug: string | null;
};

export const categoriesApi = {
  listAll: async () => {
    const data = await apiRequest<Category[]>(
      '/categories?limit=100&sortBy=name&sortOrder=asc'
    );
    return data || [];
  },
};
