import type { CategoryFormValues } from './categories.schema'
import type { Category, CreateCategoryRequest, UpdateCategoryRequest } from './categories.types'

export const toFormValues = (c: Category): CategoryFormValues => ({
  name: c.name,
  url: c.url,
  itemType: 'PRODUCT', // not returned by the API and not editable
  icon: c.icon ?? '',
  parentId: c.parentId ?? null,
  displayOrder: c.displayOrder,
  description: c.description ?? '',
})

export const toCreateRequest = (v: CategoryFormValues): CreateCategoryRequest => ({
  ...v,
  description: v.description || undefined,
})

export const toUpdateRequest = ({ itemType: _itemType, ...rest }: CategoryFormValues): UpdateCategoryRequest => ({
  ...rest,
  description: rest.description || undefined,
})
