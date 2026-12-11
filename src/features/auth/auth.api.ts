import { http } from '@/core/api/http-client'

export interface LoginRequest {
  username: string
  password: string
  rememberMe: boolean
}

export const authApi = {
  login: (body: LoginRequest) => http.post<{ token: string }>('/authentication', body).then((r) => r.data.token),
}
