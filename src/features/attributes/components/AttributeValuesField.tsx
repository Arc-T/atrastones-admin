import { Button, Form } from 'antd'
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { useFieldArray, type Control } from 'react-hook-form'
import { TextField } from '@/shared/components/form'
import type { AttributeFormValues } from '../attributes.schema'

/** Editable list of predefined values (the form's only dynamic section). */
export function AttributeValuesField({ control }: { control: Control<AttributeFormValues> }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'values' })

  return (
    <Form.Item label="مقادیر از پیش تعریف‌شده">
      {fields.map((item, index) => (
        <div key={item.id} className="value-row">
          <TextField control={control} name={`values.${index}.value`} label="" />
          <Button danger icon={<DeleteOutlined />} onClick={() => remove(index)} />
        </div>
      ))}
      <Button type="dashed" icon={<PlusOutlined />} onClick={() => append({ value: '' })}>افزودن مقدار</Button>
    </Form.Item>
  )
}
