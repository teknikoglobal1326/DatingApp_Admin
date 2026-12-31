import React, { useState } from 'react';
import {
  ArrowLeftOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Col,
  Input,
  Row,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
  message,
} from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const HostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    hosts,
    hostLevels,
    serviceTransactions,
    walletTransactions,
    coinValueInr,
    setHostOverrideImage,
    promoteHostLevel,
    toggleHostBoost,
  } = useSeedStore();

  const host = hosts.find((h) => h.id === id);
  const [overrideInput, setOverrideInput] = useState(
    host?.adminOverrideImageUrl ?? '',
  );
  const [msgApi, contextHolder] = message.useMessage();

  if (!host) {
    return (
      <div className="lv-glass-card" style={{ padding: 24 }}>
        <Typography.Title level={4} style={{ color: '#F8F7FF' }}>
          Host not found
        </Typography.Title>
        <Button onClick={() => navigate('/hosts')}>Back to Live Hosts</Button>
      </div>
    );
  }

  const userVisibleImage = host.adminOverrideImageUrl || host.realImageUrl;
  const hostServices = serviceTransactions.filter((s) => s.hostName === host.name);
  const hostWalletLogs = walletTransactions.filter((w) => w.actorName === host.name);

  return (
    <div>
      {contextHolder}
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/hosts')}
        style={{ marginBottom: 14 }}
      >
        Back to Hosts
      </Button>

      {/* Profile Header + Image Override */}
      <div className="lv-glass-card" style={{ padding: 20, marginBottom: 16 }}>
        <Row gutter={[20, 20]} align="middle">
          <Col xs={24} md={12}>
            <Space size={16} align="start">
              <Avatar
                size={76}
                src={userVisibleImage}
                style={{
                  border: '2px solid #FF0080',
                  background: '#1A0B38',
                }}
              />
              <div>
                <Space>
                  <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
                    {host.name}
                  </Typography.Title>
                  <Tag color="magenta">Level {host.level}</Tag>
                  <Tag color={host.status === 'Online' ? 'green' : 'cyan'}>
                    {host.status}
                  </Tag>
                </Space>
                <div style={{ color: '#9F93C2', fontSize: 12, marginTop: 4 }}>
                  {host.id} • {host.city} • {host.phone} • Agency:{' '}
                  <Tag color="purple">{host.agencyCode}</Tag>
                </div>
                <div style={{ color: '#9F93C2', fontSize: 12, marginTop: 4 }}>
                  Languages: {host.languages.join(', ')} • Rating: {host.rating}★
                </div>
                <Space style={{ marginTop: 10 }}>
                  <Select
                    size="small"
                    value={host.level}
                    style={{ width: 170 }}
                    onChange={(nextLvl) => {
                      promoteHostLevel(host.id, nextLvl);
                      msgApi.success(
                        `Updated ${host.name} to Level ${nextLvl} & credited level bonus coins`,
                      );
                    }}
                    options={hostLevels.map((l) => ({
                      value: l.level,
                      label: `Level ${l.level} (+${l.levelUpBonusCoins}c bonus)`,
                    }))}
                  />
                  <Button
                    size="small"
                    icon={<RiseOutlined />}
                    onClick={() => toggleHostBoost(host.id)}
                    className={host.boosted ? 'lv-btn-gradient' : 'lv-btn-cyan'}
                  >
                    {host.boosted ? 'Boosted' : 'Boost Host'}
                  </Button>
                </Space>
              </div>
            </Space>
          </Col>

          <Col xs={24} md={12}>
            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'rgba(10, 1, 24, 0.55)',
                border: '1px solid rgba(139, 92, 246, 0.22)',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
                User-Visible Host Image{' '}
                {host.adminOverrideImageUrl ? (
                  <Tag color="magenta" icon={<CheckCircleOutlined />}>
                    Admin Override Active
                  </Tag>
                ) : (
                  <Tag color="cyan">Showing Real Upload</Tag>
                )}
              </div>
              <Space style={{ marginBottom: 8 }}>
                <div style={{ textAlign: 'center' }}>
                  <Avatar size={44} src={host.realImageUrl} />
                  <div style={{ fontSize: 10, color: '#9F93C2' }}>Real Upload</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Avatar size={44} src={userVisibleImage} />
                  <div style={{ fontSize: 10, color: '#00D2FF' }}>User Sees</div>
                </div>
              </Space>
              <Space.Compact style={{ width: '100%' }}>
                <Input
                  size="small"
                  placeholder="Paste admin override image URL..."
                  value={overrideInput}
                  onChange={(e) => setOverrideInput(e.target.value)}
                />
                <Button
                  size="small"
                  type="primary"
                  className="lv-btn-gradient"
                  onClick={() => {
                    setHostOverrideImage(host.id, overrideInput.trim());
                    msgApi.success('User-visible host image updated');
                  }}
                >
                  Apply
                </Button>
                {host.adminOverrideImageUrl && (
                  <Button
                    size="small"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => {
                      setOverrideInput('');
                      setHostOverrideImage(host.id, undefined);
                      msgApi.info('Reverted to host real image');
                    }}
                  />
                )}
              </Space.Compact>
            </div>
          </Col>
        </Row>
      </div>

      {/* KPI Row */}
      <Row gutter={[14, 14]} style={{ marginBottom: 16 }}>
        <Col xs={12} md={6}>
          <div className="lv-glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: '#9F93C2' }}>Total Calls & Mins</div>
            <div className="tabular-nums" style={{ fontSize: 22, fontWeight: 700 }}>
              {host.totalCalls} calls
            </div>
            <div style={{ fontSize: 11, color: '#00D2FF' }}>
              {host.totalCallMinutes.toLocaleString()} minutes billed
            </div>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="lv-glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: '#9F93C2' }}>Total 1:1 Chats</div>
            <div className="tabular-nums" style={{ fontSize: 22, fontWeight: 700 }}>
              {host.totalChats.toLocaleString()}
            </div>
            <div style={{ fontSize: 11, color: '#8B5CF6' }}>Active conversations</div>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="lv-glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: '#9F93C2' }}>Wallet Balance</div>
            <div className="tabular-nums" style={{ fontSize: 22, fontWeight: 700, color: '#FFB800' }}>
              {host.walletCoins.toLocaleString()} coins
            </div>
            <div style={{ fontSize: 11, color: '#9F93C2' }}>
              ≈ ₹{(host.walletCoins * coinValueInr).toLocaleString('en-IN')}
            </div>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="lv-glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: '#9F93C2' }}>Lifetime Earned</div>
            <div className="tabular-nums" style={{ fontSize: 22, fontWeight: 700, color: '#00E676' }}>
              {host.totalEarnedCoins.toLocaleString()} coins
            </div>
            <div style={{ fontSize: 11, color: '#9F93C2' }}>
              ≈ ₹{(host.totalEarnedCoins * coinValueInr).toLocaleString('en-IN')}
            </div>
          </div>
        </Col>
      </Row>

      {/* Tabs */}
      <div className="lv-glass-card" style={{ padding: 20 }}>
        <Tabs
          items={[
            {
              key: 'services',
              label: `Calls, Chats & Gifts (${hostServices.length})`,
              children: (
                <Table
                  className="lv-table"
                  rowKey="id"
                  dataSource={hostServices}
                  pagination={false}
                  columns={[
                    { title: 'ID', dataIndex: 'id' },
                    { title: 'Service', dataIndex: 'serviceType', render: (t: string) => <Tag color="magenta">{t}</Tag> },
                    { title: 'Customer', dataIndex: 'customerName' },
                    { title: 'Slab / Item', dataIndex: 'slabOrItem' },
                    {
                      title: 'Host Credited',
                      dataIndex: 'hostCreditedCoins',
                      render: (v: number) => <span style={{ color: '#00E676', fontWeight: 700 }}>{v} coins</span>,
                    },
                    { title: 'Time', dataIndex: 'createdAt' },
                  ]}
                />
              ),
            },
            {
              key: 'wallet',
              label: `Wallet & Level Bonus History (${hostWalletLogs.length})`,
              children: (
                <Table
                  className="lv-table"
                  rowKey="id"
                  dataSource={hostWalletLogs}
                  pagination={false}
                  columns={[
                    { title: 'ID', dataIndex: 'id' },
                    { title: 'Type', dataIndex: 'type', render: (t: string) => <Tag color="gold">{t}</Tag> },
                    { title: 'Coins', dataIndex: 'coins', render: (v: number) => `${v} coins` },
                    { title: 'Reference', dataIndex: 'gatewayOrRef' },
                    { title: 'Time', dataIndex: 'createdAt' },
                  ]}
                />
              ),
            },
            {
              key: 'kyc',
              label: 'KYC & Bank Details',
              children: (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div><strong>Masked PAN:</strong> ••••••{host.panLast4}</div>
                  <div><strong>Bank / UPI:</strong> {host.bankMasked}</div>
                  <div><strong>Approval Status:</strong> <Tag color="green">{host.approvalStatus.toUpperCase()}</Tag></div>
                </div>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
};

