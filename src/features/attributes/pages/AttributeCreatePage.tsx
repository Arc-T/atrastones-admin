import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { toRequest } from '../attributes.mapper'
import { useCreateAttribute } from '../attributes.hooks'
import { AttributeForm } from '../components/AttributeForm'

export function AttributeCreatePage() {
  const navigate = useNavigate()
  const create = useCreateAttribute()

  return (
    <>
      <PageHeader title="ویژگی جدید" />
      <AttributeForm
        submitting={create.isPending}
        error={create.error}
        onSubmit={(values) => create.mutate(toRequest(values), { onSuccess: () => navigate({ to: '/attributes' }) })}
      />
    </>
  )
}
