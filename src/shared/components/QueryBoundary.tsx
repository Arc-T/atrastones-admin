import type { ReactNode } from 'react'
import { Button, Result, Spin } from 'antd'
import type { UseQueryResult } from '@tanstack/react-query'

/** Renders loading / error states for a single-resource query, then the content. */
export function QueryBoundary<T>({ query, children }: { query: UseQueryResult<T>; children: (data: T) => ReactNode }) {
  if (query.isPending) return <div className="center"><Spin size="large" /></div>
  if (query.isError) {
    return (
      <Result status="error" title={query.error.message}
        extra={<Button onClick={() => query.refetch()}>تلاش مجدد</Button>} />
    )
  }
  return <>{children(query.data)}</>
}
