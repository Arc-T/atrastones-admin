import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { toRequest } from '../products.mapper'
import { useCreateProduct } from '../products.hooks'
import { ProductForm } from '../components/ProductForm'

export function ProductCreatePage() {
  const navigate = useNavigate()
  const create = useCreateProduct()

  return (
    <>
      <PageHeader title="محصول جدید" />
      <ProductForm
        submitting={create.isPending}
        error={create.error}
        onSubmit={(values) => create.mutate(toRequest(values), { onSuccess: () => navigate({ to: '/products' }) })}
      />
    </>
  )
}
