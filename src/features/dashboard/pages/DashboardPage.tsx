import { useAuthStore } from '@/core/auth/auth.store'
import { getDisplayName } from '@/core/auth/jwt'
import { PageHeader } from '@/shared/components/PageHeader'
import { RecentOrders } from '../components/RecentOrders'
import { SalesChart } from '../components/SalesChart'
import { StatCards } from '../components/StatCards'

export function DashboardPage() {
  const displayName = useAuthStore((s) => getDisplayName(s.claims))

  return (
    <>
      <PageHeader title={`سلام، ${displayName ?? 'مدیر'}`} subtitle="به پنل مدیریت آترا استونز خوش آمدی" />
      <StatCards />
      <div className="dash-grid">
        <SalesChart />
        <RecentOrders />
      </div>
    </>
  )
}
