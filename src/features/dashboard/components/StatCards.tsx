import type { ReactNode } from 'react'
import { DollarOutlined, GoldOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons'
import { motion } from 'framer-motion'
import { formatNumber, formatToman } from '@/core/lib/format'
import { SAMPLE_STATS } from '../sample-data'

const ICONS: Record<(typeof SAMPLE_STATS)[number]['key'], ReactNode> = {
  revenue: <DollarOutlined />, orders: <ShoppingCartOutlined />, users: <TeamOutlined />, products: <GoldOutlined />,
}

export function StatCards() {
  return (
    <div className="stat-grid">
      {SAMPLE_STATS.map((stat, i) => (
        <motion.div key={stat.key} className="panel stat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
          <div className="stat__icon">{ICONS[stat.key]}</div>
          <div>
            <div className="stat__title">{stat.title}</div>
            <div className="stat__value">{'money' in stat ? formatToman(stat.value) : formatNumber(stat.value)}</div>
            <div className="stat__delta">↑ {stat.delta} نسبت به هفته قبل</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
