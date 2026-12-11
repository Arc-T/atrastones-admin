import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { CreateButton } from '@/shared/components/CreateButton'
import { DataTable, useTableState } from '@/shared/components/data-table'
import { PageHeader } from '@/shared/components/PageHeader'
import { useProductColumns } from '../components/use-product-columns'
import { useProducts } from '../products.hooks'

export function ProductListPage() {
  const navigate = useNavigate()
  const can = useCan()
  const state = useTableState()
  const query = useProducts({ ...state.params, name: state.search })
  const columns = useProductColumns()

  return (
    <>
      <PageHeader
        title="محصولات"
        actions={can(PERMISSIONS.products.create) && <CreateButton label="محصول جدید" onClick={() => navigate({ to: '/products/create' })} />}
      />
      <DataTable query={query} columns={columns} state={state} searchPlaceholder="جستجوی محصول" />
    </>
  )
}
