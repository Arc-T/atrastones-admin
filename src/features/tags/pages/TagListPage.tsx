import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { DataTable, useTableState } from '@/shared/components/data-table'
import { CreateButton } from '@/shared/components/CreateButton'
import { PageHeader } from '@/shared/components/PageHeader'
import { useTags } from '../tags.hooks'
import { useTagColumns } from '../components/use-tag-columns'

export function TagListPage() {
  const navigate = useNavigate()
  const can = useCan()
  const state = useTableState()
  const query = useTags({ ...state.params, name: state.search })
  const columns = useTagColumns()

  return (
    <>
      <PageHeader
        title="برچسب‌ها"
        actions={can(PERMISSIONS.tags.create) && <CreateButton label="برچسب جدید" onClick={() => navigate({ to: '/tags/create' })} />}
      />
      <DataTable query={query} columns={columns} state={state} searchPlaceholder="جستجوی نام برچسب" />
    </>
  )
}
