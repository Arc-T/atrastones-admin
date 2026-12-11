import { createFileRoute } from '@tanstack/react-router'
import { ProductListPage } from '@/features/products'

export const Route = createFileRoute('/_admin/products/')({ component: ProductListPage })
