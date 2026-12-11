import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().trim().min(1, 'نام دسته‌بندی الزامی است'),
  url: z.string().trim().min(1, 'آدرس دسته‌بندی الزامی است'),
  itemType: z.enum(['PRODUCT', 'SERVICE_OFFERING']),
  icon: z.string().trim().min(1, 'آیکون الزامی است'),
  parentId: z.number().nullable(),
  displayOrder: z.number({ error: 'ترتیب نمایش الزامی است' }).int().min(1, 'حداقل مقدار ۱ است'),
  description: z.string(),
})

export type CategoryFormValues = z.infer<typeof categorySchema>

export const EMPTY_CATEGORY: CategoryFormValues = {
  name: '', url: '', itemType: 'PRODUCT', icon: '', parentId: null, displayOrder: 1, description: '',
}
