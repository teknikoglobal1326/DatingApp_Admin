import React, { useMemo, useState } from 'react';
import { CheckOutlined, CloseOutlined, SearchOutlined } from '@ant-design/icons';
import { Avatar, Button, Input, Select, Space, Table, Tag, Typography, message } from 'antd';
import { HostRecord, useSeedStore } from '@/shared/stores/seedData.store';

export const HostApprovalsPage: React.FC = () => {
  const { hosts, approveHost, rejectHost } = useSeedStore();
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [msgApi, contextHolder] = message.useMessage();

  const pending = useMemo(
    () =>
      hosts
        .filter((h) => h.approvalStatus === 'pending')
        .filter((h) =>
          `${h.name} ${h.phone} ${h.agencyCode}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((h) => (cityFilter === 'all' ? true : h.city === cityFilter)),
    [hosts, search, cityFilter],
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
          Host Approvals Queue (Basic Signup Only)
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search name, phone, agency..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 220 }}
          />
          <Select
            value={cityFilter}
            onChange={setCityFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'All Cities' },
              { value: 'Mumbai', label: 'Mumbai' },
              { value: 'Delhi NCR', label: 'Delhi NCR' },
              { value: 'Bengaluru', label: 'Bengaluru' },
            ]}
          />
        </Space>
      </div>
      <Table<HostRecord>
        className="lv-table"
        rowKey="id"
        dataSource={pending}
        pagination={false}
        columns={[
          {
            title: 'Applicant',
            render: (_, r) => (
              <Space>
                <Avatar src={r.realImageUrl} />
                <div>
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div className="tabular-nums" style={{ fontSize: 11, color: '#9F93C2' }}>
                    {r.phone}
                  </div>
                </div>
              </Space>
            ),
          },
          { title: 'City', dataIndex: 'city' },
          {
            title: 'Languages',
            dataIndex: 'languages',
            render: (langs: string[]) => langs.join(', '),
          },
          {
            title: 'Agency',
            dataIndex: 'agencyCode',
            render: (c: string) => <Tag color="purple">{c}</Tag>,
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) => (
              <Space>
                <Button
                  size="small"
                  shape="round"
                  icon={<CheckOutlined />}
                  onClick={() => {
                    approveHost(r.id);
                    msgApi.success(`${r.name} approved`);
                  }}
                  style={{
                    background: 'rgba(0, 230, 118, 0.14)',
                    borderColor: '#00E676',
                    color: '#00E676',
                  }}
                >
                  Approve
                </Button>
                <Button
                  size="small"
                  shape="round"
                  danger
                  ghost
                  icon={<CloseOutlined />}
                  onClick={() => {
                    rejectHost(r.id);
                    msgApi.warning(`${r.name} rejected`);
                  }}
                >
                  Reject
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </div>
  );
};
