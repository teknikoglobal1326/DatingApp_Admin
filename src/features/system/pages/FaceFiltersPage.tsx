import React, { useMemo, useState } from 'react';
import { DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Select, Space, Switch, Table, Tag, Typography, message } from 'antd';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';
import { FaceFilterRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const FaceFiltersPage: React.FC = () => {
  const { faceFilters, toggleFaceFilter, deleteFaceFilter } = useSeedStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState<FaceFilterRecord | null>(null);
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      faceFilters
        .filter((f) => f.name.toLowerCase().includes(search.toLowerCase()))
        .filter((f) => (catFilter === 'all' ? true : f.category === catFilter)),
    [faceFilters, search, catFilter],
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
          Face Filters & AR Effects
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search filter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />
          <Select
            value={catFilter}
            onChange={setCatFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'Beauty', label: 'Beauty' },
              { value: 'Neon AR', label: 'Neon AR' },
              { value: 'Fun', label: 'Fun' },
            ]}
          />
        </Space>
      </div>
      <Table<FaceFilterRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={false}
        columns={[
          { title: 'Filter Name', dataIndex: 'name', render: (v: string) => <strong>{v}</strong> },
          { title: 'Category', dataIndex: 'category', render: (c: string) => <Tag color="magenta">{c}</Tag> },
          {
            title: 'Active Sessions',
            dataIndex: 'usageCount',
            render: (v: number) => <span className="tabular-nums">{v.toLocaleString()}</span>,
          },
          {
            title: 'Enabled',
            render: (_, r) => (
              <Switch
                checked={r.active}
                onChange={() => {
                  toggleFaceFilter(r.id);
                  msgApi.info(`${r.name} ${r.active ? 'disabled' : 'enabled'}`);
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
                danger
                icon={<DeleteOutlined />}
                onClick={() => setDeleteTarget(r)}
              />
            ),
          },
        ]}
      />

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(reason) => {
          if (!deleteTarget) return;
          deleteFaceFilter(deleteTarget.id, reason);
          msgApi.success(`Deleted "${deleteTarget.name}" & logged`);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
