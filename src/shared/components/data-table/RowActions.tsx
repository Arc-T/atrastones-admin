import { Button, Popconfirm } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'

interface RowActionsProps {
  /** Omit to hide the button (e.g. user lacks permission). */
  onEdit?: () => void
  onDelete?: () => void
  deleteTitle?: string
}

export function RowActions({ onEdit, onDelete, deleteTitle = 'این مورد حذف شود؟' }: RowActionsProps) {
  return (
    <div className="row-actions">
      {onEdit && <Button type="text" icon={<EditOutlined />} onClick={onEdit} />}
      {onDelete && (
        <Popconfirm title={deleteTitle} okText="حذف" cancelText="انصراف" okButtonProps={{ danger: true }} onConfirm={onDelete}>
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      )}
    </div>
  )
}
