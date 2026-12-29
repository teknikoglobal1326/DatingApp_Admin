import React from 'react';
import { Button, Table, Tag, Typography, message } from 'antd';
import { RoomRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const LiveRoomsPage: React.FC = () => {
  const { rooms, toggleRoomStatus } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Live Group Rooms
      </Typography.Title>
      <Table<RoomRecord>
        className="lv-table"
        rowKey="id"
        dataSource={rooms}
        pagination={false}
        columns={[
          {
            title: 'Room',
            render: (_, r) => (
              <div>
                <div style={{ fontWeight: 600 }}>{r.title}</div>
                <div style={{ fontSize: 11, color: '#9F93C2' }}>
                  Host: {r.ownerName}
                </div>
              </div>
            ),
          },
          {
            title: 'Type',
            dataIndex: 'type',
            render: (t: string) => <Tag color={t === 'Private' ? 'magenta' : 'cyan'}>{t}</Tag>,
          },
          {
            title: 'Entry Fee',
            dataIndex: 'entryFeeCoins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800' }}>
                {v === 0 ? 'Free' : `${v} coins`}
              </span>
            ),
          },
          {
            title: 'Members',
            render: (_, r) => (
              <span className="tabular-nums">
                {r.membersCount} / {r.maxMembers}
              </span>
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: RoomRecord['status']) => (
              <Tag color={s === 'active' ? 'green' : 'red'}>{s.toUpperCase()}</Tag>
            ),
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) => (
              <Button
                size="small"
                danger={r.status === 'active'}
                onClick={() => {
                  toggleRoomStatus(r.id);
                  msgApi.info(`${r.title} ${r.status === 'active' ? 'closed' : 're-opened'}`);
                }}
              >
                {r.status === 'active' ? 'Force Close' : 'Activate'}
              </Button>
            ),
          },
        ]}
      />
    </div>
  );
};
