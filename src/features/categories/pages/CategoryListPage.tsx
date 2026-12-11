import { useState } from 'react'
import { Segmented } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { DataTable, useTableState } from '@/shared/components/data-table'
import { CreateButton } from '@/shared/components/CreateButton'
import { PageHeader } from '@/shared/components/PageHeader'
import { useCategories } from '../categories.hooks'
import { useCategoryColumns } from '../components/use-category-columns'

type Scope = 'all' | 'parents'

export function CategoryListPage() {
  const navigate = useNavigate()
  const can = useCan()
  const [scope, setScope] = useState<Scope>('all')
  const state = useTableState()
  const query = useCategories({ ...state.params, name: state.search, onlyParents: scope === 'parents' || undefined })
  const columns = useCategoryColumns()

  const changeScope = (value: Scope) => {
    setScope(value)
    state.resetPage()
  }

  return (
    <>
      <PageHeader
        title="دسته‌بندی‌ها"
        actions={can(PERMISSIONS.categories.create) && <CreateButton label="دسته‌بندی جدید" onClick={() => navigate({ to: '/categories/create' })} />}
      />
      <DataTable
        query={query} columns={columns} state={state} searchPlaceholder="جستجوی نام دسته‌بندی"
        toolbar={<Segmented<Scope> value={scope} onChange={changeScope} options={[{ label: 'همه', value: 'all' }, { label: 'فقط والدها', value: 'parents' }]} />}
      />
    </>
  )
}
