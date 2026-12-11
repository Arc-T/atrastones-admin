import type { AttributeFormValues } from './attributes.schema'
import type { Attribute, AttributeRequest } from './attributes.types'

export const toFormValues = (a: Attribute): AttributeFormValues => ({
  name: a.name,
  categoryId: a.categoryId,
  type: a.type,
  isFilterable: a.isFilterable,
  description: a.description ?? '',
  values: (a.values ?? []).map(({ value }) => ({ value })),
})

export const toRequest = (v: AttributeFormValues): AttributeRequest => ({
  ...v,
  description: v.description || undefined,
  // predefined values only make sense for filterable attributes
  values: v.isFilterable ? v.values : [],
})
