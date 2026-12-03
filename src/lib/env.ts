const apiUrl =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5026/api/v1';

export const env = {
  apiUrl,
} as const;
