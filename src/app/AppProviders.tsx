import type { ReactNode } from 'react'
import { App, ConfigProvider } from 'antd'
import faIR from 'antd/locale/fa_IR'
import { QueryClientProvider } from '@tanstack/react-query'
import { NotifyBridge } from '@/core/lib/notify'
import { queryClient } from './query-client'
import { appTheme } from './theme'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider direction="rtl" locale={faIR} theme={appTheme}>
      <App>
        <NotifyBridge />
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </App>
    </ConfigProvider>
  )
}
