import React, { useMemo, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Input, Select, Space, Table, Tag, Typography } from 'antd';
import { AuditLogRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const ReportsLogsPage: React.FC = () => {
  const { auditLogs } = useSeedStore();
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState('all');

  const filtered = useMemo(
    () =>
      auditLogs
        .filter((l) =>
          `${l.actorName} ${l.module} ${l.action} ${l.target} ${l.details}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((l) => (kindFilter === 'all' ? true : l.kind === kindFilter)),
    [auditLogs, search, kindFilter],
  );

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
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
        <div>
          <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
            Admin Activity Audit Logs & Deletion History
          </Typography.Title>
          <Typography.Text style={{ fontSize: 12, color: '#9F93C2' }}>
            Tracks every member action, modification, and deletion with timestamp
          </Typography.Text>
        </div>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search actor, module, target..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
          <Select
            value={kindFilter}
            onChange={setKindFilter}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'All Entries' },
              { value: 'Audit', label: 'Activity Audit' },
              { value: 'Deletion', label: 'Deletion History' },
              { value: 'Report', label: 'User Reports' },
            ]}
          />
        </Space>
      </div>

      <Table<AuditLogRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={{ pageSize: 12 }}
        columns={[
          {
            title: 'Type',
            dataIndex: 'kind',
            render: (k: string) => (
              <Tag color={k === 'Deletion' ? 'red' : k === 'Report' ? 'magenta' : 'cyan'}>
                {k}
              </Tag>
            ),
          },
          {
            title: 'Member',
            render: (_, r) => (
              <div>
                <div style={{ fontWeight: 600 }}>{r.actorName}</div>
                <div style={{ fontSize: 11, color: '#9F93C2' }}>{r.actorRole}</div>
              </div>
            ),
          },
          { title: 'Module', dataIndex: 'module', render: (m: string) => <Tag color="purple">{m}</Tag> },
          { title: 'Action', dataIndex: 'action', render: (a: string) => <code>{a}</code> },
          { title: 'Target', dataIndex: 'target' },
          { title: 'Details / Reason', dataIndex: 'details' },
          {
            title: 'Timestamp',
            dataIndex: 'createdAt',
            render: (v: string) => <span className="tabular-nums" style={{ color: '#9F93C2' }}>{v}</span>,
          },
        ]}
      />
    </div>
  );
};
