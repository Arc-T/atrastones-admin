import type { PageParams } from '@/core/types/pagination'

export type ItemType = 'PRODUCT' | 'SERVICE_OFFERING'

export interface Category {
  id: number
  name: string
  url: string
  icon?: string
  parentId?: number | null
  displayOrder: number
  description?: string
  createdAt: string
  updatedAt?: string
}

export interface CategoryFilter extends PageParams {
  name?: string
  onlyParents?: boolean
}

export interface CreateCategoryRequest {
  name: string
  url: string
  itemType: ItemType
  icon: string
  parentId: number | null
  displayOrder: number
  description?: string
}

/** The backend does not allow changing the item type after creation. */
export type UpdateCategoryRequest = Omit<CreateCategoryRequest, 'itemType'>
