import type { ReactNode } from 'react'
import {
  AppstoreOutlined, DashboardOutlined, GoldOutlined, PictureOutlined,
  ShoppingCartOutlined, TagOutlined, TagsOutlined,
} from '@ant-design/icons'

type NavPath = '/' | '/products' | '/categories' | '/attributes' | '/tags' | '/media' | '/orders'

export interface NavItem {
  label: string
  to: NavPath
  icon: ReactNode
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'داشبورد', to: '/', icon: <DashboardOutlined /> },
  { label: 'محصولات', to: '/products', icon: <GoldOutlined /> },
  { label: 'دسته‌بندی‌ها', to: '/categories', icon: <TagOutlined /> },
  { label: 'ویژگی‌ها', to: '/attributes', icon: <AppstoreOutlined /> },
  { label: 'برچسب‌ها', to: '/tags', icon: <TagsOutlined /> },
  { label: 'رسانه‌ها', to: '/media', icon: <PictureOutlined /> },
  { label: 'سفارش‌ها', to: '/orders', icon: <ShoppingCartOutlined /> },
]
