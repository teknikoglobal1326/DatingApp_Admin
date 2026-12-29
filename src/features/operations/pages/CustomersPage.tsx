import React from 'react';
import { Button, Space, Table, Tag, Typography, message } from 'antd';
import { CustomerRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CustomersPage: React.FC = () => {
  const { customers, setCustomerStatus, adjustCustomerCoins } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Customers
      </Typography.Title>
      <Table<CustomerRecord>
        className="lv-table"
        rowKey="id"
        dataSource={customers}
        pagination={false}
        columns={[
          {
            title: 'Customer',
            render: (_, r) => (
              <div>
                <div style={{ fontWeight: 600 }}>{r.name}</div>
                <div className="tabular-nums" style={{ fontSize: 11, color: '#9F93C2' }}>
                  {r.id} • {r.phone}
                </div>
              </div>
            ),
          },
          { title: 'City', dataIndex: 'city' },
          {
            title: 'Coin Balance',
            dataIndex: 'coinBalance',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
              </span>
            ),
          },
          {
            title: 'Total Spent',
            dataIndex: 'totalSpentInr',
            render: (v: number) => (
              <span className="tabular-nums">₹{v.toLocaleString('en-IN')}</span>
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: CustomerRecord['status']) => (
              <Tag color={s === 'active' ? 'green' : 'red'}>{s.toUpperCase()}</Tag>
            ),
          },
          {
            title: 'Actions',
            align: 'right',
            render: (_, r) => (
              <Space>
                <Button
                  size="small"
                  className="lv-btn-cyan"
                  onClick={() => {
                    adjustCustomerCoins(r.id, 100);
                    msgApi.success(`Credited +100 coins to ${r.name}`);
                  }}
                >
                  +100 Coins
                </Button>
                <Button
                  size="small"
                  danger={r.status === 'active'}
                  onClick={() => {
                    const next = r.status === 'active' ? 'suspended' : 'active';
                    setCustomerStatus(r.id, next);
                    msgApi.info(`${r.name} marked ${next}`);
                  }}
                >
                  {r.status === 'active' ? 'Suspend' : 'Activate'}
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </div>
  );
};
