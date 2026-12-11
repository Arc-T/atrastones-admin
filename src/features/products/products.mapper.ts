import type { ProductFormValues } from './products.schema'
import type { ProductCreateRequest, ProductDetail } from './products.types'

export const toFormValues = (product: ProductDetail): ProductFormValues => ({
  title: product.title,
  categoryId: product.categoryId,
  description: product.description ?? '',
  featured: product.featured,
  tagIds: product.tagIds ?? [],
  variants: product.variants?.length
    ? product.variants.map((v) => ({
        id: v.id,
        unitPrice: v.priceable?.unitPrice ?? 0,
        currency: v.priceable?.currency ?? 'IRR',
        stock: v.quantity ?? 0,
      }))
    : [{ id: null, unitPrice: 0, currency: 'IRR', stock: 0 }],
  mediaIds: (product.media ?? []).map((m) => m.id),
})

export const toRequest = (values: ProductFormValues): ProductCreateRequest => ({
  title: values.title,
  categoryId: values.categoryId,
  description: values.description || undefined,
  featured: values.featured,
  tagIds: values.tagIds,
  variants: values.variants.map((v) => ({
    id: v.id ?? null,
    unitPrice: v.unitPrice,
    currency: v.currency,
    stock: v.stock,
  })),
  mediaIds: values.mediaIds,
})
