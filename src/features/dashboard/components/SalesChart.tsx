import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatToman } from '@/core/lib/format'
import { SAMPLE_SALES } from '../sample-data'

export function SalesChart() {
  return (
    <div className="panel">
      <h3>نمودار فروش</h3>
      <div style={{ height: 280, direction: 'ltr' }}>
        <ResponsiveContainer>
          <AreaChart data={SAMPLE_SALES}>
            <defs>
              <linearGradient id="sales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d9a441" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#d9a441" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="day" stroke="#8a8372" />
            <YAxis stroke="#8a8372" tickFormatter={(v: number) => `${v / 1_000_000}M`} />
            <Tooltip formatter={(v) => formatToman(Number(v))} contentStyle={{ background: '#0f1522', border: '1px solid #3a3220' }} />
            <Area type="monotone" dataKey="total" stroke="#d9a441" strokeWidth={2} fill="url(#sales)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
