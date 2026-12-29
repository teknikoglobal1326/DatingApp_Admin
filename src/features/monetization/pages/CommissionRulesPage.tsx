import React, { useState } from 'react';
import { Button, Col, InputNumber, Modal, Row, Table, Tag, Typography, message } from 'antd';
import { CommissionRuleRecord } from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const CommissionRulesPage: React.FC = () => {
  const { commissionRules, updateCommissionRule } = useSeedStore();
  const [editing, setEditing] = useState<CommissionRuleRecord | null>(null);
  const [sampleAmount, setSampleAmount] = useState<number>(100);
  const [msgApi, contextHolder] = message.useMessage();

  const handleSave = () => {
    if (!editing) return;
    if (editing.hostPct + editing.agencyPct + editing.platformPct !== 100) {
      msgApi.error('Host + Agency + Platform percentages must total 100%');
      return;
    }
    updateCommissionRule(editing);
    msgApi.success(`Updated ${editing.txType} commission rule`);
    setEditing(null);
  };

  return (
    <div>
      {contextHolder}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <div className="lv-glass-card" style={{ padding: 20 }}>
            <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
              Commission Rules (Must Total 100%)
            </Typography.Title>
            <Table<CommissionRuleRecord>
              className="lv-table"
              rowKey="id"
              dataSource={commissionRules}
              pagination={false}
              columns={[
                { title: 'Scope', dataIndex: 'scope', render: (s: string) => <Tag color="purple">{s}</Tag> },
                { title: 'Transaction Type', dataIndex: 'txType', render: (t: string) => <strong>{t}</strong> },
                {
                  title: 'Host %',
                  dataIndex: 'hostPct',
                  render: (v: number) => <span className="tabular-nums" style={{ color: '#FF0080', fontWeight: 700 }}>{v}%</span>,
                },
                {
                  title: 'Agency %',
                  dataIndex: 'agencyPct',
                  render: (v: number) => <span className="tabular-nums" style={{ color: '#00D2FF', fontWeight: 700 }}>{v}%</span>,
                },
                {
                  title: 'Platform %',
                  dataIndex: 'platformPct',
                  render: (v: number) => <span className="tabular-nums" style={{ color: '#FFB800', fontWeight: 700 }}>{v}%</span>,
                },
                {
                  title: 'Action',
                  align: 'right',
                  render: (_, r) => (
                    <Button size="small" className="lv-btn-cyan" onClick={() => setEditing({ ...r })}>
                      Edit Split
                    </Button>
                  ),
                },
              ]}
            />
          </div>
        </Col>

        <Col xs={24} lg={8}>
          <div className="lv-glass-card" style={{ padding: 20 }}>
            <Typography.Title level={5} style={{ marginTop: 0, color: '#F8F7FF' }}>
              Split Calculator Preview
            </Typography.Title>
            <div style={{ marginBottom: 12, color: '#9F93C2', fontSize: 12 }}>
              Simulate split on ₹{sampleAmount} (Video Call rule):
            </div>
            <InputNumber
              prefix="₹"
              value={sampleAmount}
              min={10}
              onChange={(v) => setSampleAmount(v ?? 100)}
              style={{ width: '100%', marginBottom: 16 }}
            />
            {commissionRules[0] && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div>Host ({commissionRules[0].hostPct}%): <strong style={{ color: '#FF0080' }}>₹{((sampleAmount * commissionRules[0].hostPct) / 100).toFixed(2)}</strong></div>
                <div>Agency ({commissionRules[0].agencyPct}%): <strong style={{ color: '#00D2FF' }}>₹{((sampleAmount * commissionRules[0].agencyPct) / 100).toFixed(2)}</strong></div>
                <div>Platform ({commissionRules[0].platformPct}%): <strong style={{ color: '#FFB800' }}>₹{((sampleAmount * commissionRules[0].platformPct) / 100).toFixed(2)}</strong></div>
              </div>
            )}
          </div>
        </Col>
      </Row>

      <Modal
        open={Boolean(editing)}
        title={`Edit ${editing?.txType ?? ''} Rule`}
        onCancel={() => setEditing(null)}
        onOk={handleSave}
      >
        {editing && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div>Host %</div>
              <InputNumber
                min={0}
                max={100}
                value={editing.hostPct}
                onChange={(v) => setEditing({ ...editing, hostPct: v ?? 0 })}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div>Agency %</div>
              <InputNumber
                min={0}
                max={100}
                value={editing.agencyPct}
                onChange={(v) => setEditing({ ...editing, agencyPct: v ?? 0 })}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <div>Platform %</div>
              <InputNumber
                min={0}
                max={100}
                value={editing.platformPct}
                onChange={(v) => setEditing({ ...editing, platformPct: v ?? 0 })}
                style={{ width: '100%' }}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
