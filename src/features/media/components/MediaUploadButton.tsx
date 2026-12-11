import { Button, Upload } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import { useUploadMedia } from '../media.hooks'

export function MediaUploadButton() {
  const { mutateAsync: upload } = useUploadMedia()

  return (
    <Upload
      multiple
      showUploadList={false}
      accept="image/png,image/jpeg,image/gif,image/webp"
      customRequest={({ file, onSuccess, onError }) =>
        upload(file as File).then(() => onSuccess?.(null), (e) => onError?.(e))
      }
    >
      <Button type="primary" icon={<UploadOutlined />}>آپلود تصویر</Button>
    </Upload>
  )
}
