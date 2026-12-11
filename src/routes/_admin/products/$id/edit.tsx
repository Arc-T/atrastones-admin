import { createFileRoute } from '@tanstack/react-router'
import { ProductEditPage } from '@/features/products'

export const Route = createFileRoute('/_admin/products/$id/edit')({ component: EditRoute })

function EditRoute() {
  const { id } = Route.useParams()
  return <ProductEditPage id={Number(id)} />
}
