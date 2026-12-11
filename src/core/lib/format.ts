const LOCALE = 'fa-IR'

export const formatNumber = (n?: number | null) => (n == null ? '—' : n.toLocaleString(LOCALE))
export const formatToman = (n?: number | null) => (n == null ? '—' : `${formatNumber(n)} تومان`)
export const formatDate = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso)) : '—'
export const formatBytes = (bytes: number) =>
  bytes > 1_048_576 ? `${(bytes / 1_048_576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
