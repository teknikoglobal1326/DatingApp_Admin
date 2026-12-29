import React from 'react';
import { HeartFilled, LockOutlined, MailOutlined, VideoCameraFilled } from '@ant-design/icons';
import { Button, Form, Input, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/shared/stores/auth.store';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  const onFinish = (values: { email: string; password: string }) => {
    setUser({
      id: 'super-admin-1',
      email: values.email,
      name: 'Super Admin',
      role: 'super_admin',
      permissions: ['*'],
    });
    navigate('/');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 20% 20%, rgba(255, 0, 128, 0.16), transparent 40%), radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.18), transparent 40%), #0A0118',
        padding: 24,
      }}
    >
      <div className="lv-glass-card" style={{ width: 410, padding: '32px 28px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 22px rgba(255, 0, 128, 0.5)',
            }}
          >
            <VideoCameraFilled style={{ color: '#fff', fontSize: 18 }} />
            <HeartFilled
              style={{
                color: '#FFB800',
                fontSize: 11,
                position: 'absolute',
                top: 6,
                right: 6,
              }}
            />
          </div>
          <span
            style={{
              fontWeight: 800,
              fontStyle: 'italic',
              fontSize: 24,
              color: '#fff',
            }}
          >
            LoveVibe
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: 6,
              background: 'rgba(255, 0, 128, 0.2)',
              border: '1px solid rgba(255, 0, 128, 0.45)',
              color: '#FF5CB8',
            }}
          >
            ADMIN
          </span>
        </div>

        <Typography.Title
          level={4}
          style={{ textAlign: 'center', marginBottom: 20, color: '#F8F7FF' }}
        >
          Super Admin Sign In
        </Typography.Title>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Admin Email"
            name="email"
            rules={[{ required: true, type: 'email' }]}
          >
            <Input
              prefix={<MailOutlined style={{ color: '#9F93C2' }} />}
              placeholder="admin@lovevibe.app"
              size="large"
            />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#9F93C2' }} />}
              placeholder="••••••••"
              size="large"
            />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            className="lv-btn-gradient"
            style={{ marginTop: 8, fontWeight: 600 }}
          >
            Enter Command Center
          </Button>
        </Form>
      </div>
    </div>
  );
};
