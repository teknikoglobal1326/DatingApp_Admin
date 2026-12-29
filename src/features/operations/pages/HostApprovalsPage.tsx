import React from 'react';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { Avatar, Button, Space, Table, Tag, Typography, message } from 'antd';
import { HostRecord, useSeedStore } from '@/shared/stores/seedData.store';

export const HostApprovalsPage: React.FC = () => {
  const { hosts, approveHost, rejectHost } = useSeedStore();
  const [msgApi, contextHolder] = message.useMessage();
  const pending = hosts.filter((h) => h.approvalStatus === 'pending');

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Host Approvals Queue (Basic Signup Only)
      </Typography.Title>
      <Table<HostRecord>
        className="lv-table"
        rowKey="id"
        dataSource={pending}
        pagination={false}
        columns={[
          {
            title: 'Applicant',
            render: (_, r) => (
              <Space>
                <Avatar
                  style={{
                    background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
                    fontWeight: 700,
                  }}
                >
                  {r.initials}
                </Avatar>
                <div>
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div className="tabular-nums" style={{ fontSize: 11, color: '#9F93C2' }}>
                    {r.phone}
                  </div>
                </div>
              </Space>
            ),
          },
          { title: 'City', dataIndex: 'city' },
          {
            title: 'Languages',
            dataIndex: 'languages',
            render: (langs: string[]) => langs.join(', '),
          },
          {
            title: 'Agency',
            dataIndex: 'agencyCode',
            render: (c: string) => <Tag color="purple">{c}</Tag>,
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) => (
              <Space>
                <Button
                  size="small"
                  shape="round"
                  icon={<CheckOutlined />}
                  onClick={() => {
                    approveHost(r.id);
                    msgApi.success(`${r.name} approved`);
                  }}
                  style={{
                    background: 'rgba(0, 230, 118, 0.14)',
                    borderColor: '#00E676',
                    color: '#00E676',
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
                  onClick={() => {
                    rejectHost(r.id);
                    msgApi.warning(`${r.name} rejected`);
                  }}
                >
                  Reject
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </div>
  );
};
