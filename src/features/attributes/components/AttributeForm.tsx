import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { CategorySelectField } from '@/features/categories'
import { FormShell, SelectField, SwitchField, TextAreaField, TextField, useServerFieldErrors } from '@/shared/components/form'
import { ATTRIBUTE_TYPE_OPTIONS } from '../attributes.constants'
import { attributeSchema, EMPTY_ATTRIBUTE, type AttributeFormValues } from '../attributes.schema'
import { AttributeValuesField } from './AttributeValuesField'

interface AttributeFormProps {
  defaultValues?: Partial<AttributeFormValues>
  submitting: boolean
  error: unknown
  onSubmit: (values: AttributeFormValues) => void
}

export function AttributeForm({ defaultValues = EMPTY_ATTRIBUTE, submitting, error, onSubmit }: AttributeFormProps) {
  const form = useForm<AttributeFormValues>({ resolver: zodResolver(attributeSchema), defaultValues })
  useServerFieldErrors(form, error)
  const { control } = form
  const isFilterable = useWatch({ control, name: 'isFilterable' })

  return (
    <FormShell submitting={submitting} onSubmit={form.handleSubmit(onSubmit)}>
      <TextField control={control} name="name" label="نام ویژگی" />
      <CategorySelectField control={control} name="categoryId" label="دسته‌بندی" />
      <SelectField control={control} name="type" label="نوع" options={ATTRIBUTE_TYPE_OPTIONS} />
      <SwitchField
        control={control}
        name="isFilterable"
        label="قابل فیلتر"
        extra="در صورت فعال بودن، این ویژگی در فیلترهای فروشگاه نمایش داده می‌شود و باید مقادیر از پیش تعریف‌شده برای آن ثبت کنید."
      />
      <div className="span-2"><TextAreaField control={control} name="description" label="توضیحات" /></div>
      {isFilterable && <div className="span-2"><AttributeValuesField control={control} /></div>}
    </FormShell>
  )
}
