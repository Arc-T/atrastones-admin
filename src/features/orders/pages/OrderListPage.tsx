import { DataTable, useTableState } from '@/shared/components/data-table'
import { PageHeader } from '@/shared/components/PageHeader'
import { useOrderColumns } from '../components/use-order-columns'
import { useOrders } from '../orders.hooks'

export function OrderListPage() {
  const state = useTableState({ defaultSort: 'createdAt,desc' })
  const query = useOrders(state.params)
  const columns = useOrderColumns()

  return (
    <>
      <PageHeader title="سفارش‌ها" subtitle="متد getAll سفارش‌ها در بک‌اند هنوز پیاده‌سازی نشده است." />
      <DataTable query={query} columns={columns} state={state} searchable={false} />
    </>
  )
}
