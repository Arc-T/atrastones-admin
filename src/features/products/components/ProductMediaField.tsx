import { useState } from 'react'
import { Button, Form, Image, Upload } from 'antd'
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons'
import { useController, type Control } from 'react-hook-form'
import { mediaApi, mediaFileUrl } from '@/features/media/media.api'
import type { MediaItem } from '@/features/media/media.types'
import { notify } from '@/core/lib/notify'
import type { ProductFormValues } from '../products.schema'

interface ProductMediaFieldProps {
  control: Control<ProductFormValues>
  initialMedia?: MediaItem[]
}

export function ProductMediaField({ control, initialMedia = [] }: ProductMediaFieldProps) {
  const { field } = useController({ control, name: 'mediaIds' })
  const [items, setItems] = useState<MediaItem[]>(initialMedia)
  const [uploading, setUploading] = useState(false)

  const addUploaded = (uploaded: MediaItem[]) => {
    const next = [...items, ...uploaded]
    setItems(next)
    field.onChange(next.map((m) => m.id))
  }

  const removeItem = (id: number) => {
    const next = items.filter((m) => m.id !== id)
    setItems(next)
    field.onChange(next.map((m) => m.id))
  }

  return (
    <Form.Item label="تصاویر محصول" extra="تصاویر به‌صورت پیش‌نویس آپلود شده و هنگام ذخیره به محصول متصل می‌شوند.">
      {items.length > 0 && (
        <div className="media-picker__grid">
          {items.map((item) => (
            <div key={item.id} className="media-picker__card">
              <Image src={mediaFileUrl(item)} width={96} height={96} style={{ objectFit: 'cover', borderRadius: 6 }} />
              <Button
                className="media-picker__remove"
                size="small"
                danger
                shape="circle"
                icon={<DeleteOutlined />}
                onClick={() => removeItem(item.id)}
              />
            </div>
          ))}
        </div>
      )}
      <Upload
        multiple
        showUploadList={false}
        accept="image/png,image/jpeg,image/gif,image/webp"
        customRequest={async ({ file, onSuccess, onError }) => {
          setUploading(true)
          try {
            const uploaded = await mediaApi.upload(file as File)
            addUploaded(uploaded)
            onSuccess?.(null)
          } catch (err) {
            notify.error('آپلود تصویر ناموفق بود')
            onError?.(err as Error)
          } finally {
            setUploading(false)
          }
        }}
      >
        <Button icon={<UploadOutlined />} loading={uploading}>آپلود تصویر</Button>
      </Upload>
    </Form.Item>
  )
}
