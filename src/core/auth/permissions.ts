import { useAuthStore } from './auth.store'

/** Backend authority names. The server still enforces them; the UI only hides what a user can't use. */
export const PERMISSIONS = {
  tags: { create: 'CREATE_TAG', update: 'UPDATE_TAG', delete: 'DELETE_TAG' },
  categories: { create: 'CREATE_CATEGORY', update: 'UPDATE_CATEGORY', delete: 'DELETE_CATEGORY' },
  attributes: { create: 'CREATE_ATTRIBUTE', update: 'UPDATE_ATTRIBUTE', delete: 'DELETE_ATTRIBUTE' },
  products: { create: 'CREATE_PRODUCT', update: 'UPDATE_PRODUCT', delete: 'DELETE_PRODUCT' },
  media: { create: 'CREATE_MEDIA', update: 'UPDATE_MEDIA', delete: 'DELETE_MEDIA' },
} as const

const SUPER_ADMIN = 'ROLE_SUPER_ADMIN'

export function useCan() {
  const authorities = useAuthStore((s) => s.claims?.scp ?? [])
  return (permission: string) => authorities.includes(SUPER_ADMIN) || authorities.includes(permission)
}
