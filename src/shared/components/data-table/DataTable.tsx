import type { Key, ReactNode } from 'react'
import { Button, Input, Table, type TableColumnsType } from 'antd'
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import type { UseQueryResult } from '@tanstack/react-query'
import type { Page } from '@/core/types/pagination'
import { formatNumber } from '@/core/lib/format'
import type { TableState } from './use-table-state'

interface DataTableProps<T extends { id: Key }> {
  /** Result of the feature's list hook. The table never fetches by itself. */
  query: UseQueryResult<Page<T>>
  columns: TableColumnsType<T>
  state: TableState
  searchPlaceholder?: string
  /** Hide the search box for resources without server-side search. */
  searchable?: boolean
  /** Extra controls (filters) rendered beside the search box. */
  toolbar?: ReactNode
}

export function DataTable<T extends { id: Key }>({
  query, columns, state, toolbar, searchable = true, searchPlaceholder = 'جستجو...',
}: DataTableProps<T>) {
  const { data, isFetching, isError, isPlaceholderData, refetch } = query
  const { page, size } = state.params

  return (
    <div className="data-table">
      <div className="data-table__bar">
        {searchable && (
          <Input
            allowClear
            style={{ maxWidth: 300 }}
            prefix={<SearchOutlined />}
            placeholder={searchPlaceholder}
            value={state.searchInput}
            onChange={(e) => state.setSearchInput(e.target.value)}
          />
        )}
        {toolbar}
        <Button
          className="data-table__refresh"
          icon={<ReloadOutlined />}
          loading={isFetching && !isPlaceholderData}
          onClick={() => refetch()}
        />
      </div>

      <Table<T>
        rowKey="id"
        columns={columns}
        dataSource={data?.content}
        loading={isFetching}
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: isError ? 'خطا در دریافت اطلاعات' : 'موردی یافت نشد' }}
        onChange={(pagination, _filters, sorter) => state.handleTableChange(pagination, sorter as never)}
        pagination={{
          current: (page ?? 0) + 1,
          pageSize: size,
          total: data?.page.totalElements ?? 0,
          showSizeChanger: true,
          pageSizeOptions: [10, 20, 50],
          showTotal: (total, [from, to]) => `${formatNumber(from)} تا ${formatNumber(to)} از ${formatNumber(total)}`,
        }}
      />
    </div>
  )
}
