import React, { useMemo, useState } from 'react';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Switch,
  Table,
  Tabs,
  Tag,
  Typography,
  message,
} from 'antd';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';
import { GiftCategory, VirtualGiftRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

const CATEGORIES: Array<'All' | GiftCategory> = [
  'All',
  'Classic',
  'Luxury',
  'Lucky',
  'VIP',
];

export const VirtualGiftsPage: React.FC = () => {
  const { gifts, addGift, updateGift, toggleGift, deleteGift } = useSeedStore();
  const [activeCategory, setActiveCategory] = useState<'All' | GiftCategory>('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<VirtualGiftRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<VirtualGiftRecord | null>(null);
  const [form] = Form.useForm();
  const [msgApi, contextHolder] = message.useMessage();

  const filtered = useMemo(
    () =>
      gifts
        .filter((g) => (activeCategory === 'All' ? true : g.category === activeCategory))
        .filter((g) => g.name.toLowerCase().includes(search.toLowerCase())),
    [gifts, activeCategory, search],
  );

  const openModal = (gift?: VirtualGiftRecord) => {
    setEditing(gift ?? null);
    if (gift) {
      form.setFieldsValue(gift);
    } else {
      form.resetFields();
      form.setFieldsValue({ category: 'Classic', animationType: 'Lottie', active: true });
    }
    setModalOpen(true);
  };

  const onSave = (values: Omit<VirtualGiftRecord, 'id'>) => {
    if (editing) {
      updateGift({ ...editing, ...values });
      msgApi.success(`Updated gift "${values.name}"`);
    } else {
      addGift(values);
      msgApi.success(`Added gift "${values.name}"`);
    }
    setModalOpen(false);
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
          marginBottom: 12,
        }}
      >
        <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
          Virtual Gifts Catalogue (By Category)
        </Typography.Title>
        <Space>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search gift..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 200 }}
          />
          <Button
            type="primary"
            className="lv-btn-gradient"
            icon={<PlusOutlined />}
            onClick={() => openModal()}
          >
            Add Gift
          </Button>
        </Space>
      </div>

      <Tabs
        activeKey={activeCategory}
        onChange={(k) => setActiveCategory(k as 'All' | GiftCategory)}
        items={CATEGORIES.map((cat) => ({
          key: cat,
          label: `${cat} (${
            cat === 'All'
              ? gifts.length
              : gifts.filter((g) => g.category === cat).length
          })`,
        }))}
      />

      <Table<VirtualGiftRecord>
        className="lv-table"
        rowKey="id"
        dataSource={filtered}
        pagination={false}
        columns={[
          { title: 'Gift Name', dataIndex: 'name', render: (v: string) => <strong>{v}</strong> },
          {
            title: 'Category',
            dataIndex: 'category',
            render: (c: GiftCategory) => (
              <Tag
                color={
                  c === 'VIP'
                    ? 'magenta'
                    : c === 'Luxury'
                      ? 'gold'
                      : c === 'Lucky'
                        ? 'green'
                        : 'cyan'
                }
              >
                {c}
              </Tag>
            ),
          },
          {
            title: 'User Price (Coins)',
            dataIndex: 'coins',
            render: (v: number) => (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {v.toLocaleString()} coins
              </span>
            ),
          },
          {
            title: 'Animation',
            dataIndex: 'animationType',
            render: (a: string) => <Tag color="purple">{a}</Tag>,
          },
          {
            title: 'Active',
            render: (_, r) => (
              <Switch
                checked={r.active}
                onChange={() => {
                  toggleGift(r.id);
                  msgApi.info(`${r.name} toggled`);
                }}
              />
            ),
          },
          {
            title: 'Actions',
            align: 'right',
            render: (_, r) => (
              <Space>
                <Button
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => openModal(r)}
                />
                <Button
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => setDeleteTarget(r)}
                />
              </Space>
            ),
          },
        ]}
      />

      <Modal
        open={modalOpen}
        title={editing ? `Edit Gift — ${editing.name}` : 'Add Virtual Gift'}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={onSave}>
          <Form.Item name="name" label="Gift Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'Classic', label: 'Classic' },
                { value: 'Luxury', label: 'Luxury' },
                { value: 'Lucky', label: 'Lucky' },
                { value: 'VIP', label: 'VIP' },
              ]}
            />
          </Form.Item>
          <Form.Item name="coins" label="Coin Price" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="animationType" label="Animation Format" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'Lottie', label: 'Lottie' },
                { value: 'SVGA', label: 'SVGA' },
                { value: 'MP4', label: 'MP4' },
              ]}
            />
          </Form.Item>
          <Form.Item name="active" label="Active" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(reason) => {
          if (!deleteTarget) return;
          deleteGift(deleteTarget.id, reason);
          msgApi.success(`Deleted "${deleteTarget.name}" & logged to Audit History`);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};
