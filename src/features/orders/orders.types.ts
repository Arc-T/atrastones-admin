import type { PageParams } from '@/core/types/pagination'

export type OrderStatusType =
  | 'PENDING'
  | 'CANCELED'
  | 'PAID'
  | 'REJECTED'
  | 'REFUND'
  | 'APPROVED'
  | 'PROCESSING'
  | 'FINISHED'

export interface Order {
  id: number
  userId: number
  orderNumber: string
  totalPrice: number
  status: OrderStatusType
  description?: string
  createdAt: string
  updatedAt?: string
}

export interface OrderFilter extends PageParams {
  status?: OrderStatusType
  orderNumber?: string
}

export interface OrderStatusTransitionRequest {
  status: OrderStatusType
  description?: string
}
