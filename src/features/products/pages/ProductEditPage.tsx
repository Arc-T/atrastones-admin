import { useNavigate } from '@tanstack/react-router'
import { PageHeader } from '@/shared/components/PageHeader'
import { QueryBoundary } from '@/shared/components/QueryBoundary'
import { toFormValues, toRequest } from '../products.mapper'
import { useProduct, useUpdateProduct } from '../products.hooks'
import { ProductForm } from '../components/ProductForm'

export function ProductEditPage({ id }: { id: number }) {
  const navigate = useNavigate()
  const query = useProduct(id)
  const update = useUpdateProduct()

  return (
    <>
      <PageHeader title="ویرایش محصول" />
      <QueryBoundary query={query}>
        {(product) => (
          <ProductForm
            defaultValues={toFormValues(product)}
            initialMedia={product.media}
            submitting={update.isPending}
            error={update.error}
            onSubmit={(values) => update.mutate({ id, body: toRequest(values) }, { onSuccess: () => navigate({ to: '/products' }) })}
          />
        )}
      </QueryBoundary>
    </>
  )
}
