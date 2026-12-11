import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { DataTable, useTableState } from '@/shared/components/data-table'
import { CreateButton } from '@/shared/components/CreateButton'
import { PageHeader } from '@/shared/components/PageHeader'
import { useAttributes } from '../attributes.hooks'
import { useAttributeColumns } from '../components/use-attribute-columns'

export function AttributeListPage() {
  const navigate = useNavigate()
  const can = useCan()
  const state = useTableState()
  const query = useAttributes({ ...state.params, name: state.search })
  const columns = useAttributeColumns()

  return (
    <>
      <PageHeader
        title="ویژگی‌ها"
        actions={can(PERMISSIONS.attributes.create) && <CreateButton label="ویژگی جدید" onClick={() => navigate({ to: '/attributes/create' })} />}
      />
      <DataTable query={query} columns={columns} state={state} searchPlaceholder="جستجوی نام ویژگی" />
    </>
  )
}
