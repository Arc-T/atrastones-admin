import { Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { formatDate } from '@/core/lib/format'
import { RowActions } from '@/shared/components/data-table'
import { useDeleteCategory } from '../categories.hooks'
import type { Category } from '../categories.types'

export function useCategoryColumns(): TableColumnsType<Category> {
  const navigate = useNavigate()
  const can = useCan()
  const { mutate: remove } = useDeleteCategory()
  const perms = PERMISSIONS.categories

  return [
    { title: '#', dataIndex: 'id', width: 70, sorter: true },
    { title: 'نام', dataIndex: 'name', sorter: true },
    { title: 'آدرس', dataIndex: 'url', render: (url: string) => <span dir="ltr">{url}</span> },
    { title: 'سطح', dataIndex: 'parentId', render: (parentId) => (parentId ? <Tag>زیرمجموعه</Tag> : <Tag color="gold">والد</Tag>) },
    { title: 'ترتیب', dataIndex: 'displayOrder', width: 90, sorter: true },
    { title: 'ایجاد', dataIndex: 'createdAt', sorter: true, render: formatDate },
    {
      title: 'عملیات', key: 'actions', width: 110,
      render: (_, category) => (
        <RowActions
          deleteTitle="این دسته‌بندی حذف شود؟"
          onEdit={can(perms.update) ? () => navigate({ to: '/categories/$id/edit', params: { id: String(category.id) } }) : undefined}
          onDelete={can(perms.delete) ? () => remove(category.id) : undefined}
        />
      ),
    },
  ]
}
