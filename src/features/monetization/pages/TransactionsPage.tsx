import React from 'react';
import { Table, Tag, Typography } from 'antd';
import { TransactionRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const TransactionsPage: React.FC = () => {
  const { transactions } = useSeedStore();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Transactions & Double-Entry Ledger
      </Typography.Title>
      <Table<TransactionRecord>
        className="lv-table"
        rowKey="id"
        dataSource={transactions}
        pagination={false}
        columns={[
          { title: 'Txn ID', dataIndex: 'id', render: (v: string) => <span className="tabular-nums" style={{ color: '#00D2FF' }}>{v}</span> },
          { title: 'Type', dataIndex: 'type', render: (t: string) => <Tag color="purple">{t}</Tag> },
          { title: 'Actor', dataIndex: 'actor' },
          { title: 'Counterparty', dataIndex: 'counterparty' },
          {
            title: 'Coins',
            dataIndex: 'coins',
            render: (v: number) => <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>{v.toLocaleString()}</span>,
          },
          {
            title: 'Amount (INR)',
            dataIndex: 'amountInr',
            render: (v: number) => <span className="tabular-nums">₹{v.toLocaleString('en-IN')}</span>,
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (s: string) => <Tag color={s === 'Success' ? 'green' : 'gold'}>{s}</Tag>,
          },
          { title: 'Timestamp', dataIndex: 'createdAt', render: (v: string) => <span className="tabular-nums" style={{ color: '#9F93C2' }}>{v}</span> },
        ]}
      />
    </div>
  );
};
