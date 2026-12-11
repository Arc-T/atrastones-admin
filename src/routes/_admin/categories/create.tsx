import { createFileRoute } from '@tanstack/react-router'
import { CategoryCreatePage } from '@/features/categories'

export const Route = createFileRoute('/_admin/categories/create')({ component: CategoryCreatePage })
