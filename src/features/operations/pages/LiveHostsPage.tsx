import React, { useMemo, useState } from 'react';
import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Avatar, Button, Input, Select, Space, Switch, Table, Tag, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { HostRecord, useSeedStore } from '@/shared/stores/seedData.store';

export const LiveHostsPage: React.FC = () => {
  const navigate = useNavigate();
  const { hosts, toggleHostBoost } = useSeedStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(() => {
    return hosts
      .filter((h) => h.approvalStatus === 'approved')
      .filter((h) =>
        `${h.name} ${h.id} ${h.city} ${h.agencyCode}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      )
      .filter((h) => (statusFilter === 'all' ? true : h.status === statusFilter))
      .filter((h) => (levelFilter === 'all' ? true : String(h.level) === levelFilter));
  }, [hosts, search, statusFilter, levelFilter]);

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
          Live Hosts Directory
        </Typography.Title>
        <Space wrap>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search name, ID, city, agency..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 130 }}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'Online', label: 'Online' },
              { value: 'In Call', label: 'In Call' },
              { value: 'Offline', label: 'Offline' },
            ]}
          />
          <Select
            value={levelFilter}
            onChange={setLevelFilter}
            style={{ width: 130 }}
            options={[
              { value: 'all', label: 'All Levels' },
              { value: '1', label: 'Level 1' },
              { value: '2', label: 'Level 2' },
              { value: '3', label: 'Level 3' },
            ]}
          />
        </Space>
      </div>

      <Table<HostRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={{ pageSize: 10 }}
        columns={[
          {
            title: 'Host',
            render: (_, r) => (
              <Space>
                <Avatar src={r.adminOverrideImageUrl || r.realImageUrl} />
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {r.name}{' '}
                    {r.adminOverrideImageUrl && (
                      <Tag color="magenta" style={{ fontSize: 10 }}>
                        Admin Img
                      </Tag>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: '#9F93C2' }}>
                    {r.id} • {r.city}
                  </div>
                </div>
              </Space>
            ),
          },
          {
            title: 'Level',
            dataIndex: 'level',
            render: (lvl: number) => <Tag color="purple">Level {lvl}</Tag>,
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: HostRecord['status']) => (
              <Tag color={s === 'Online' ? 'green' : s === 'In Call' ? 'magenta' : 'default'}>
                {s}
              </Tag>
            ),
          },
          {
            title: 'Agency',
            dataIndex: 'agencyCode',
            render: (c: string) => <Tag color="cyan">{c}</Tag>,
          },
          {
            title: 'Wallet (Coins)',
            dataIndex: 'walletCoins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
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
              <Button
                size="small"
                className="lv-btn-cyan"
                icon={<EyeOutlined />}
                onClick={() => navigate(`/hosts/${r.id}`)}
              >
                Full Detail
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
};
