import axios from 'axios'
import { env } from '@/core/config/env'
import { useAuthStore } from '@/core/auth/auth.store'
import { ApiError } from './api-error'

export const http = axios.create({
  baseURL: env.apiUrl,
  timeout: env.requestTimeoutMs,
  headers: { 'Accept-Language': 'fa-IR' },
})

let unauthorizedHandler: () => void = () => {}
/** Registered once at startup so this module stays free of router imports. */
export const onUnauthorized = (handler: () => void) => {
  unauthorizedHandler = handler
}

http.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = ApiError.from(error)
    // A 401 while holding a token means it expired. Without one it's just a failed login.
    if (apiError.status === 401 && useAuthStore.getState().token) {
      useAuthStore.getState().logout()
      unauthorizedHandler()
    }
    return Promise.reject(apiError)
  },
)
