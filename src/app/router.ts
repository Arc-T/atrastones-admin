import { createRouter } from '@tanstack/react-router'
import { onUnauthorized } from '@/core/api/http-client'
import { routeTree } from '@/routeTree.gen'

export const router = createRouter({ routeTree, defaultPreload: 'intent' })

// An expired session anywhere in the app sends the user back to the login page.
onUnauthorized(() => router.navigate({ to: '/login' }))

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
