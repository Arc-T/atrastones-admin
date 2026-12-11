// The backend has no statistics endpoints yet, so the dashboard renders sample data.
// Replace these with query hooks once /dashboard endpoints exist.
export const SAMPLE_STATS = [
  { key: 'revenue', title: 'درآمد کل', value: 34_520_000, money: true, delta: '۱۲٪' },
  { key: 'orders', title: 'سفارش‌های امروز', value: 28, delta: '۸٪' },
  { key: 'users', title: 'کاربران جدید', value: 15, delta: '۲۵٪' },
  { key: 'products', title: 'محصولات فعال', value: 124, delta: '۵٪' },
] as const

export const SAMPLE_SALES = [5, 7, 6, 9, 12, 10, 14, 13, 17, 23].map((m, i) => ({
  day: `${i + 2} مهر`,
  total: m * 1_000_000,
}))

export const SAMPLE_ORDERS = [
  { id: 1024, customer: 'علی رضایی', amount: 1_290_000, status: 'processing' },
  { id: 1023, customer: 'سارا محمدی', amount: 890_000, status: 'shipped' },
  { id: 1022, customer: 'حسین کاظمی', amount: 2_490_000, status: 'paid' },
] as const
