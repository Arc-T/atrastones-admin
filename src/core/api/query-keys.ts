/** Consistent react-query keys: invalidate `all` after any mutation of the resource. */
export const createQueryKeys = (resource: string) => ({
  all: [resource] as const,
  list: (filter?: object) => [resource, 'list', filter ?? {}] as const,
  detail: (id: number) => [resource, 'detail', id] as const,
})
