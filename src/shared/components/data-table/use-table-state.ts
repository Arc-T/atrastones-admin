import { useCallback, useEffect, useState } from 'react'
import type { TablePaginationConfig } from 'antd'
import type { SorterResult } from 'antd/es/table/interface'
import type { PageParams } from '@/core/types/pagination'

interface Options {
  defaultSort?: string
  pageSize?: number
  debounceMs?: number
}

/**
 * UI state of a server-driven table (page, size, sort, search).
 * It owns no data: feature hooks turn `params` + `search` into a request.
 */
export function useTableState({ defaultSort, pageSize = 10, debounceMs = 400 }: Options = {}) {
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(pageSize)
  const [sort, setSort] = useState(defaultSort)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim())
      setPage(0)
    }, debounceMs)
    return () => clearTimeout(timer)
  }, [searchInput, debounceMs])

  const resetPage = useCallback(() => setPage(0), [])

  const handleTableChange = (pagination: TablePaginationConfig, sorter: SorterResult<never> | SorterResult<never>[]) => {
    setPage((pagination.current ?? 1) - 1)
    setSize(pagination.pageSize ?? pageSize)

    const active = Array.isArray(sorter) ? sorter[0] : sorter
    const field = active?.field ?? active?.columnKey
    const key = Array.isArray(field) ? field.join('.') : field
    setSort(active?.order && key ? `${key},${active.order === 'ascend' ? 'asc' : 'desc'}` : defaultSort)
  }

  const params: PageParams = { page, size, sort }
  return { params, search, searchInput, setSearchInput, resetPage, handleTableChange }
}

export type TableState = ReturnType<typeof useTableState>
