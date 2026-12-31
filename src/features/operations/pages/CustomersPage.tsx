import React, { useMemo, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Select, Space, Table, Tag, Typography, message } from 'antd';
import { WalletTierBadge } from '@/shared/components/WalletTierBadge';
import { CustomerRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CustomersPage: React.FC = () => {
  const { customers, setCustomerStatus, adjustCustomerCoins } = useSeedStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      customers
        .filter((c) =>
          `${c.name} ${c.id} ${c.phone} ${c.city}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((c) => (statusFilter === 'all' ? true : c.status === statusFilter)),
    [customers, search, statusFilter],
  );

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
          Customers
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search customer, ID, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 220 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
        </Space>
      </div>
      <Table<CustomerRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
        columns={[
          {
            title: 'Customer',
            render: (_, r) => (
              <div>
                <Space size={8}>
                  <span style={{ fontWeight: 600 }}>{r.name}</span>
                  <WalletTierBadge coins={r.coinBalance} />
                </Space>
                <div className="tabular-nums" style={{ fontSize: 11, color: '#9F93C2' }}>
                  {r.id} • {r.phone} • {r.city}
                </div>
              </div>
            ),
          },
          {
            title: 'Wallet Balance',
            dataIndex: 'coinBalance',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
              </span>
            ),
          },
          {
            title: 'Total Spent',
            dataIndex: 'totalSpentCoins',
            render: (v: number) => (
              <span className="tabular-nums">{v.toLocaleString()} coins</span>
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
                    adjustCustomerCoins(r.id, 500);
                    msgApi.success(`Credited +500 coins to ${r.name}`);
                  }}
                >
                  +500 Coins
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
