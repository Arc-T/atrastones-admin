import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface LayoutState {
  collapsed: boolean
  toggleSidebar: () => void
}

export const useLayoutStore = create<LayoutState>()(
  persist((set) => ({ collapsed: false, toggleSidebar: () => set((s) => ({ collapsed: !s.collapsed })) }), {
    name: 'atra-layout',
  }),
)
