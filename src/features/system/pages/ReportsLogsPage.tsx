import React from 'react';
import { Table, Tag, Typography } from 'antd';
import { ReportLogRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const ReportsLogsPage: React.FC = () => {
  const { reportsLogs } = useSeedStore();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Moderation Reports & Immutable Audit Logs
      </Typography.Title>
      <Table<ReportLogRecord>
        className="lv-table"
        rowKey="id"
        dataSource={reportsLogs}
        pagination={false}
        columns={[
          {
            title: 'Kind',
            dataIndex: 'kind',
            render: (k: string) => <Tag color={k === 'Report' ? 'magenta' : 'cyan'}>{k}</Tag>,
          },
          { title: 'Actor', dataIndex: 'actor' },
          { title: 'Action', dataIndex: 'action', render: (a: string) => <code>{a}</code> },
          { title: 'Target', dataIndex: 'target' },
          {
            title: 'Severity',
            dataIndex: 'severity',
            render: (s: string) => (
              <Tag color={s === 'High' ? 'red' : s === 'Warning' ? 'gold' : 'blue'}>{s}</Tag>
            ),
          },
          { title: 'Timestamp', dataIndex: 'createdAt', render: (v: string) => <span className="tabular-nums" style={{ color: '#9F93C2' }}>{v}</span> },
        ]}
      />
    </div>
  );
};
