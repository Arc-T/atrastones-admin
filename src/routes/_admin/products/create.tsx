import { createFileRoute } from '@tanstack/react-router'
import { ProductCreatePage } from '@/features/products'

export const Route = createFileRoute('/_admin/products/create')({ component: ProductCreatePage })
