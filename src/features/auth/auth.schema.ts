import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'نام کاربری الزامی است'),
  password: z.string().min(3, 'حداقل ۳ کاراکتر').max(20, 'حداکثر ۲۰ کاراکتر'),
  rememberMe: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginSchema>
