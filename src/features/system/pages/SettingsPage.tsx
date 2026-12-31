import React, { useState } from 'react';
import { ReloadOutlined } from '@ant-design/icons';
import { Button, Divider, InputNumber, Space, Switch, Typography, message } from 'antd';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const SettingsPage: React.FC = () => {
  const {
    coinValueInr,
    maintenanceMode,
    setCoinValueInr,
    toggleMaintenanceMode,
    resetAllSeedData,
  } = useSeedStore();
  const [coinRateInput, setCoinRateInput] = useState<number>(coinValueInr);
  const [msgApi, contextHolder] = message.useMessage();

  return (
    <div className="lv-glass-card" style={{ padding: 24, maxWidth: 680 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        System Settings & Dynamic Coin Value
      </Typography.Title>

      {/* Dynamic Coin-to-INR Rate */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 0',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <div style={{ fontWeight: 600 }}>Dynamic Per-Coin Value (INR)</div>
          <div style={{ fontSize: 12, color: '#9F93C2' }}>
            Current rate: 1 Coin = ₹{coinValueInr}. Updates Admin commission & payout values immediately.
          </div>
        </div>
        <Space>
          <InputNumber
            min={0.01}
            step={0.1}
            prefix="₹"
            value={coinRateInput}
            onChange={(v) => setCoinRateInput(v ?? 1)}
          />
          <Button
            type="primary"
            className="lv-btn-gradient"
            onClick={() => {
              setCoinValueInr(coinRateInput);
              msgApi.success(`Updated coin value to ₹${coinRateInput}/coin`);
            }}
          >
            Update Rate
          </Button>
        </Space>
      </div>

      <Divider style={{ borderColor: 'rgba(139, 92, 246, 0.2)' }} />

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
          Restore all seeded hosts, levels, gifts, split transactions, RBAC roles, and logs.
        </div>
        <Button
          icon={<ReloadOutlined />}
          className="lv-btn-cyan"
          onClick={() => {
            resetAllSeedData();
            setCoinRateInput(1);
            msgApi.success('All module seed data reset to defaults');
          }}
        >
          Reset All Seed Data
        </Button>
      </Space>
    </div>
  );
};
