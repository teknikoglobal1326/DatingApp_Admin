import React, { useMemo, useState } from 'react';
import { SafetyCertificateOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Select, Space, Table, Tag, Typography, message } from 'antd';
import { WithdrawalRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const WithdrawalsPage: React.FC = () => {
  const { withdrawals, coinValueInr, approveWithdrawal, rejectWithdrawal } = useSeedStore();
  const [selected, setSelected] = useState<WithdrawalRecord | null>(null);
  const [utr, setUtr] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      withdrawals
        .filter((w) =>
          `${w.id} ${w.hostName} ${w.method}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((w) => (statusFilter === 'all' ? true : w.payoutStatus === statusFilter)),
    [withdrawals, search, statusFilter],
  );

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
          Withdrawals & KYC Approval Queue
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search host, ID, UPI..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 220 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'Pending', label: 'Pending' },
              { value: 'Paid', label: 'Paid' },
              { value: 'Rejected', label: 'Rejected' },
            ]}
          />
        </Space>
      </div>
      <Table<WithdrawalRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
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
            title: 'Coins / Payout (INR)',
            render: (_, r) => (
              <div>
                <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                  {r.coins.toLocaleString()} coins
                </span>
                <div className="tabular-nums" style={{ fontSize: 11, color: '#00E676' }}>
                  ₹{(r.coins * coinValueInr).toLocaleString('en-IN')} (@ ₹{coinValueInr}/coin)
                </div>
              </div>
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
          msgApi.success(
            `Approved & paid ₹${(selected.coins * coinValueInr).toLocaleString('en-IN')}`,
          );
          setSelected(null);
        }}
        okText="Approve KYC & Mark Paid"
      >
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div><strong>Destination:</strong> {selected.method}</div>
            <div><strong>Masked PAN:</strong> ••••••{selected.panLast4}</div>
            <div>
              <strong>Payout:</strong> {selected.coins.toLocaleString()} coins = ₹
              {(selected.coins * coinValueInr).toLocaleString('en-IN')}
            </div>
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
