import type { ReactNode } from 'react'
import { Button, Form } from 'antd'
import { useRouter } from '@tanstack/react-router'

interface FormShellProps {
  onSubmit: () => void
  submitting: boolean
  children: ReactNode
}

/** Card layout + submit/cancel row shared by every feature form. */
export function FormShell({ onSubmit, submitting, children }: FormShellProps) {
  const router = useRouter()
  return (
    <Form layout="vertical" className="panel form-shell" onFinish={onSubmit}>
      <div className="form-shell__grid">{children}</div>
      <div className="form-shell__actions">
        <Button type="primary" htmlType="submit" loading={submitting}>ذخیره</Button>
        <Button onClick={() => router.history.back()}>انصراف</Button>
      </div>
    </Form>
  )
}
