import React from 'react';
import {
  AuditOutlined,
  BankOutlined,
  BellOutlined,
  CrownOutlined,
  DashboardOutlined,
  DownOutlined,
  GiftOutlined,
  HeartFilled,
  LogoutOutlined,
  PercentageOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  SettingOutlined,
  ShopOutlined,
  SmileOutlined,
  TeamOutlined,
  TransactionOutlined,
  UserOutlined,
  VideoCameraFilled,
  VideoCameraOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Dropdown,
  Input,
  Layout,
  Select,
  Space,
  Typography,
} from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { usePermission } from '@/shared/hooks/usePermission';
import { useSeedStore } from '@/shared/stores/seedData.store';

const { Header, Sider, Content } = Layout;

interface NavItem {
  key: string;
  label: string;
  moduleKey: string;
  icon: React.ReactNode;
  badge?: string | number;
  badgeColor?: string;
  tag?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { hasPermission, activeMember, activeRole } = usePermission();
  const { hosts, withdrawals, adminMembers, activeMemberId, setActiveMemberId, callSettings } =
    useSeedStore();

  const pendingHostsCount = hosts.filter((h) => h.approvalStatus === 'pending').length;
  const pendingWithdrawalsCount = withdrawals.filter(
    (w) => w.payoutStatus === 'Pending',
  ).length;

  const navGroups: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        {
          key: '/',
          label: 'Dashboard',
          moduleKey: 'dashboard',
          icon: <DashboardOutlined />,
        },
      ],
    },
    {
      title: 'Operations',
      items: [
        {
          key: '/hosts',
          label: 'Live Hosts',
          moduleKey: 'hosts',
          icon: <VideoCameraOutlined />,
          badge: hosts.filter((h) => h.approvalStatus === 'approved').length,
          badgeColor: 'rgba(0, 230, 118, 0.16)',
        },
        {
          key: '/host-approvals',
          label: 'Host Approvals',
          moduleKey: 'approvals',
          icon: <SafetyCertificateOutlined />,
          badge: pendingHostsCount,
          badgeColor: 'rgba(255, 184, 0, 0.18)',
        },
        {
          key: '/customers',
          label: 'Customers',
          moduleKey: 'customers',
          icon: <UserOutlined />,
        },
        {
          key: '/agencies',
          label: 'Agencies',
          moduleKey: 'agencies',
          icon: <ShopOutlined />,
        },
        // Commented out Live Rooms module per functional requirement #1:
        // { key: '/rooms', label: 'Live Rooms', moduleKey: 'rooms', icon: <TeamOutlined /> },
      ],
    },
    {
      title: 'Monetization',
      items: [
        {
          key: '/coin-packages',
          label: 'Coin Packages',
          moduleKey: 'packages',
          icon: <CrownOutlined />,
        },
        {
          key: '/gifts',
          label: 'Virtual Gifts',
          moduleKey: 'gifts',
          icon: <GiftOutlined />,
        },
        {
          key: '/commission',
          label: 'Commission & Levels',
          moduleKey: 'commission',
          icon: <PercentageOutlined />,
        },
        {
          key: '/withdrawals',
          label: 'Withdrawals & KYC',
          moduleKey: 'withdrawals',
          icon: <BankOutlined />,
          badge: pendingWithdrawalsCount,
          badgeColor: 'rgba(255, 0, 128, 0.22)',
        },
        {
          key: '/transactions',
          label: 'Transactions',
          moduleKey: 'transactions',
          icon: <TransactionOutlined />,
        },
      ],
    },
    {
      title: 'System',
      items: [
        {
          key: '/face-filters',
          label: 'Face Filters & AR',
          moduleKey: 'filters',
          icon: <SmileOutlined />,
        },
        {
          key: '/call-settings',
          label: 'Call Settings',
          moduleKey: 'call_settings',
          icon: <PhoneOutlined />,
          tag: callSettings.autoAcceptEnabled
            ? `${callSettings.autoAcceptSeconds}s Auto-Accept`
            : 'Manual',
        },
        {
          key: '/admin-roles',
          label: 'Roles & Members',
          moduleKey: 'roles',
          icon: <TeamOutlined />,
        },
        {
          key: '/reports-logs',
          label: 'Reports & Audit Logs',
          moduleKey: 'reports',
          icon: <AuditOutlined />,
        },
        {
          key: '/settings',
          label: 'Settings',
          moduleKey: 'settings',
          icon: <SettingOutlined />,
        },
      ],
    },
  ];

  const profileMenu = {
    items: [
      { key: 'role', label: `Role: ${activeRole?.name ?? 'Admin'}`, disabled: true },
      { type: 'divider' as const },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: 'Sign Out',
        danger: true,
        onClick: () => navigate('/login'),
      },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#0A0118' }}>
      <Sider
        width={240}
        style={{
          background: '#0D0420',
          borderRight: '1px solid rgba(139, 92, 246, 0.22)',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 20,
          overflowY: 'auto',
        }}
      >
        <div
          onClick={() => navigate('/')}
          style={{
            padding: '18px 16px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            borderBottom: '1px solid rgba(139, 92, 246, 0.14)',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 18px rgba(255, 0, 128, 0.55)',
            }}
          >
            <VideoCameraFilled style={{ color: '#fff', fontSize: 16 }} />
            <HeartFilled
              style={{
                color: '#FFB800',
                fontSize: 10,
                position: 'absolute',
                top: 5,
                right: 5,
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontWeight: 800,
                fontStyle: 'italic',
                fontSize: 18,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(90deg, #FFFFFF 20%, #F5B7FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              LoveVibe
            </span>
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: '2px 6px',
                borderRadius: 6,
                background: 'rgba(255, 0, 128, 0.18)',
                border: '1px solid rgba(255, 0, 128, 0.45)',
                color: '#FF5CB8',
              }}
            >
              ADMIN
            </span>
          </div>
        </div>

        <div style={{ padding: '12px 10px 24px' }}>
          {navGroups.map((group) => {
            const visibleItems = group.items.filter((item) =>
              hasPermission(`${item.moduleKey}:view`),
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.title} style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.09em',
                    color: '#6E6096',
                    padding: '0 10px 6px',
                  }}
                >
                  {group.title}
                </div>
                {visibleItems.map((item) => {
                  const isActive =
                    item.key === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.key);
                  return (
                    <div
                      key={item.key}
                      className={`lv-nav-item ${isActive ? 'active' : ''}`}
                      onClick={() => navigate(item.key)}
                    >
                      <Space size={9}>
                        <span style={{ fontSize: 14 }}>{item.icon}</span>
                        <span>{item.label}</span>
                      </Space>
                      {item.badge !== undefined && (
                        <span
                          className="tabular-nums"
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '1px 7px',
                            borderRadius: 999,
                            background: isActive
                              ? 'rgba(255, 255, 255, 0.22)'
                              : item.badgeColor,
                            color: isActive
                              ? '#FFFFFF'
                              : item.key === '/hosts'
                                ? '#00E676'
                                : item.key === '/host-approvals'
                                  ? '#FFB800'
                                  : '#FF4DA6',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.tag && (
                        <span
                          style={{
                            fontSize: 9,
                            fontWeight: 600,
                            padding: '2px 5px',
                            borderRadius: 5,
                            background: 'rgba(0, 210, 255, 0.14)',
                            color: '#00D2FF',
                            border: '1px solid rgba(0, 210, 255, 0.3)',
                          }}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </Sider>

      <Layout style={{ marginLeft: 240, background: '#0A0118' }}>
        <Header
          style={{
            height: 64,
            padding: '0 24px',
            background: 'rgba(13, 4, 32, 0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(139, 92, 246, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 15,
          }}
        >
          <Input
            prefix={<SearchOutlined style={{ color: '#8B7CB3' }} />}
            placeholder="Search hosts, customers, txn ID..."
            allowClear
            style={{
              width: 300,
              background: '#13082A',
              border: '1px solid rgba(139, 92, 246, 0.28)',
              borderRadius: 10,
              color: '#F8F7FF',
            }}
          />

          <Space size={14}>
            <Select
              size="small"
              value={activeMemberId}
              onChange={setActiveMemberId}
              style={{ width: 175 }}
              options={adminMembers
                .filter((m) => m.active)
                .map((m) => ({ value: m.id, label: `Acting as: ${m.name}` }))}
            />

            <div
              className="tabular-nums"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(0, 230, 118, 0.1)',
                border: '1px solid rgba(0, 230, 118, 0.35)',
                color: '#00E676',
                fontSize: 12,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              <span className="lv-pulse-dot" />
              <span>148 Hosts Live • 42 Active Calls</span>
            </div>

            <Badge count={5} color="#FF0080">
              <div
                onClick={() => navigate('/reports-logs')}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#13082A',
                  border: '1px solid rgba(139, 92, 246, 0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <BellOutlined style={{ fontSize: 16, color: '#D7CEF2' }} />
              </div>
            </Badge>

            <Dropdown menu={profileMenu} trigger={['click']}>
              <Space
                style={{
                  cursor: 'pointer',
                  padding: '4px 10px 4px 6px',
                  borderRadius: 10,
                  background: '#13082A',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                }}
              >
                <Avatar
                  size={28}
                  style={{
                    background:
                      'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
                    fontWeight: 700,
                  }}
                >
                  {(activeMember?.name ?? 'SA').slice(0, 2).toUpperCase()}
                </Avatar>
                <div style={{ lineHeight: 1.15 }}>
                  <Typography.Text
                    style={{
                      display: 'block',
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#F8F7FF',
                    }}
                  >
                    {activeMember?.name ?? 'Super Admin'}
                  </Typography.Text>
                  <Typography.Text style={{ fontSize: 10, color: '#9F93C2' }}>
                    {activeRole?.name ?? 'Admin'}
                  </Typography.Text>
                </div>
                <DownOutlined style={{ fontSize: 10, color: '#9F93C2' }} />
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content style={{ padding: '20px 24px 28px', minHeight: 'calc(100vh - 64px)' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
