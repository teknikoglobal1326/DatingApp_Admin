import React from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { Button, Divider, Space, Switch, Typography, message } from 'antd';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const SettingsPage: React.FC = () => {
  const { maintenanceMode, toggleMaintenanceMode, resetAllSeedData } =
    useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 24, maxWidth: 680 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        System Settings & Seed Controls
      </Typography.Title>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 0',
        }}
      >
        <div>
          <div style={{ fontWeight: 600 }}>Maintenance Mode</div>
          <div style={{ fontSize: 12, color: '#9F93C2' }}>
            Temporarily block new customer calls & recharges during upgrades
          </div>
        </div>
        <Switch
          checked={maintenanceMode}
          onChange={() => {
            toggleMaintenanceMode();
            msgApi.info(
              `Maintenance mode ${maintenanceMode ? 'disabled' : 'enabled'}`,
            );
          }}
        />
      </div>

      <Divider style={{ borderColor: 'rgba(139, 92, 246, 0.2)' }} />

      <Space direction="vertical" size={8}>
        <div style={{ fontWeight: 600 }}>Demo / Seeded Data Reset</div>
        <div style={{ fontSize: 12, color: '#9F93C2' }}>
          Restore all seeded hosts, customers, agencies, packages, gifts,
          commission rules, and payout queues back to their initial state.
        </div>
        <Button
          icon={<ReloadOutlined />}
          className="lv-btn-cyan"
          onClick={() => {
            resetAllSeedData();
            msgApi.success('All module seed data reset to defaults');
          }}
        >
          Reset All Seed Data
        </Button>
      </Space>
    </div>
  );
};
