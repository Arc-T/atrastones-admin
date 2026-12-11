import { createFileRoute, redirect } from '@tanstack/react-router'
import { isAuthenticated } from '@/core/auth/auth.store'
import { LoginPage } from '@/features/auth'

export const Route = createFileRoute('/login')({
  beforeLoad: () => {
    if (isAuthenticated()) throw redirect({ to: '/' })
  },
  component: LoginPage,
})
