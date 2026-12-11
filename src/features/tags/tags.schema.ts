import { z } from 'zod'

export const tagSchema = z.object({
  name: z.string().trim().min(1, 'نام برچسب الزامی است').max(50, 'حداکثر ۵۰ کاراکتر'),
})

export type TagFormValues = z.infer<typeof tagSchema>
