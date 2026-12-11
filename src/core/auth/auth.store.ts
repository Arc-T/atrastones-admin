import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { decodeJwt, isExpired, type JwtClaims } from './jwt'

interface AuthState {
  token: string | null
  claims: JwtClaims | null
  login: (token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      claims: null,
      login: (token) => set({ token, claims: decodeJwt(token) }),
      logout: () => set({ token: null, claims: null }),
    }),
    { name: 'atra-auth' },
  ),
)

/** For route guards and non-React code. */
export const isAuthenticated = () => {
  const { token, claims } = useAuthStore.getState()
  return !!token && !isExpired(claims)
}
