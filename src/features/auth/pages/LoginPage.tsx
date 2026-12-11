import { Button, Form } from 'antd'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { PasswordField, SwitchField, TextField } from '@/shared/components/form'
import { loginSchema, type LoginFormValues } from '../auth.schema'
import { useLogin } from '../auth.hooks'

export function LoginPage() {
  const navigate = useNavigate()
  const login = useLogin()
  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '', rememberMe: false },
  })

  const submit = handleSubmit((values) => login.mutate(values, { onSuccess: () => navigate({ to: '/' }) }))

  return (
    <div className="login">
      <motion.div className="login__card" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
        <div className="login__brand">ATRA STONES</div>
        <h2>ورود به پنل مدیریت</h2>
        <Form layout="vertical" onFinish={submit}>
          <TextField control={control} name="username" label="شماره موبایل" ltr />
          <PasswordField control={control} name="password" label="رمز عبور" />
          <SwitchField control={control} name="rememberMe" label="مرا به خاطر بسپار" />
          <Button type="primary" htmlType="submit" size="large" block loading={login.isPending}>ورود</Button>
        </Form>
      </motion.div>
    </div>
  )
}
