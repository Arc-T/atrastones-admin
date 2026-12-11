import { Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { formatNumber, formatToman } from '@/core/lib/format'
import { RowActions } from '@/shared/components/data-table'
import { useDeleteProduct } from '../products.hooks'
import type { Product } from '../products.types'

export function useProductColumns(): TableColumnsType<Product> {
  const navigate = useNavigate()
  const can = useCan()
  const { mutate: remove } = useDeleteProduct()

  return [
    { title: '#', dataIndex: 'id', width: 70, sorter: true },
    { title: 'عنوان', dataIndex: 'title', sorter: true },
    { title: 'دسته‌بندی', dataIndex: 'categoryId', render: (id: number) => <Tag>#{id}</Tag> },
    { title: 'تنوع‌ها', key: 'variants', render: (_, p) => formatNumber(p.itemVariants?.length) },
    { title: 'قیمت', key: 'price', render: (_, p) => formatToman(p.itemVariants?.[0]?.priceable?.total) },
    {
      title: 'تخفیف', key: 'discount',
      render: (_, p) => {
        const discount = p.itemVariants?.[0]?.priceable?.totalDiscountAmount
        return discount ? <Tag color="gold">{formatToman(discount)}</Tag> : '—'
      },
    },
    {
      title: 'عملیات',
      key: 'actions',
      width: 110,
      render: (_, item) => (
        <RowActions
          deleteTitle="محصول حذف شود؟"
          onEdit={can(PERMISSIONS.products.update) ? () => navigate({ to: '/products/$id/edit', params: { id: String(item.id) } }) : undefined}
          onDelete={can(PERMISSIONS.products.delete) ? () => remove(item.id) : undefined}
        />
      ),
    },
  ]
}
