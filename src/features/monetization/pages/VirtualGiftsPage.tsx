import React from 'react';
import { Switch, Table, Tag, Typography, message } from 'antd';
import { VirtualGiftRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const VirtualGiftsPage: React.FC = () => {
  const { gifts, toggleGift } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Virtual Gifts Catalogue
      </Typography.Title>
      <Table<VirtualGiftRecord>
        className="lv-table"
        rowKey="id"
        dataSource={gifts}
        pagination={false}
        columns={[
          { title: 'Gift Name', dataIndex: 'name', render: (v: string) => <strong>{v}</strong> },
          { title: 'Category', dataIndex: 'category', render: (c: string) => <Tag color="purple">{c}</Tag> },
          {
            title: 'Price',
            dataIndex: 'coins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
              </span>
            ),
          },
          {
            title: 'Animation',
            dataIndex: 'animationType',
            render: (a: string) => <Tag color="cyan">{a}</Tag>,
          },
          {
            title: 'Active',
            render: (_, r) => (
              <Switch
                checked={r.active}
                onChange={() => {
                  toggleGift(r.id);
                  msgApi.info(`${r.name} toggled`);
                }}
              />
            ),
          },
        ]}
      />
    </div>
  );
};
