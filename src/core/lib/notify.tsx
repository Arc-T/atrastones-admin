import { App } from 'antd'
import type { MessageInstance } from 'antd/es/message/interface'

// antd's themed `message` only exists inside React. This bridge exposes it to
// non-component code (mutation hooks, the query client) without prop drilling.
let instance: MessageInstance | null = null

export const notify = {
  success: (text: string) => instance?.success(text),
  error: (text: string) => instance?.error(text),
}

export function NotifyBridge() {
  instance = App.useApp().message
  return null
}
