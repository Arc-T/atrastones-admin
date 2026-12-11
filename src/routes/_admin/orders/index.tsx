import { createFileRoute } from '@tanstack/react-router'
import { OrderListPage } from '@/features/orders'

export const Route = createFileRoute('/_admin/orders/')({ component: OrderListPage })
