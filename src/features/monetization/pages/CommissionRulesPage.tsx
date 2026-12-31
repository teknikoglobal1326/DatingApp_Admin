import React, { useState } from 'react';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Col,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
  message,
} from 'antd';
import { ConfirmDeleteModal } from '@/shared/components/ConfirmDeleteModal';
import { HostLevelConfig, SlabRule, WalletTierConfig } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CommissionRulesPage: React.FC = () => {
  const {
    hostLevels,
    walletTiers,
    coinValueInr,
    updateHostLevelConfig,
    addSlabToLevel,
    deleteSlabFromLevel,
    updateWalletTier,
  } = useSeedStore();

  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [slabModalOpen, setSlabModalOpen] = useState(false);
  const [editingTier, setEditingTier] = useState<WalletTierConfig | null>(null);
  const [deleteSlabTarget, setDeleteSlabTarget] = useState<SlabRule | null>(null);
  const [slabForm] = Form.useForm();
  const [msgApi, contextHolder] = message.useMessage();

  const currentLevel: HostLevelConfig =
    hostLevels.find((l) => l.level === selectedLevel) ?? hostLevels[0];

  const handleAddSlab = (values: Omit<SlabRule, 'id'>) => {
    if (values.hostEarningCoins > values.userPriceCoins) {
      msgApi.error('Host earning coins cannot exceed User price coins');
      return;
    }
    addSlabToLevel(currentLevel.level, values);
    msgApi.success(`Added ${values.serviceType} slab to Level ${currentLevel.level}`);
    slabForm.resetFields();
    setSlabModalOpen(false);
  };

  const renderSlabTable = (slabs: SlabRule[], serviceType: 'video' | 'chat') => (
    <Table<SlabRule>
      className="lv-table"
      rowKey="id"
      dataSource={slabs}
      pagination={false}
      size="small"
      columns={[
        { title: 'Duration / Usage Slab', dataIndex: 'durationLabel', render: (v: string) => <strong>{v}</strong> },
        {
          title: 'User Pays (Coins)',
          dataIndex: 'userPriceCoins',
          render: (v: number) => (
            <span className="tabular-nums" style={{ color: '#00D2FF', fontWeight: 700 }}>
              {v} coins
            </span>
          ),
        },
        {
          title: 'Host Earns (Coins)',
          dataIndex: 'hostEarningCoins',
          render: (v: number) => (
            <span className="tabular-nums" style={{ color: '#00E676', fontWeight: 700 }}>
              {v} coins
            </span>
          ),
        },
        {
          title: 'Admin Commission',
          render: (_, r) => {
            const comm = r.userPriceCoins - r.hostEarningCoins;
            return (
              <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>
                {comm} coins (₹{(comm * coinValueInr).toLocaleString('en-IN')})
              </span>
            );
          },
        },
        {
          title: 'Action',
          align: 'right',
          render: (_, r) => (
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => setDeleteSlabTarget({ ...r, serviceType })}
            />
          ),
        },
      ]}
    />
  );

  return (
    <div>
      {contextHolder}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <div className="lv-glass-card" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <Typography.Title level={4} style={{ margin: 0, color: '#F8F7FF' }}>
                  Host Level Pricing & Commission Slabs
                </Typography.Title>
                <Typography.Text style={{ fontSize: 12, color: '#9F93C2' }}>
                  User side displays Coins only. Admin Commission = User Price − Host Earning.
                </Typography.Text>
              </div>
              <Button
                type="primary"
                className="lv-btn-gradient"
                icon={<PlusOutlined />}
                onClick={() => {
                  slabForm.setFieldsValue({ serviceType: 'video' });
                  setSlabModalOpen(true);
                }}
              >
                Add Slab to Level {currentLevel.level}
              </Button>
            </div>

            <Tabs
              activeKey={String(selectedLevel)}
              onChange={(k) => setSelectedLevel(Number(k))}
              items={hostLevels.map((lvl) => ({
                key: String(lvl.level),
                label: `Level ${lvl.level} (+${lvl.levelUpBonusCoins}c bonus)`,
              }))}
            />

            {/* Level Achievement Bonus Config */}
            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'rgba(10, 1, 24, 0.55)',
                border: '1px solid rgba(139, 92, 246, 0.22)',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{currentLevel.title}</div>
                <div style={{ fontSize: 12, color: '#9F93C2' }}>
                  Fixed coin bonus credited automatically when a host achieves Level{' '}
                  {currentLevel.level}
                </div>
              </div>
              <Space>
                <span style={{ fontSize: 12, color: '#9F93C2' }}>Level-Up Bonus:</span>
                <InputNumber
                  min={0}
                  value={currentLevel.levelUpBonusCoins}
                  addonAfter="coins"
                  onChange={(val) => {
                    updateHostLevelConfig({
                      ...currentLevel,
                      levelUpBonusCoins: val ?? 0,
                    });
                    msgApi.success(`Updated Level ${currentLevel.level} bonus`);
                  }}
                />
              </Space>
            </div>

            <Typography.Title level={5} style={{ color: '#FF5CB8', marginTop: 0 }}>
              Video Call Slabs (Level {currentLevel.level})
            </Typography.Title>
            {renderSlabTable(currentLevel.videoSlabs, 'video')}

            <Typography.Title level={5} style={{ color: '#00D2FF', marginTop: 18 }}>
              1:1 Chat Slabs (Level {currentLevel.level})
            </Typography.Title>
            {renderSlabTable(currentLevel.chatSlabs, 'chat')}
          </div>
        </Col>

        {/* Wallet Tier Thresholds Manager */}
        <Col xs={24} lg={8}>
          <div className="lv-glass-card" style={{ padding: 20 }}>
            <Typography.Title level={5} style={{ marginTop: 0, color: '#F8F7FF' }}>
              Customer Wallet Balance Tier Icons
            </Typography.Title>
            <Typography.Text style={{ fontSize: 12, color: '#9F93C2', display: 'block', marginBottom: 14 }}>
              Manage symbol icon thresholds shown on the user side & Admin customer table.
            </Typography.Text>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {walletTiers.map((tier) => (
                <div
                  key={tier.id}
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    background: 'rgba(10, 1, 24, 0.55)',
                    border: `1px solid ${tier.color}55`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <Space size={6}>
                      <strong style={{ color: tier.color }}>{tier.name}</strong>
                      {tier.badgeText && <Tag color="magenta">{tier.badgeText}</Tag>}
                    </Space>
                    <div style={{ fontSize: 12, color: '#9F93C2' }}>
                      Min: {tier.minCoins.toLocaleString()} coins • {tier.bonusCoinsLabel}
                    </div>
                  </div>
                  <Button
                    size="small"
                    className="lv-btn-cyan"
                    onClick={() => setEditingTier({ ...tier })}
                  >
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      <Modal
        open={slabModalOpen}
        title={`Add Slab — Level ${currentLevel.level}`}
        onCancel={() => setSlabModalOpen(false)}
        onOk={() => slabForm.submit()}
      >
        <Form form={slabForm} layout="vertical" onFinish={handleAddSlab}>
          <Form.Item name="serviceType" label="Service Type" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'video', label: 'Video Call' },
                { value: 'chat', label: '1:1 Chat' },
              ]}
            />
          </Form.Item>
          <Form.Item
            name="durationLabel"
            label="Duration / Usage Slab"
            rules={[{ required: true }]}
          >
            <Input placeholder="e.g. 0–2 min or 2–5 min" />
          </Form.Item>
          <Form.Item
            name="userPriceCoins"
            label="User Side Price (Coins)"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="hostEarningCoins"
            label="Host Wallet Earning (Coins)"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={Boolean(editingTier)}
        title={`Edit ${editingTier?.name ?? ''} Tier`}
        onCancel={() => setEditingTier(null)}
        onOk={() => {
          if (!editingTier) return;
          updateWalletTier(editingTier);
          msgApi.success(`Updated ${editingTier.name} tier threshold`);
          setEditingTier(null);
        }}
      >
        {editingTier && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div>Minimum Coin Balance</div>
              <InputNumber
                min={0}
                value={editingTier.minCoins}
                onChange={(v) => setEditingTier({ ...editingTier, minCoins: v ?? 0 })}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div>Display Label (User Side)</div>
              <Input
                value={editingTier.bonusCoinsLabel}
                onChange={(e) =>
                  setEditingTier({ ...editingTier, bonusCoinsLabel: e.target.value })
                }
              />
            </div>
            <div>
              <div>Badge Text (Optional)</div>
              <Input
                value={editingTier.badgeText ?? ''}
                placeholder="e.g. Best Value"
                onChange={(e) =>
                  setEditingTier({ ...editingTier, badgeText: e.target.value || undefined })
                }
              />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteSlabTarget)}
        itemName={deleteSlabTarget?.durationLabel ?? ''}
        onCancel={() => setDeleteSlabTarget(null)}
        onConfirm={(reason) => {
          if (!deleteSlabTarget) return;
          deleteSlabFromLevel(
            currentLevel.level,
            deleteSlabTarget.serviceType,
            deleteSlabTarget.id,
            reason,
          );
          msgApi.success('Slab deleted & logged');
          setDeleteSlabTarget(null);
        }}
      />
    </div>
  );
};
