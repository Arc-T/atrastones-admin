import { createCrudApi } from '@/core/api/crud-api'
import { http } from '@/core/api/http-client'
import type { Product, ProductCreateRequest, ProductDetail, ProductFilter, ProductUpdateRequest } from './products.types'

const crud = createCrudApi<Product, ProductFilter, ProductCreateRequest, ProductUpdateRequest>('/products')

export const productsApi = {
  list: crud.list,
  get: (id: number) => http.get<ProductDetail>(`/products/${id}`).then((r) => r.data),
  create: crud.create,
  update: crud.update,
  remove: crud.remove,
}
