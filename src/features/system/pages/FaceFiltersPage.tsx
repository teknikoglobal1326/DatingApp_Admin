import React from 'react';
import { Switch, Table, Tag, Typography, message } from 'antd';
import { FaceFilterRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const FaceFiltersPage: React.FC = () => {
  const { faceFilters, toggleFaceFilter } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Face Filters & AR Effects
      </Typography.Title>
      <Table<FaceFilterRecord>
        className="lv-table"
        rowKey="id"
        dataSource={faceFilters}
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
        ]}
      />
    </div>
  );
};
