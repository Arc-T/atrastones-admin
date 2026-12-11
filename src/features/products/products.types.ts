import type { PageParams } from '@/core/types/pagination'
import type { MediaItem } from '@/features/media/media.types'

export type CurrencyCode = 'IRR' | 'USD'

export interface ProductVariant {
  id: number
  quantity: number
  priceable?: { unitPrice: number; subTotal: number; total: number; totalDiscountAmount: number; currency: CurrencyCode }
}

export interface Product {
  id: number
  title: string
  categoryId: number
  itemVariants: ProductVariant[]
}

export interface ProductDetail {
  id: number
  title: string
  categoryId: number
  featured: boolean
  description?: string
  tagIds?: number[]
  variants: ProductVariant[]
  media: MediaItem[]
  createdAt: string
  updatedAt?: string
}

export interface ProductVariantRequest {
  id?: number | null
  unitPrice: number
  currency: CurrencyCode
  stock: number
}

export interface ProductCreateRequest {
  title: string
  categoryId: number
  description?: string
  featured: boolean
  tagIds?: number[] | null
  variants: ProductVariantRequest[]
  mediaIds?: number[] | null
}

export type ProductUpdateRequest = ProductCreateRequest

export interface ProductFilter extends PageParams {
  name?: string
  categoryId?: number
}
