import { z } from 'zod'

const variantSchema = z.object({
  id: z.number().nullable().optional(),
  unitPrice: z.number({ error: 'قیمت الزامی است' }).min(0, 'قیمت نمی‌تواند منفی باشد'),
  currency: z.enum(['IRR', 'USD']),
  stock: z.number({ error: 'موجودی الزامی است' }).int('عدد صحیح وارد کنید').min(0, 'موجودی نمی‌تواند منفی باشد'),
})

export const productSchema = z.object({
  title: z.string().trim().min(1, 'عنوان محصول الزامی است'),
  categoryId: z.number({ error: 'انتخاب دسته‌بندی الزامی است' }).positive('انتخاب دسته‌بندی الزامی است'),
  description: z.string().optional(),
  featured: z.boolean(),
  tagIds: z.array(z.number()),
  variants: z.array(variantSchema).min(1, 'حداقل یک تنوع (قیمت و موجودی) الزامی است'),
  mediaIds: z.array(z.number()),
})

export type ProductFormValues = z.infer<typeof productSchema>

export const EMPTY_PRODUCT: Partial<ProductFormValues> = {
  title: '',
  description: '',
  featured: false,
  tagIds: [],
  variants: [{ id: null, unitPrice: 0, currency: 'IRR', stock: 1 }],
  mediaIds: [],
}
