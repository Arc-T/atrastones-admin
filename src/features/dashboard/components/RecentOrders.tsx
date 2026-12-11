import { Table, Tag } from 'antd'
import { formatToman } from '@/core/lib/format'
import { SAMPLE_ORDERS } from '../sample-data'

type Row = (typeof SAMPLE_ORDERS)[number]

const STATUS: Record<Row['status'], { label: string; color: string }> = {
  processing: { label: 'در حال پردازش', color: 'blue' },
  shipped: { label: 'ارسال شد', color: 'green' },
  paid: { label: 'پرداخت شد', color: 'purple' },
}

export function RecentOrders() {
  return (
    <div className="panel">
      <h3>آخرین سفارش‌ها</h3>
      <Table<Row>
        size="small" pagination={false} rowKey="id" dataSource={[...SAMPLE_ORDERS]}
        columns={[
          { title: '#', dataIndex: 'id' },
          { title: 'کاربر', dataIndex: 'customer' },
          { title: 'مبلغ', dataIndex: 'amount', render: formatToman },
          { title: 'وضعیت', dataIndex: 'status', render: (s: Row['status']) => <Tag color={STATUS[s].color}>{STATUS[s].label}</Tag> },
        ]}
      />
    </div>
  )
}
