import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { TagForm } from '../components/TagForm'
import { useCreateTag } from '../tags.hooks'

export function TagCreatePage() {
  const navigate = useNavigate()
  const create = useCreateTag()

  return (
    <>
      <PageHeader title="برچسب جدید" />
      <TagForm
        submitting={create.isPending}
        error={create.error}
        onSubmit={(values) => create.mutate(values, { onSuccess: () => navigate({ to: '/tags' }) })}
      />
    </>
  )
}
