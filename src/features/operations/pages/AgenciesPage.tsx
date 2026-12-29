import React from 'react';
import { Button, Space, Table, Tag, Typography, message } from 'antd';
import { AgencyRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const AgenciesPage: React.FC = () => {
  const { agencies, verifyAgency, toggleAgencyStatus } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Agencies
      </Typography.Title>
      <Table<AgencyRecord>
        className="lv-table"
        rowKey="id"
        dataSource={agencies}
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
            title: 'Total Revenue',
            dataIndex: 'totalRevenueInr',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                ₹{v.toLocaleString('en-IN')}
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
