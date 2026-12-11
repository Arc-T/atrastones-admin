import { Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { formatDate, formatToman } from '@/core/lib/format'
import type { Order, OrderStatusType } from '../orders.types'

const STATUS_LABELS: Record<OrderStatusType, { label: string; color: string }> = {
  PENDING: { label: 'در انتظار', color: 'default' },
  PAID: { label: 'پرداخت شده', color: 'blue' },
  APPROVED: { label: 'تایید شده', color: 'cyan' },
  PROCESSING: { label: 'در حال آماده‌سازی', color: 'processing' },
  FINISHED: { label: 'تکمیل شده', color: 'success' },
  CANCELED: { label: 'لغو شده', color: 'warning' },
  REJECTED: { label: 'رد شده', color: 'error' },
  REFUND: { label: 'بازپرداخت شده', color: 'purple' },
}

export function useOrderColumns(): TableColumnsType<Order> {
  return [
    { title: '#', dataIndex: 'id', width: 80, sorter: true },
    { title: 'شماره سفارش', dataIndex: 'orderNumber' },
    { title: 'کاربر', dataIndex: 'userId' },
    {
      title: 'وضعیت',
      dataIndex: 'status',
      render: (status: OrderStatusType) => {
        const meta = STATUS_LABELS[status]
        return meta ? <Tag color={meta.color}>{meta.label}</Tag> : status
      },
    },
    { title: 'مبلغ', dataIndex: 'totalPrice', sorter: true, render: formatToman },
    { title: 'توضیحات', dataIndex: 'description' },
    { title: 'تاریخ', dataIndex: 'createdAt', sorter: true, render: formatDate },
  ]
}
