import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { toCreateRequest } from '../categories.mapper'
import { useCreateCategory } from '../categories.hooks'
import { CategoryForm } from '../components/CategoryForm'

export function CategoryCreatePage() {
  const navigate = useNavigate()
  const create = useCreateCategory()

  return (
    <>
      <PageHeader title="دسته‌بندی جدید" />
      <CategoryForm
        submitting={create.isPending}
        error={create.error}
        onSubmit={(values) => create.mutate(toCreateRequest(values), { onSuccess: () => navigate({ to: '/categories' }) })}
      />
    </>
  )
}
