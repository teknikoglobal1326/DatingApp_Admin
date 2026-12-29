import React from 'react';
import { Button, Col, Form, InputNumber, Row, Switch, Typography, message } from 'antd';
import { CallSettingsData } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CallSettingsPage: React.FC = () => {
  const { callSettings, updateCallSettings } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();

  const onFinish = (values: CallSettingsData) => {
    updateCallSettings(values);
    msgApi.success('Call settings saved');
  };

  return (
    <div className="lv-glass-card" style={{ padding: 24, maxWidth: 720 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Call Settings & Billing Rules
      </Typography.Title>
      <Form layout="vertical" initialValues={callSettings} onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="autoAcceptEnabled" label="Auto-Accept Calls" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="autoAcceptSeconds" label="Auto-Accept Delay (sec)">
              <InputNumber min={3} max={60} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="minBalanceMinutes" label="Min Customer Balance (min)">
              <InputNumber min={1} max={10} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="heartbeatSeconds" label="Heartbeat Interval (sec)">
              <InputNumber min={5} max={60} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="reconnectGraceSeconds" label="Reconnect Grace Window (sec)">
              <InputNumber min={10} max={120} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="defaultVideoRateCoins" label="Default Video Rate (coins/min)">
              <InputNumber min={10} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
        <Button type="primary" htmlType="submit" className="lv-btn-gradient">
          Save Call Settings
        </Button>
      </Form>
    </div>
  );
};
