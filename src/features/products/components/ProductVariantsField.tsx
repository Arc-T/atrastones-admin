import { Button, Form } from 'antd'
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { useFieldArray, type Control } from 'react-hook-form'
import { NumberField, SelectField } from '@/shared/components/form'
import type { ProductFormValues } from '../products.schema'

const CURRENCY_OPTIONS = [
  { label: 'تومان / ریال (IRR)', value: 'IRR' },
  { label: 'دلار (USD)', value: 'USD' },
]

export function ProductVariantsField({ control }: { control: Control<ProductFormValues> }) {
  const { fields, append, remove } = useFieldArray({ control, name: 'variants' })

  return (
    <Form.Item label="تنوع‌ها (قیمت و موجودی)">
      {fields.map((item, index) => (
        <div key={item.id} className="variant-row">
          <NumberField control={control} name={`variants.${index}.unitPrice`} label="قیمت واحد" min={0} />
          <SelectField control={control} name={`variants.${index}.currency`} label="ارز" options={CURRENCY_OPTIONS} />
          <NumberField control={control} name={`variants.${index}.stock`} label="موجودی" min={0} />
          <Button
            className="variant-row__remove"
            danger
            icon={<DeleteOutlined />}
            disabled={fields.length <= 1}
            onClick={() => remove(index)}
          />
        </div>
      ))}
      <Button
        type="dashed"
        icon={<PlusOutlined />}
        onClick={() => append({ id: null, unitPrice: 0, currency: 'IRR', stock: 1 })}
      >
        افزودن تنوع
      </Button>
    </Form.Item>
  )
}
