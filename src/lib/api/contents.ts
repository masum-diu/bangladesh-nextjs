import { apiUpload } from '@/lib/api/http';

export type CreateContentResult = {
  id: number;
  status: string;
};

export const contentsApi = {
  upload: (
    formData: FormData,
    options?: { onProgress?: (percent: number) => void }
  ) => apiUpload<CreateContentResult>('/contents', formData, options),
};
