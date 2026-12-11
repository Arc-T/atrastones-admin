import { Avatar, Button, Dropdown, Layout, Menu } from 'antd'
import { LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from '@ant-design/icons'
import { Link, Outlet, useLocation, useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/core/auth/auth.store'
import { getDisplayName } from '@/core/auth/jwt'
import { useLayoutStore } from './layout.store'
import { NAV_ITEMS } from './nav-items'

const menuItems = NAV_ITEMS.map(({ to, label, icon }) => ({ key: to, icon, label: <Link to={to}>{label}</Link> }))

export function AdminLayout() {
  const { collapsed, toggleSidebar } = useLayoutStore()
  const displayName = useAuthStore((s) => getDisplayName(s.claims))
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // "/tags/3/edit" -> highlight "/tags"
  const activeKey = NAV_ITEMS.find((i) => i.to !== '/' && pathname.startsWith(i.to))?.to ?? '/'

  const handleLogout = () => {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <Layout className="layout">
      {/* In RTL the first child renders on the right-hand side. */}
      <Layout.Sider width={248} collapsedWidth={72} collapsed={collapsed} trigger={null} className="sider">
        <div className="logo">{collapsed ? 'A' : 'ATRA STONES'}</div>
        <Menu mode="inline" selectedKeys={[activeKey]} items={menuItems} className="sider__menu" />
      </Layout.Sider>

      <Layout className="layout">
        <Layout.Header className="topbar">
          <Button type="text" onClick={toggleSidebar} icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} />
          <Dropdown menu={{ items: [{ key: 'logout', icon: <LogoutOutlined />, label: 'خروج', onClick: handleLogout }] }}>
            <div className="topbar__user"><Avatar icon={<UserOutlined />} /><span>{displayName}</span></div>
          </Dropdown>
        </Layout.Header>

        <Layout.Content className="content">
          <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <Outlet />
          </motion.div>
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
