import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { FormShell, NumberField, SelectField, TextAreaField, TextField, useServerFieldErrors } from '@/shared/components/form'
import { categorySchema, EMPTY_CATEGORY, type CategoryFormValues } from '../categories.schema'
import { CategorySelectField } from './CategorySelectField'

interface CategoryFormProps {
  /** Present when editing. The item type can't be changed afterwards. */
  editingId?: number
  defaultValues?: CategoryFormValues
  submitting: boolean
  error: unknown
  onSubmit: (values: CategoryFormValues) => void
}

const ITEM_TYPES = [
  { label: 'محصول', value: 'PRODUCT' },
  { label: 'خدمت', value: 'SERVICE_OFFERING' },
]

export function CategoryForm({ editingId, defaultValues = EMPTY_CATEGORY, submitting, error, onSubmit }: CategoryFormProps) {
  const form = useForm<CategoryFormValues>({ resolver: zodResolver(categorySchema), defaultValues })
  useServerFieldErrors(form, error)
  const { control } = form

  return (
    <FormShell submitting={submitting} onSubmit={form.handleSubmit(onSubmit)}>
      <TextField control={control} name="name" label="نام" />
      <TextField control={control} name="url" label="آدرس (slug)" ltr />
      {editingId === undefined && <SelectField control={control} name="itemType" label="نوع" options={ITEM_TYPES} />}
      <TextField control={control} name="icon" label="آیکون" ltr />
      <CategorySelectField control={control} name="parentId" label="دسته‌بندی والد" onlyParents allowClear excludeId={editingId} />
      <NumberField control={control} name="displayOrder" label="ترتیب نمایش" min={1} />
      <div className="span-2"><TextAreaField control={control} name="description" label="توضیحات" /></div>
    </FormShell>
  )
}
