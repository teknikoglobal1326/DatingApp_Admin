import React, { useState } from 'react';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Space, Table, Tag, Typography, message } from 'antd';
import { WithdrawalRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const WithdrawalsPage: React.FC = () => {
  const { withdrawals, approveWithdrawal, rejectWithdrawal } = useSeedStore();
  const [selected, setSelected] = useState<WithdrawalRecord | null>(null);
  const [utr, setUtr] = useState('');
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Withdrawals & KYC Approval Queue
      </Typography.Title>
      <Table<WithdrawalRecord>
        className="lv-table"
        rowKey="id"
        dataSource={withdrawals}
        pagination={false}
        columns={[
          {
            title: 'Request',
            render: (_, r) => (
              <div>
                <div style={{ fontWeight: 600 }}>{r.hostName}</div>
                <div style={{ fontSize: 11, color: '#9F93C2' }}>
                  {r.id} • {r.method}
                </div>
              </div>
            ),
          },
          {
            title: 'Amount',
            dataIndex: 'amountInr',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                ₹{v.toLocaleString('en-IN')}
              </span>
            ),
          },
          {
            title: 'KYC',
            dataIndex: 'kycStatus',
            render: (s: string) => (
              <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'gold'}>
                {s}
              </Tag>
            ),
          },
          {
            title: 'Payout Status',
            dataIndex: 'payoutStatus',
            render: (s: string, r) => (
              <div>
                <Tag color={s === 'Paid' ? 'green' : s === 'Rejected' ? 'red' : 'magenta'}>
                  {s}
                </Tag>
                {r.utr && <div style={{ fontSize: 11, color: '#9F93C2' }}>UTR: {r.utr}</div>}
              </div>
            ),
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) =>
              r.payoutStatus === 'Pending' ? (
                <Space>
                  <Button
                    size="small"
                    shape="round"
                    className="lv-btn-cyan"
                    icon={<SafetyCertificateOutlined />}
                    onClick={() => {
                      setSelected(r);
                      setUtr('');
                    }}
                  >
                    Review KYC & Pay
                  </Button>
                  <Button
                    size="small"
                    shape="round"
                    danger
                    ghost
                    onClick={() => {
                      rejectWithdrawal(r.id);
                      msgApi.warning(`Rejected ${r.id}`);
                    }}
                  >
                    Reject
                  </Button>
                </Space>
              ) : (
                <span style={{ fontSize: 12, color: '#9F93C2' }}>Completed</span>
              ),
          },
        ]}
      />

      <Modal
        open={Boolean(selected)}
        title={`Review KYC & Pay — ${selected?.hostName ?? ''}`}
        onCancel={() => setSelected(null)}
        onOk={() => {
          if (!selected) return;
          approveWithdrawal(selected.id, utr);
          msgApi.success(`Approved & paid ₹${selected.amountInr.toLocaleString('en-IN')}`);
          setSelected(null);
        }}
        okText="Approve KYC & Mark Paid"
      >
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div><strong>Destination:</strong> {selected.method}</div>
            <div><strong>Masked PAN:</strong> ••••••{selected.panLast4}</div>
            <div><strong>Amount:</strong> ₹{selected.amountInr.toLocaleString('en-IN')}</div>
            <Input
              placeholder="Optional manual UTR reference (auto-generated if blank)"
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
            />
          </div>
        )}
      </Modal>
    </div>
  );
};
