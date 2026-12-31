import React, { useMemo, useState } from 'react';
import {
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  Button,
  Checkbox,
  Form,
  Input,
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
import {
  ALL_MODULES,
  AdminMemberRecord,
  AdminRoleRecord,
} from '@/shared/seeds/adminSeeder';
import { useSeedStore } from '@/shared/stores/seedData.store';

const ACTIONS = ['view', 'create', 'edit', 'delete', 'approve'] as const;

export const AdminRolesPage: React.FC = () => {
  const {
    adminRoles,
    adminMembers,
    saveAdminRole,
    addAdminMember,
    toggleAdminMemberActive,
    deleteAdminMember,
  } = useSeedStore();

  const [search, setSearch] = useState('');
  const [roleModal, setRoleModal] = useState<AdminRoleRecord | null>(null);
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminMemberRecord | null>(null);
  const [memberForm] = Form.useForm();
  const [msgApi, contextHolder] = message.useMessage();

  const filteredMembers = useMemo(
    () =>
      adminMembers.filter((m) =>
        `${m.name} ${m.email}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [adminMembers, search],
  );

  const togglePerm = (perm: string) => {
    if (!roleModal) return;
    const has = roleModal.permissions.includes(perm);
    setRoleModal({
      ...roleModal,
      permissions: has
        ? roleModal.permissions.filter((p) => p !== perm)
        : [...roleModal.permissions, perm],
    });
  };

  return (
    <div className="lv-glass-card" style={{ padding: 20 }}>
      {contextHolder}
      <Typography.Title level={4} style={{ marginTop: 0, color: '#F8F7FF' }}>
        Role & Member-Based Access Control (RBAC)
      </Typography.Title>

      <Tabs
        items={[
          {
            key: 'members',
            label: `Admin Members (${adminMembers.length})`,
            children: (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <Input
                    prefix={<SearchOutlined />}
                    placeholder="Search member..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    allowClear
                    style={{ width: 240 }}
                  />
                  <Button
                    type="primary"
                    className="lv-btn-gradient"
                    icon={<PlusOutlined />}
                    onClick={() => setMemberModalOpen(true)}
                  >
                    Add Member
                  </Button>
                </div>
                <Table<AdminMemberRecord>
                  className="lv-table"
                  rowKey="id"
                  dataSource={filteredMembers}
                  pagination={false}
                  columns={[
                    {
                      title: 'Member',
                      render: (_, r) => (
                        <div>
                          <div style={{ fontWeight: 600 }}>{r.name}</div>
                          <div style={{ fontSize: 11, color: '#9F93C2' }}>
                            {r.email}
                          </div>
                        </div>
                      ),
                    },
                    {
                      title: 'Assigned Role',
                      dataIndex: 'roleId',
                      render: (roleId: string) => {
                        const role = adminRoles.find((r) => r.id === roleId);
                        return <Tag color="magenta">{role?.name ?? roleId}</Tag>;
                      },
                    },
                    { title: 'Last Login', dataIndex: 'lastLogin' },
                    {
                      title: 'Active',
                      render: (_, r) => (
                        <Switch
                          checked={r.active}
                          disabled={r.id === 'ADM-1'}
                          onChange={() => {
                            toggleAdminMemberActive(r.id);
                            msgApi.info(`${r.name} status updated`);
                          }}
                        />
                      ),
                    },
                    {
                      title: 'Action',
                      align: 'right',
                      render: (_, r) =>
                        r.id !== 'ADM-1' && (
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
              </div>
            ),
          },
          {
            key: 'roles',
            label: `Roles & Permission Matrix (${adminRoles.length})`,
            children: (
              <div>
                <div style={{ marginBottom: 12, textAlign: 'right' }}>
                  <Button
                    type="primary"
                    className="lv-btn-gradient"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      setRoleModal({
                        id: `ROLE-${Date.now()}`,
                        name: '',
                        description: '',
                        permissions: ['dashboard:view'],
                      })
                    }
                  >
                    Create Role
                  </Button>
                </div>
                <Table<AdminRoleRecord>
                  className="lv-table"
                  rowKey="id"
                  dataSource={adminRoles}
                  pagination={false}
                  columns={[
                    { title: 'Role Name', dataIndex: 'name', render: (v: string) => <strong>{v}</strong> },
                    { title: 'Description', dataIndex: 'description' },
                    {
                      title: 'Permissions',
                      render: (_, r) =>
                        r.permissions.includes('*') ? (
                          <Tag color="gold">ALL PERMISSIONS (*)</Tag>
                        ) : (
                          <Tag color="cyan">{r.permissions.length} rules</Tag>
                        ),
                    },
                    {
                      title: 'Action',
                      align: 'right',
                      render: (_, r) =>
                        !r.permissions.includes('*') && (
                          <Button
                            size="small"
                            className="lv-btn-cyan"
                            onClick={() => setRoleModal({ ...r })}
                          >
                            Edit Matrix
                          </Button>
                        ),
                    },
                  ]}
                />
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={memberModalOpen}
        title="Add Admin Member"
        onCancel={() => setMemberModalOpen(false)}
        onOk={() => memberForm.submit()}
      >
        <Form
          form={memberForm}
          layout="vertical"
          onFinish={(values) => {
            addAdminMember({ ...values, active: true });
            msgApi.success(`Added ${values.name}`);
            memberForm.resetFields();
            setMemberModalOpen(false);
          }}
        >
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="roleId" label="Role" rules={[{ required: true }]}>
            <Select
              options={adminRoles.map((r) => ({ value: r.id, label: r.name }))}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={Boolean(roleModal)}
        width={760}
        title={`Role Permissions — ${roleModal?.name || 'New Role'}`}
        onCancel={() => setRoleModal(null)}
        onOk={() => {
          if (!roleModal?.name.trim()) {
            msgApi.error('Role name is required');
            return;
          }
          saveAdminRole(roleModal);
          msgApi.success(`Saved role "${roleModal.name}"`);
          setRoleModal(null);
        }}
      >
        {roleModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Space style={{ width: '100%' }}>
              <Input
                placeholder="Role Name"
                value={roleModal.name}
                onChange={(e) => setRoleModal({ ...roleModal, name: e.target.value })}
              />
              <Input
                placeholder="Description"
                value={roleModal.description}
                onChange={(e) =>
                  setRoleModal({ ...roleModal, description: e.target.value })
                }
                style={{ width: 320 }}
              />
            </Space>
            <Table
              size="small"
              pagination={false}
              rowKey={(m) => m}
              dataSource={[...ALL_MODULES]}
              columns={[
                {
                  title: 'Module',
                  render: (mod: string) => <strong style={{ textTransform: 'capitalize' }}>{mod.replace('_', ' ')}</strong>,
                },
                ...ACTIONS.map((act) => ({
                  title: act.toUpperCase(),
                  align: 'center' as const,
                  render: (mod: string) => (
                    <Checkbox
                      checked={roleModal.permissions.includes(`${mod}:${act}`)}
                      onChange={() => togglePerm(`${mod}:${act}`)}
                    />
                  ),
                })),
              ]}
            />
          </div>
        )}
      </Modal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(reason) => {
          if (!deleteTarget) return;
          deleteAdminMember(deleteTarget.id, reason);
          msgApi.success(`Deleted member ${deleteTarget.name} & logged`);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
};

