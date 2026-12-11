import { z } from 'zod'

export const attributeSchema = z.object({
  name: z.string().trim().min(1, 'نام ویژگی الزامی است'),
  categoryId: z.number({ error: 'دسته‌بندی الزامی است' }),
  type: z.enum(['TEXT', 'NUMBER', 'DECIMAL', 'SELECT', 'MULTISELECT'], { error: 'نوع ویژگی الزامی است' }),
  isFilterable: z.boolean(),
  description: z.string(),
  values: z.array(z.object({ value: z.string().trim().min(1, 'مقدار الزامی است') })),
})

export type AttributeFormValues = z.infer<typeof attributeSchema>

export const EMPTY_ATTRIBUTE = {
  name: '', type: 'TEXT', isFilterable: false, description: '', values: [],
} satisfies Partial<AttributeFormValues>
