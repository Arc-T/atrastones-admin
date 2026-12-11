import type { Page, PageParams } from '@/core/types/pagination'
import { http } from './http-client'

/** Drops empty values so they don't end up in the query string. */
export const cleanParams = (params: object = {}) =>
  Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''))

/** Backend answers creates with `201 Location: /things/42` and no body. */
const idFromLocation = (location?: string) => Number(location?.split('/').pop())

/**
 * Typed REST client for one resource. Pure functions, no React, so it is
 * trivial to reuse and test. Hooks live next to each feature.
 */
export function createCrudApi<TItem, TFilter extends PageParams, TCreate = unknown, TUpdate = TCreate>(
  basePath: string,
) {
  return {
    list: (filter?: TFilter) =>
      http.get<Page<TItem>>(basePath, { params: cleanParams(filter) }).then((r) => r.data),

    get: (id: number) => http.get<TItem>(`${basePath}/${id}`).then((r) => r.data),

    create: (body: TCreate) =>
      http.post<void>(basePath, body).then((r) => idFromLocation(r.headers.location as string | undefined)),

    update: (id: number, body: TUpdate) => http.put<void>(`${basePath}/${id}`, body).then(() => undefined),

    remove: (id: number) => http.delete<void>(`${basePath}/${id}`).then(() => undefined),
  }
}
