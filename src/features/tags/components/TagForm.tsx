import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { FormShell, TextField, useServerFieldErrors } from '@/shared/components/form'
import { tagSchema, type TagFormValues } from '../tags.schema'

interface TagFormProps {
  defaultValues?: TagFormValues
  submitting: boolean
  error: unknown
  onSubmit: (values: TagFormValues) => void
}

export function TagForm({ defaultValues = { name: '' }, submitting, error, onSubmit }: TagFormProps) {
  const form = useForm<TagFormValues>({ resolver: zodResolver(tagSchema), defaultValues })
  useServerFieldErrors(form, error)

  return (
    <FormShell submitting={submitting} onSubmit={form.handleSubmit(onSubmit)}>
      <div className="span-2"><TextField control={form.control} name="name" label="نام برچسب" /></div>
    </FormShell>
  )
}
