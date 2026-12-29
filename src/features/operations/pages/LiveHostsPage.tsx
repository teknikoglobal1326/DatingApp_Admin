import React from 'react';
import { Avatar, Button, Space, Switch, Table, Tag, Typography, message } from 'antd';
import { HostRecord, useSeedStore } from '@/shared/stores/seedData.store';

export const LiveHostsPage: React.FC = () => {
  const { hosts, toggleHostBoost } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();
  const approvedHosts = hosts.filter((h) => h.approvalStatus === 'approved');

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
            Live Hosts Directory
          </Typography.Title>
          <Typography.Text style={{ color: '#9F93C2', fontSize: 12 }}>
            Active & approved hosts with rate cards, boost toggles, and earnings
          </Typography.Text>
        </div>
      </div>

      <Table<HostRecord>
        className="lv-table"
        rowKey="id"
        dataSource={approvedHosts}
        pagination={false}
        columns={[
          {
            title: 'Host',
            render: (_, r) => (
              <Space>
                <Avatar
                  style={{
                    background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
                    fontWeight: 700,
                  }}
                >
                  {r.initials}
                </Avatar>
                <div>
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: '#9F93C2' }}>
                    {r.id} • {r.city}
                  </div>
                </div>
              </Space>
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: HostRecord['status']) => (
              <Tag
                color={s === 'Online' ? 'green' : s === 'In Call' ? 'magenta' : 'default'}
                style={{ borderRadius: 999 }}
              >
                {s}
              </Tag>
            ),
          },
          {
            title: 'Agency',
            dataIndex: 'agencyCode',
            render: (c: string) => <Tag color="purple">{c}</Tag>,
          },
          {
            title: 'Video / Chat Rate',
            render: (_, r) => (
              <span className="tabular-nums" style={{ color: '#00D2FF' }}>
                {r.videoRatePerMin}c/min • {r.chatRatePerMsg}c/msg
              </span>
            ),
          },
          {
            title: 'Earnings',
            dataIndex: 'totalEarningsInr',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                ₹{v.toLocaleString('en-IN')}
              </span>
            ),
          },
          {
            title: 'Boost',
            render: (_, r) => (
              <Switch
                checked={r.boosted}
                onChange={() => {
                  toggleHostBoost(r.id);
                  msgApi.info(`${r.name} boost ${r.boosted ? 'disabled' : 'enabled'}`);
                }}
              />
            ),
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) => (
              <Button size="small" className="lv-btn-cyan">
                Inspect ({r.rating}★)
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
};
