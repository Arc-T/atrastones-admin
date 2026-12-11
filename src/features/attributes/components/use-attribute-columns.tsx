import { Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { RowActions } from '@/shared/components/data-table'
import { ATTRIBUTE_TYPE_LABELS } from '../attributes.constants'
import { useDeleteAttribute } from '../attributes.hooks'
import type { Attribute } from '../attributes.types'

export function useAttributeColumns(): TableColumnsType<Attribute> {
  const navigate = useNavigate()
  const can = useCan()
  const { mutate: remove } = useDeleteAttribute()
  const perms = PERMISSIONS.attributes

  return [
    { title: '#', dataIndex: 'id', width: 70, sorter: true },
    { title: 'نام', dataIndex: 'name', sorter: true },
    { title: 'نوع', dataIndex: 'type', sorter: true, render: (type: Attribute['type']) => ATTRIBUTE_TYPE_LABELS[type] },
    { title: 'فیلتر', dataIndex: 'isFilterable', render: (on: boolean) => (on ? <Tag color="gold">فعال</Tag> : <Tag>غیرفعال</Tag>) },
    { title: 'دسته‌بندی', dataIndex: ['category', 'name'] },
    {
      title: 'عملیات', key: 'actions', width: 110,
      render: (_, attribute) => (
        <RowActions
          deleteTitle="این ویژگی حذف شود؟"
          onEdit={can(perms.update) ? () => navigate({ to: '/attributes/$id/edit', params: { id: String(attribute.id) } }) : undefined}
          onDelete={can(perms.delete) ? () => remove(attribute.id) : undefined}
        />
      ),
    },
  ]
}
