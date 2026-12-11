import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { CategorySelectField } from '@/features/categories'
import type { MediaItem } from '@/features/media/media.types'
import { useTags } from '@/features/tags/tags.hooks'
import { FormShell, SelectField, SwitchField, TextAreaField, TextField, useServerFieldErrors } from '@/shared/components/form'
import { EMPTY_PRODUCT, productSchema, type ProductFormValues } from '../products.schema'
import { ProductMediaField } from './ProductMediaField'
import { ProductVariantsField } from './ProductVariantsField'

interface ProductFormProps {
  defaultValues?: Partial<ProductFormValues>
  initialMedia?: MediaItem[]
  submitting: boolean
  error: unknown
  onSubmit: (values: ProductFormValues) => void
}

export function ProductForm({ defaultValues = EMPTY_PRODUCT, initialMedia, submitting, error, onSubmit }: ProductFormProps) {
  const form = useForm<ProductFormValues>({ resolver: zodResolver(productSchema), defaultValues })
  useServerFieldErrors(form, error)
  const { control } = form

  const tagsQuery = useTags({ size: 200 })
  const tagOptions = (tagsQuery.data?.content ?? []).map((t) => ({ label: t.name, value: t.id }))

  return (
    <FormShell submitting={submitting} onSubmit={form.handleSubmit(onSubmit)}>
      <TextField control={control} name="title" label="عنوان محصول" />
      <CategorySelectField control={control} name="categoryId" label="دسته‌بندی" />
      <SelectField
        control={control}
        name="tagIds"
        label="برچسب‌ها"
        mode="multiple"
        options={tagOptions}
        loading={tagsQuery.isLoading}
        allowClear
      />
      <SwitchField
        control={control}
        name="featured"
        label="محصول ویژه"
        extra="در صورت فعال بودن، محصول در بخش محصولات ویژه فروشگاه نمایش داده می‌شود."
      />
      <div className="span-2"><TextAreaField control={control} name="description" label="توضیحات" /></div>
      <div className="span-2"><ProductVariantsField control={control} /></div>
      <div className="span-2"><ProductMediaField control={control} initialMedia={initialMedia} /></div>
    </FormShell>
  )
}
