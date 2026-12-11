import type { ReactNode } from 'react'
import { Form } from 'antd'
import type { FieldError } from 'react-hook-form'

interface FieldItemProps {
  label?: string
  extra?: ReactNode
  error?: FieldError
  children: ReactNode
}

/** Label + helper + error presentation shared by every field. */
export function FieldItem({ label, extra, error, children }: FieldItemProps) {
  return (
    <Form.Item
      label={label || undefined}
      extra={extra}
      validateStatus={error ? 'error' : undefined}
      help={error?.message}
    >
      {children}
    </Form.Item>
  )
}
