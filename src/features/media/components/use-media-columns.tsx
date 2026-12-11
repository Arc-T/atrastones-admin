import { Image, Tag } from 'antd'
import type { TableColumnsType } from 'antd'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { formatBytes, formatDate } from '@/core/lib/format'
import { RowActions } from '@/shared/components/data-table'
import { mediaFileUrl } from '../media.api'
import { useDeleteMedia } from '../media.hooks'
import type { MediaItem } from '../media.types'

export function useMediaColumns(): TableColumnsType<MediaItem> {
  const can = useCan()
  const { mutate: remove } = useDeleteMedia()

  return [
    {
      title: 'پیش‌نمایش', key: 'preview', width: 100,
      render: (_, item) => <Image src={mediaFileUrl(item)} width={56} height={56} style={{ objectFit: 'cover', borderRadius: 8 }} />,
    },
    { title: 'نام فایل', dataIndex: 'fileName', render: (name?: string) => <span dir="ltr">{name}</span> },
    { title: 'ابعاد', key: 'dimensions', render: (_, i) => (i.width ? <span dir="ltr">{i.width}×{i.height}</span> : '—') },
    { title: 'حجم', dataIndex: 'size', sorter: true, render: formatBytes },
    {
      title: 'وضعیت', dataIndex: 'status',
      render: (status: MediaItem['status']) => (status === 'SAVED' ? <Tag color="green">ذخیره‌شده</Tag> : <Tag color="orange">پیش‌نویس</Tag>),
    },
    { title: 'متعلق به', key: 'resource', render: (_, i) => (i.resourceType ? `${i.resourceType} #${i.resourceId}` : '—') },
    { title: 'تاریخ', dataIndex: 'createdAt', sorter: true, render: formatDate },
    {
      title: 'عملیات', key: 'actions', width: 80,
      render: (_, item) => <RowActions deleteTitle="فایل حذف شود؟" onDelete={can(PERMISSIONS.media.delete) ? () => remove(item.id) : undefined} />,
    },
  ]
}
