import React, { useState } from 'react';
import {
  CheckOutlined,
  CloseOutlined,
  EditOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Col,
  Modal,
  Row,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { HostRecord, WithdrawalRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

type TimeRange = 'Today' | '7D' | '30D';

const revenueSeries: Record<
  TimeRange,
  Array<{ label: string; video: number; gifts: number; chat: number }>
> = {
  Today: [
    { label: '08:00', video: 42000, gifts: 18500, chat: 11200 },
    { label: '11:00', video: 68000, gifts: 29400, chat: 16800 },
    { label: '14:00', video: 81500, gifts: 35200, chat: 21400 },
    { label: '17:00', video: 96000, gifts: 44100, chat: 25900 },
    { label: '20:00', video: 148000, gifts: 67800, chat: 38200 },
    { label: '23:00', video: 179000, gifts: 81200, chat: 44900 },
  ],
  '7D': [
    { label: 'Mon', video: 142000, gifts: 68000, chat: 39000 },
    { label: 'Tue', video: 165000, gifts: 74000, chat: 42500 },
    { label: 'Wed', video: 158000, gifts: 71000, chat: 41000 },
    { label: 'Thu', video: 194000, gifts: 89000, chat: 48500 },
    { label: 'Fri', video: 228000, gifts: 108000, chat: 56000 },
    { label: 'Sat', video: 274000, gifts: 132000, chat: 68000 },
    { label: 'Sun', video: 296000, gifts: 145000, chat: 73500 },
  ],
  '30D': [
    { label: 'Wk 1', video: 890000, gifts: 410000, chat: 215000 },
    { label: 'Wk 2', video: 1040000, gifts: 485000, chat: 248000 },
    { label: 'Wk 3', video: 1185000, gifts: 552000, chat: 279000 },
    { label: 'Wk 4', video: 1390000, gifts: 648000, chat: 324000 },
  ],
};

const splitData = [
  { name: 'Host Share', value: 60, color: '#FF0080' },
  { name: 'Agency Share', value: 20, color: '#00D2FF' },
  { name: 'Platform Share', value: 20, color: '#FFB800' },
];

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [range, setRange] = useState<TimeRange>('7D');
  const { hosts, withdrawals, approveHost, rejectHost, approveWithdrawal } =
    useSeedStore();
  const pendingHosts = hosts.filter((h) => h.approvalStatus === 'pending');
  const pendingWithdrawals = withdrawals.filter(
    (w) => w.payoutStatus === 'Pending',
  );
  const [selectedWithdrawal, setSelectedWithdrawal] =
    useState<WithdrawalRecord | null>(null);
  const [msgApi, contextHolder] = message.useMessage();

  const handleHostAction = (host: HostRecord, approved: boolean) => {
    if (approved) {
      approveHost(host.id);
      msgApi.success(`${host.name} approved and activated`);
    } else {
      rejectHost(host.id);
      msgApi.warning(`${host.name} rejected`);
    }
  };

  const handleApprovePayout = () => {
    if (!selectedWithdrawal) return;
    approveWithdrawal(selectedWithdrawal.id);
    msgApi.success(
      `KYC verified & payout ₹${selectedWithdrawal.amountInr.toLocaleString('en-IN')} queued for ${selectedWithdrawal.hostName}`,
    );
    setSelectedWithdrawal(null);
  };

  return (
    <div>
      {contextHolder}

      {/* Top KPI Row (6 Compact Dark-Glass Cards) */}
      <Row gutter={[14, 14]}>
        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Total Revenue
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}
            >
              ₹18,45,200
            </div>
            <Tag
              style={{
                marginTop: 8,
                background: 'rgba(0, 230, 118, 0.14)',
                borderColor: 'rgba(0, 230, 118, 0.4)',
                color: '#00E676',
                fontWeight: 600,
                borderRadius: 999,
              }}
            >
              +14.2% vs last mo
            </Tag>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Platform Commission
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 22, fontWeight: 700, color: '#FFB800' }}
            >
              ₹3,69,040
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 11,
                color: '#D9A726',
                fontWeight: 600,
              }}
            >
              20% Net Platform Share
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Active Hosts Online
            </div>
            <div
              className="tabular-nums"
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                gap: 9,
              }}
            >
              <span>148</span>
              <span className="lv-pulse-dot" />
            </div>
            <div style={{ marginTop: 10, fontSize: 11, color: '#00E676' }}>
              42 currently in 1:1 calls
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Active Customers
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}
            >
              24,810
            </div>
            <div style={{ marginTop: 10, fontSize: 11, color: '#00D2FF' }}>
              +612 new signups today
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Pending Host Approvals
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}
            >
              {pendingHosts.length + 8}
            </div>
            <Tag
              style={{
                marginTop: 8,
                background: 'rgba(255, 184, 0, 0.14)',
                borderColor: 'rgba(255, 184, 0, 0.4)',
                color: '#FFB800',
                fontWeight: 600,
                borderRadius: 999,
              }}
            >
              Basic Signup Queue
            </Tag>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={8} xl={4}>
          <div className="lv-glass-card" style={{ padding: '14px 16px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Pending Withdrawals
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}
            >
              ₹1,42,500
            </div>
            <Tag
              style={{
                marginTop: 8,
                background: 'rgba(255, 0, 128, 0.16)',
                borderColor: 'rgba(255, 0, 128, 0.48)',
                color: '#FF5CB8',
                fontWeight: 600,
                borderRadius: 999,
              }}
            >
              {pendingWithdrawals.length + 4} requests
            </Tag>
          </div>
        </Col>
      </Row>

      {/* Analytics Row (65% / 35% Split) */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <div className="lv-glass-card" style={{ padding: '18px 20px', height: '100%' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div>
                <Typography.Title
                  level={5}
                  style={{ margin: 0, color: '#F8F7FF' }}
                >
                  Revenue & Call Volume
                </Typography.Title>
                <Space size={16} style={{ marginTop: 4, fontSize: 12 }}>
                  <span style={{ color: '#FF0080' }}>● Video Calls</span>
                  <span style={{ color: '#00D2FF' }}>● Virtual Gifts</span>
                  <span style={{ color: '#8B5CF6' }}>● 1:1 Chat</span>
                </Space>
              </div>

              <Space
                size={4}
                style={{
                  background: '#0A0118',
                  padding: 4,
                  borderRadius: 10,
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                }}
              >
                {(['Today', '7D', '30D'] as TimeRange[]).map((item) => (
                  <Button
                    key={item}
                    size="small"
                    type="text"
                    onClick={() => setRange(item)}
                    style={{
                      borderRadius: 8,
                      fontWeight: 600,
                      fontSize: 12,
                      color: range === item ? '#FFFFFF' : '#9F93C2',
                      background:
                        range === item
                          ? 'linear-gradient(90deg, #FF0080 0%, #8B5CF6 100%)'
                          : 'transparent',
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Space>
            </div>

            <div style={{ width: '100%', height: 255 }}>
              <ResponsiveContainer>
                <AreaChart data={revenueSeries[range]}>
                  <defs>
                    <linearGradient id="lvVideo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF0080" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#FF0080" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="lvGifts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00D2FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="lvChat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(139, 92, 246, 0.14)"
                  />
                  <XAxis
                    dataKey="label"
                    stroke="#8B7CB3"
                    tick={{ fill: '#9F93C2', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#8B7CB3"
                    tick={{ fill: '#9F93C2', fontSize: 11 }}
                    tickFormatter={(val: number) => `₹${Math.round(val / 1000)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#0D0420',
                      border: '1px solid rgba(139, 92, 246, 0.45)',
                      borderRadius: 10,
                      color: '#F8F7FF',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="video"
                    name="Video Calls"
                    stroke="#FF0080"
                    strokeWidth={2.5}
                    fill="url(#lvVideo)"
                  />
                  <Area
                    type="monotone"
                    dataKey="gifts"
                    name="Virtual Gifts"
                    stroke="#00D2FF"
                    strokeWidth={2}
                    fill="url(#lvGifts)"
                  />
                  <Area
                    type="monotone"
                    dataKey="chat"
                    name="1:1 Chat"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    fill="url(#lvChat)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        {/* Right 35%: Revenue Split Donut Card */}
        <Col xs={24} lg={8}>
          <div
            className="lv-glass-card"
            style={{
              padding: '18px 20px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography.Title level={5} style={{ margin: 0, color: '#F8F7FF' }}>
                Revenue Split
              </Typography.Title>
              <Button
                type="link"
                size="small"
                icon={<EditOutlined />}
                onClick={() => navigate('/commission')}
                style={{ color: '#00D2FF', padding: 0, fontWeight: 600 }}
              >
                Edit Rules
              </Button>
            </div>

            <div style={{ width: '100%', height: 195, position: 'relative' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={splitData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={80}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {splitData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: '#0D0420',
                      border: '1px solid rgba(139, 92, 246, 0.45)',
                      borderRadius: 10,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  pointerEvents: 'none',
                }}
              >
                <div
                  className="tabular-nums"
                  style={{ fontSize: 18, fontWeight: 800, color: '#FFFFFF' }}
                >
                  100%
                </div>
                <div style={{ fontSize: 10, color: '#9F93C2' }}>Active Rule</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {splitData.map((item) => (
                <div
                  key={item.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: 13,
                  }}
                >
                  <Space size={8}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: item.color,
                        display: 'inline-block',
                      }}
                    />
                    <span style={{ color: '#D7CEF2' }}>{item.name}</span>
                  </Space>
                  <span
                    className="tabular-nums"
                    style={{ fontWeight: 700, color: item.color }}
                  >
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* Bottom Operational Row (2-Column Split) */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {/* Left: Pending Host Approvals Queue */}
        <Col xs={24} lg={12}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Typography.Title level={5} style={{ margin: 0, color: '#F8F7FF' }}>
                Pending Host Approvals Queue
                <span
                  style={{
                    marginLeft: 8,
                    fontSize: 11,
                    fontWeight: 500,
                    color: '#9F93C2',
                  }}
                >
                  (Basic Signup Only)
                </span>
              </Typography.Title>
              <Button
                type="link"
                size="small"
                onClick={() => navigate('/host-approvals')}
                style={{ color: '#00D2FF', padding: 0 }}
              >
                View All
              </Button>
            </div>

            <Table<HostRecord>
              className="lv-table"
              rowKey="id"
              dataSource={pendingHosts}
              pagination={false}
              size="small"
              columns={[
                {
                  title: 'Host',
                  render: (_, record) => (
                    <Space size={10}>
                      <Avatar
                        size={30}
                        style={{
                          background:
                            'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {record.initials}
                      </Avatar>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>
                          {record.name}
                        </div>
                        <div
                          className="tabular-nums"
                          style={{ fontSize: 11, color: '#9F93C2' }}
                        >
                          {record.phone}
                        </div>
                      </div>
                    </Space>
                  ),
                },
                {
                  title: 'City',
                  dataIndex: 'city',
                  render: (city: string) => (
                    <span style={{ fontSize: 12, color: '#D7CEF2' }}>{city}</span>
                  ),
                },
                {
                  title: 'Agency',
                  dataIndex: 'agencyCode',
                  render: (code: string) => (
                    <Tag
                      style={{
                        background: 'rgba(139, 92, 246, 0.16)',
                        borderColor: 'rgba(139, 92, 246, 0.35)',
                        color: '#D7CEF2',
                        fontSize: 11,
                      }}
                    >
                      {code}
                    </Tag>
                  ),
                },
                {
                  title: 'Action',
                  align: 'right',
                  render: (_, record) => (
                    <Space size={6}>
                      <Button
                        size="small"
                        shape="round"
                        icon={<CheckOutlined />}
                        onClick={() => handleHostAction(record, true)}
                        style={{
                          background: 'rgba(0, 230, 118, 0.14)',
                          borderColor: '#00E676',
                          color: '#00E676',
                          fontWeight: 600,
                          fontSize: 11,
                        }}
                      >
                        Approve
                      </Button>
                      <Button
                        size="small"
                        shape="round"
                        danger
                        ghost
                        icon={<CloseOutlined />}
                        onClick={() => handleHostAction(record, false)}
                        style={{ fontSize: 11 }}
                      >
                        Reject
                      </Button>
                    </Space>
                  ),
                },
              ]}
            />
          </div>
        </Col>

        {/* Right: Withdrawal & KYC Approval Queue */}
        <Col xs={24} lg={12}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Typography.Title level={5} style={{ margin: 0, color: '#F8F7FF' }}>
                Withdrawal & KYC Approval Queue
              </Typography.Title>
              <Button
                type="link"
                size="small"
                onClick={() => navigate('/withdrawals')}
                style={{ color: '#00D2FF', padding: 0 }}
              >
                View All
              </Button>
            </div>

            <Table<WithdrawalRecord>
              className="lv-table"
              rowKey="id"
              dataSource={pendingWithdrawals}
              pagination={false}
              size="small"
              columns={[
                {
                  title: 'Host Name',
                  render: (_, record) => (
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>
                        {record.hostName}
                      </div>
                      <div style={{ fontSize: 11, color: '#9F93C2' }}>
                        {record.method}
                      </div>
                    </div>
                  ),
                },
                {
                  title: 'Amount',
                  dataIndex: 'amountInr',
                  render: (amount: number) => (
                    <span
                      className="tabular-nums"
                      style={{ fontWeight: 700, color: '#FFB800' }}
                    >
                      ₹{amount.toLocaleString('en-IN')}
                    </span>
                  ),
                },
                {
                  title: 'KYC Status',
                  dataIndex: 'kycStatus',
                  render: (status: string) => (
                    <Tag
                      style={{
                        background: 'rgba(255, 184, 0, 0.14)',
                        borderColor: 'rgba(255, 184, 0, 0.4)',
                        color: '#FFB800',
                        fontSize: 11,
                      }}
                    >
                      {status}
                    </Tag>
                  ),
                },
                {
                  title: 'Action',
                  align: 'right',
                  render: (_, record) => (
                    <Button
                      size="small"
                      shape="round"
                      className="lv-btn-cyan"
                      icon={<SafetyCertificateOutlined />}
                      onClick={() => setSelectedWithdrawal(record)}
                      style={{ fontSize: 11, fontWeight: 600 }}
                    >
                      Review KYC & Pay
                    </Button>
                  ),
                },
              ]}
            />
          </div>
        </Col>
      </Row>

      {/* KYC & Payout Review Modal */}
      <Modal
        open={Boolean(selectedWithdrawal)}
        onCancel={() => setSelectedWithdrawal(null)}
        title={`Review KYC & Payout — ${selectedWithdrawal?.hostName ?? ''}`}
        footer={[
          <Button key="cancel" onClick={() => setSelectedWithdrawal(null)}>
            Cancel
          </Button>,
          <Button
            key="approve"
            type="primary"
            className="lv-btn-gradient"
            onClick={handleApprovePayout}
          >
            Approve KYC & Release ₹{selectedWithdrawal?.amountInr.toLocaleString('en-IN')}
          </Button>,
        ]}
      >
        {selectedWithdrawal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <strong>Request ID:</strong> {selectedWithdrawal.id}
            </div>
            <div>
              <strong>Payout Destination:</strong> {selectedWithdrawal.method}
            </div>
            <div>
              <strong>Amount:</strong>{' '}
              <span style={{ color: '#FFB800', fontWeight: 700 }}>
                ₹{selectedWithdrawal.amountInr.toLocaleString('en-IN')}
              </span>
            </div>
            <div>
              <strong>Masked PAN:</strong> ••••••{selectedWithdrawal.panLast4}
            </div>
            <div>
              <strong>KYC Status:</strong>{' '}
              <Tag color="gold">{selectedWithdrawal.kycStatus}</Tag>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
