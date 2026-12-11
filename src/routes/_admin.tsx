import { createFileRoute, redirect } from '@tanstack/react-router'
import { isAuthenticated } from '@/core/auth/auth.store'
import { AdminLayout } from '@/shared/layouts/AdminLayout'

// Every route below `_admin/` requires a valid session.
export const Route = createFileRoute('/_admin')({
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: '/login' })
  },
  component: AdminLayout,
})
