import React, { useMemo, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Select, Space, Table, Tag, Typography, message } from 'antd';
import { AgencyRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const AgenciesPage: React.FC = () => {
  const { agencies, verifyAgency, toggleAgencyStatus } = useSeedStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      agencies
        .filter((a) =>
          `${a.name} ${a.code} ${a.ownerName}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((a) => (statusFilter === 'all' ? true : a.status === statusFilter)),
    [agencies, search, statusFilter],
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
          Agencies
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search agency, code, owner..."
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
              { value: 'verified', label: 'Verified' },
              { value: 'pending', label: 'Pending' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
        </Space>
      </div>
      <Table<AgencyRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={false}
        columns={[
          {
            title: 'Agency',
            render: (_, r) => (
              <div>
                <div style={{ fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: '#9F93C2' }}>
                  {r.code} • Owner: {r.ownerName}
                </div>
              </div>
            ),
          },
          {
            title: 'Mapped Hosts',
            dataIndex: 'mappedHosts',
            render: (v: number) => <span className="tabular-nums">{v}</span>,
          },
          {
            title: 'Commission',
            dataIndex: 'commissionPct',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#00D2FF', fontWeight: 600 }}>
                {v}%
              </span>
            ),
          },
          {
            title: 'Total Revenue (Coins)',
            dataIndex: 'totalRevenueCoins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
              </span>
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: AgencyRecord['status']) => (
              <Tag color={s === 'verified' ? 'green' : s === 'pending' ? 'gold' : 'red'}>
                {s.toUpperCase()}
              </Tag>
            ),
          },
          {
            title: 'Actions',
            align: 'right',
            render: (_, r) => (
              <Space>
                {r.status === 'pending' && (
                  <Button
                    size="small"
                    className="lv-btn-cyan"
                    onClick={() => {
                      verifyAgency(r.id);
                      msgApi.success(`${r.name} verified`);
                    }}
                  >
                    Verify
                  </Button>
                )}
                <Button
                  size="small"
                  danger={r.status !== 'suspended'}
                  onClick={() => {
                    toggleAgencyStatus(r.id);
                    msgApi.info(`${r.name} status updated`);
                  }}
                >
                  {r.status === 'suspended' ? 'Activate' : 'Suspend'}
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </div>
  );
};
