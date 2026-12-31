import React, { useMemo, useState } from 'react';
import { DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';
import { CoinPackageRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CoinPackagesPage: React.FC = () => {
  const { coinPackages, addCoinPackage, toggleCoinPackage, deleteCoinPackage } =
    useSeedStore();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<CoinPackageRecord | null>(null);
  const [form] = Form.useForm();
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      coinPackages.filter((p) =>
        `${p.name} ${p.badge ?? ''}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [coinPackages, search],
  );

  const onCreate = (values: {
    name: string;
    coins: number;
    bonusCoins: number;
    priceInr: number;
    badge?: string;
  }) => {
    addCoinPackage({ ...values, active: true });
    msgApi.success(`Package "${values.name}" added`);
    form.resetFields();
    setOpen(false);
  };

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
          Coin Packages
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search package..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />
          <Button
            type="primary"
            className="lv-btn-gradient"
            icon={<PlusOutlined />}
            onClick={() => setOpen(true)}
          >
            Add Package
          </Button>
        </Space>
      </div>

      <Table<CoinPackageRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={false}
        columns={[
          {
            title: 'Package',
            render: (_, r) => (
              <div>
                <span style={{ fontWeight: 600 }}>{r.name}</span>{' '}
                {r.badge && <Tag color="magenta">{r.badge}</Tag>}
              </div>
            ),
          },
          {
            title: 'Coins',
            dataIndex: 'coins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()}
              </span>
            ),
          },
          {
            title: 'Bonus',
            dataIndex: 'bonusCoins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#00E676' }}>
                +{v}
              </span>
            ),
          },
          {
            title: 'Price (INR)',
            dataIndex: 'priceInr',
            render: (v: number) => (
              <span className="tabular-nums" style={{ fontWeight: 600 }}>
                ₹{v.toLocaleString('en-IN')}
              </span>
            ),
          },
          {
            title: 'Active',
            render: (_, r) => (
              <Switch
                checked={r.active}
                onChange={() => {
                  toggleCoinPackage(r.id);
                  msgApi.info(`${r.name} updated`);
                }}
              />
            ),
          },
          {
            title: 'Action',
            align: 'right',
            render: (_, r) => (
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() => setDeleteTarget(r)}
              />
            ),
          },
        ]}
      />

      <Modal
        open={open}
        title="Add Coin Package"
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        okText="Create Package"
      >
        <Form form={form} layout="vertical" onFinish={onCreate}>
          <Form.Item name="name" label="Package Name" rules={[{ required: true }]}>
            <Input placeholder="Gold Value Pack" />
          </Form.Item>
          <Form.Item name="coins" label="Coins" rules={[{ required: true }]}>
            <InputNumber min={10} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="bonusCoins" label="Bonus Coins" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="priceInr" label="Price (INR)" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="badge" label="Badge (Optional)">
            <Input placeholder="Best Value" />
          </Form.Item>
        </Form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(reason) => {
          if (!deleteTarget) return;
          deleteCoinPackage(deleteTarget.id, reason);
          msgApi.success(`Deleted "${deleteTarget.name}" & logged`);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
