import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { createQueryKeys } from '@/core/api/query-keys'
import { ordersApi } from './orders.api'
import type { OrderFilter } from './orders.types'

const keys = createQueryKeys('orders')

export const useOrders = (filter: OrderFilter) =>
  useQuery({ queryKey: keys.list(filter), queryFn: () => ordersApi.list(filter), placeholderData: keepPreviousData })
