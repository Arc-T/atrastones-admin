import type { TableColumnsType } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { RowActions } from '@/shared/components/data-table'
import { useDeleteTag } from '../tags.hooks'
import type { Tag } from '../tags.types'

export function useTagColumns(): TableColumnsType<Tag> {
  const navigate = useNavigate()
  const can = useCan()
  const { mutate: remove } = useDeleteTag()
  const perms = PERMISSIONS.tags

  return [
    { title: '#', dataIndex: 'id', width: 80, sorter: true },
    { title: 'نام', dataIndex: 'name', sorter: true },
    {
      title: 'عملیات', key: 'actions', width: 110,
      render: (_, tag) => (
        <RowActions
          deleteTitle="این برچسب حذف شود؟"
          onEdit={can(perms.update) ? () => navigate({ to: '/tags/$id/edit', params: { id: String(tag.id) } }) : undefined}
          onDelete={can(perms.delete) ? () => remove(tag.id) : undefined}
        />
      ),
    },
  ]
}
