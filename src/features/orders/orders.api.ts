import { createCrudApi } from '@/core/api/crud-api'
import { http } from '@/core/api/http-client'
import type { Order, OrderFilter, OrderStatusTransitionRequest } from './orders.types'

const crud = createCrudApi<Order, OrderFilter>('/orders')

export const ordersApi = {
  list: crud.list,
  get: crud.get,
  transitionStatus: (id: number, body: OrderStatusTransitionRequest) =>
    http.put<void>(`/orders/${id}/status`, body).then(() => undefined),
}
