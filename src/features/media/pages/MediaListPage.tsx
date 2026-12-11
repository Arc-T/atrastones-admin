import { useState } from 'react'
import { Segmented } from 'antd'
import { PERMISSIONS, useCan } from '@/core/auth/permissions'
import { DataTable, useTableState } from '@/shared/components/data-table'
import { PageHeader } from '@/shared/components/PageHeader'
import { MediaUploadButton } from '../components/MediaUploadButton'
import { useMediaColumns } from '../components/use-media-columns'
import { useMedia } from '../media.hooks'
import type { MediaStatus } from '../media.types'

type StatusFilter = MediaStatus | 'ALL'

export function MediaListPage() {
  const can = useCan()
  const [status, setStatus] = useState<StatusFilter>('ALL')
  const state = useTableState({ defaultSort: 'createdAt,desc' })
  const query = useMedia({ ...state.params, name: state.search, status: status === 'ALL' ? undefined : status })
  const columns = useMediaColumns()

  const changeStatus = (value: StatusFilter) => {
    setStatus(value)
    state.resetPage()
  }

  return (
    <>
      <PageHeader
        title="رسانه‌ها"
        subtitle="فایل‌ها ابتدا به‌صورت پیش‌نویس آپلود می‌شوند و با ذخیره محصول دائمی می‌شوند."
        actions={can(PERMISSIONS.media.create) && <MediaUploadButton />}
      />
      <DataTable
        query={query} columns={columns} state={state} searchPlaceholder="جستجوی نام فایل"
        toolbar={
          <Segmented<StatusFilter> value={status} onChange={changeStatus}
            options={[{ label: 'همه', value: 'ALL' }, { label: 'ذخیره‌شده', value: 'SAVED' }, { label: 'پیش‌نویس', value: 'DRAFT' }]} />
        }
      />
    </>
  )
}
