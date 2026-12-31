import React, { useMemo, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Input, Segmented, Select, Space, Table, Tabs, Tag, Typography } from 'antd';
import {
  ServiceTransactionRecord,
  WalletTransactionRecord,
} from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

type AccountView = 'Customer' | 'Host';

export const TransactionsPage: React.FC = () => {
  const { serviceTransactions, walletTransactions, coinValueInr } = useSeedStore();
  const [accountView, setAccountView] = useState<AccountView>('Customer');
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [walletTypeFilter, setWalletTypeFilter] = useState('all');

  const filteredServices = useMemo(
    () =>
      serviceTransactions
        .filter((s) =>
          `${s.id} ${s.customerName} ${s.hostName} ${s.slabOrItem}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((s) => (serviceFilter === 'all' ? true : s.serviceType === serviceFilter)),
    [serviceTransactions, search, serviceFilter],
  );

  const filteredWallet = useMemo(
    () =>
      walletTransactions
        .filter((w) => w.userType === accountView)
        .filter((w) =>
          `${w.id} ${w.actorName} ${w.gatewayOrRef}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter((w) => (walletTypeFilter === 'all' ? true : w.type === walletTypeFilter)),
    [walletTransactions, accountView, search, walletTypeFilter],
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
            Transactions — {accountView} View
          </Typography.Title>
          <Typography.Text style={{ fontSize: 12, color: '#9F93C2' }}>
            Separated Service Transactions & Wallet Transactions for Customer (User) and Host
          </Typography.Text>
        </div>

        <Space wrap>
          <Segmented<AccountView>
            value={accountView}
            onChange={(val) => {
              setAccountView(val);
              setWalletTypeFilter('all');
            }}
            options={[
              { label: 'User (Customer)', value: 'Customer' },
              { label: 'Host', value: 'Host' },
            ]}
          />
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search txn ID, user, host, ref..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
        </Space>
      </div>

      <Tabs
        items={[
          {
            key: 'service',
            label: `${accountView} Service Transactions (${filteredServices.length})`,
            children: (
              <div>
                <Space style={{ marginBottom: 12 }}>
                  <Select
                    value={serviceFilter}
                    onChange={setServiceFilter}
                    style={{ width: 170 }}
                    options={[
                      { value: 'all', label: 'All Services' },
                      { value: 'Video Call', label: 'Video Call' },
                      { value: '1:1 Chat', label: '1:1 Chat (Per-Min)' },
                      { value: 'Virtual Gift', label: 'Virtual Gift' },
                    ]}
                  />
                </Space>
                <Table<ServiceTransactionRecord>
                  className="lv-table"
                  rowKey="id"
                  dataSource={filteredServices}
                  pagination={false}
                  columns={[
                    {
                      title: 'Txn ID',
                      dataIndex: 'id',
                      render: (v: string) => (
                        <span className="tabular-nums" style={{ color: '#00D2FF' }}>
                          {v}
                        </span>
                      ),
                    },
                    {
                      title: 'Service',
                      dataIndex: 'serviceType',
                      render: (t: string) => <Tag color="magenta">{t}</Tag>,
                    },
                    ...(accountView === 'Customer'
                      ? [
                          { title: 'User (Payer)', dataIndex: 'customerName' },
                          {
                            title: 'Host',
                            render: (_: unknown, r: ServiceTransactionRecord) => (
                              <span>
                                {r.hostName} <Tag color="purple">L{r.hostLevel}</Tag>
                              </span>
                            ),
                          },
                        ]
                      : [
                          {
                            title: 'Host (Earner)',
                            render: (_: unknown, r: ServiceTransactionRecord) => (
                              <span>
                                {r.hostName} <Tag color="purple">L{r.hostLevel}</Tag>
                              </span>
                            ),
                          },
                          { title: 'From User', dataIndex: 'customerName' },
                        ]),
                    { title: 'Slab / Item', dataIndex: 'slabOrItem' },
                    ...(accountView === 'Customer'
                      ? [
                          {
                            title: 'User Debited',
                            dataIndex: 'userPaidCoins',
                            render: (v: number) => (
                              <span
                                className="tabular-nums"
                                style={{ color: '#FF5CB8', fontWeight: 700 }}
                              >
                                -{v} coins
                              </span>
                            ),
                          },
                        ]
                      : [
                          {
                            title: 'Host Credited',
                            dataIndex: 'hostCreditedCoins',
                            render: (v: number) => (
                              <span
                                className="tabular-nums"
                                style={{ color: '#00E676', fontWeight: 700 }}
                              >
                                +{v} coins
                              </span>
                            ),
                          },
                        ]),
                    {
                      title: 'Admin Comm.',
                      dataIndex: 'adminCommissionCoins',
                      render: (v: number) => (
                        <span
                          className="tabular-nums"
                          style={{ color: '#FFB800', fontWeight: 700 }}
                        >
                          {v} coins (₹{(v * coinValueInr).toLocaleString('en-IN')})
                        </span>
                      ),
                    },
                    {
                      title: 'Time',
                      dataIndex: 'createdAt',
                      render: (v: string) => (
                        <span className="tabular-nums" style={{ color: '#9F93C2' }}>
                          {v}
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
            ),
          },
          {
            key: 'wallet',
            label: `${accountView} Wallet Transactions (${filteredWallet.length})`,
            children: (
              <div>
                <Space style={{ marginBottom: 12 }}>
                  <Select
                    value={walletTypeFilter}
                    onChange={setWalletTypeFilter}
                    style={{ width: 190 }}
                    options={
                      accountView === 'Customer'
                        ? [
                            { value: 'all', label: 'All User Wallet Types' },
                            { value: 'Coin Recharge', label: 'Coin Recharge' },
                            { value: 'Admin Adjustment', label: 'Admin Adjustment' },
                            { value: 'Refund', label: 'Refund' },
                          ]
                        : [
                            { value: 'all', label: 'All Host Wallet Types' },
                            { value: 'Level Bonus', label: 'Level Bonus' },
                            { value: 'Withdrawal', label: 'Withdrawal' },
                            { value: 'Admin Adjustment', label: 'Admin Adjustment' },
                          ]
                    }
                  />
                </Space>
                <Table<WalletTransactionRecord>
                  className="lv-table"
                  rowKey="id"
                  dataSource={filteredWallet}
                  pagination={false}
                  columns={[
                    {
                      title: 'Txn ID',
                      dataIndex: 'id',
                      render: (v: string) => (
                        <span className="tabular-nums" style={{ color: '#00D2FF' }}>
                          {v}
                        </span>
                      ),
                    },
                    {
                      title: 'Type',
                      dataIndex: 'type',
                      render: (t: string) => <Tag color="gold">{t}</Tag>,
                    },
                    { title: accountView, dataIndex: 'actorName' },
                    {
                      title: 'Coins',
                      dataIndex: 'coins',
                      render: (v: number) => (
                        <span
                          className="tabular-nums"
                          style={{ color: '#FFB800', fontWeight: 700 }}
                        >
                          {v > 0 ? `+${v}` : v} coins
                        </span>
                      ),
                    },
                    {
                      title: 'INR Amount',
                      dataIndex: 'amountInr',
                      render: (v?: number) =>
                        v ? `₹${v.toLocaleString('en-IN')}` : '—',
                    },
                    { title: 'Gateway / Ref', dataIndex: 'gatewayOrRef' },
                    {
                      title: 'Status',
                      dataIndex: 'status',
                      render: (s: string) => (
                        <Tag color={s === 'Success' ? 'green' : 'gold'}>{s}</Tag>
                      ),
                    },
                    {
                      title: 'Time',
                      dataIndex: 'createdAt',
                      render: (v: string) => (
                        <span className="tabular-nums" style={{ color: '#9F93C2' }}>
                          {v}
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
};
