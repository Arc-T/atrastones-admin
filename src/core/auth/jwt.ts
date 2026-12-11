export interface JwtClaims {
  sub: string
  firstName?: string
  lastName?: string
  scp?: string[]
  exp?: number
}

export function decodeJwt(token: string): JwtClaims | null {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const bytes = Uint8Array.from(atob(payload), (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return null
  }
}

export const getDisplayName = (claims: JwtClaims | null): string | undefined => {
  const fullName = [claims?.firstName, claims?.lastName].filter(Boolean).join(' ').trim()
  return fullName || claims?.sub
}

export const isExpired = (claims: JwtClaims | null) => !claims?.exp || claims.exp * 1000 <= Date.now()
