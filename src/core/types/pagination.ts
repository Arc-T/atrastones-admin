/** Spring Data `Page` serialized through DTO mode. */
export interface Page<T> {
  content: T[]
  page: { number: number; size: number; totalElements: number; totalPages: number }
}

/** Query params understood by every paged backend endpoint. `sort` looks like `name,asc`. */
export interface PageParams {
  page?: number
  size?: number
  sort?: string
}
