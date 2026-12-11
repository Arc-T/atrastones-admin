import type { ReactNode } from 'react'
import { Input, InputNumber, Select, Switch } from 'antd'
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form'
import { FieldItem } from './FieldItem'

interface BaseProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  extra?: ReactNode
}

export function TextField<T extends FieldValues>({ control, name, label, extra, ltr, placeholder }: BaseProps<T> & { ltr?: boolean; placeholder?: string }) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <Input {...field} value={field.value ?? ''} dir={ltr ? 'ltr' : undefined} placeholder={placeholder} style={{ width: '100%' }} />
    </FieldItem>
  )
}

export function TextAreaField<T extends FieldValues>({ control, name, label, extra }: BaseProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <Input.TextArea {...field} value={field.value ?? ''} rows={3} style={{ width: '100%' }} />
    </FieldItem>
  )
}

export function NumberField<T extends FieldValues>({ control, name, label, extra, min }: BaseProps<T> & { min?: number }) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <InputNumber {...field} min={min} style={{ width: '100%' }} />
    </FieldItem>
  )
}

export function SwitchField<T extends FieldValues>({ control, name, label, extra }: BaseProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <Switch checked={!!field.value} onChange={field.onChange} />
    </FieldItem>
  )
}

export interface Option {
  label: string
  value: string | number
}

interface SelectFieldProps<T extends FieldValues> extends BaseProps<T> {
  options: Option[]
  loading?: boolean
  allowClear?: boolean
  disabled?: boolean
  mode?: 'multiple' | 'tags'
}

export function SelectField<T extends FieldValues>({ control, name, label, extra, options, loading, allowClear, disabled, mode }: SelectFieldProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <Select
        mode={mode}
        showSearch
        optionFilterProp="label"
        options={options}
        loading={loading}
        allowClear={allowClear}
        disabled={disabled}
        placeholder="انتخاب کنید"
        style={{ width: '100%' }}
        value={field.value ?? undefined}
        onChange={(v) => field.onChange(v ?? (mode ? [] : null))}
      />
    </FieldItem>
  )
}

export function PasswordField<T extends FieldValues>({ control, name, label, extra }: BaseProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FieldItem label={label} extra={extra} error={fieldState.error}>
      <Input.Password {...field} dir="ltr" autoComplete="current-password" style={{ width: '100%' }} />
    </FieldItem>
  )
}
