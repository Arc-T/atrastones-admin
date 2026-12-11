export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? '/api',
  requestTimeoutMs: 15_000,
} as const
