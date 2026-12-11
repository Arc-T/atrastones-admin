import { useMutation } from '@tanstack/react-query'
import { useAuthStore } from '@/core/auth/auth.store'
import { authApi } from './auth.api'

export function useLogin() {
  const login = useAuthStore((s) => s.login)
  return useMutation({ mutationFn: authApi.login, onSuccess: login })
}
