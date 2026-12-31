import React, { useState } from 'react';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Input, Modal, Typography } from 'antd';

interface ConfirmDeleteModalProps {
  open: boolean;
  itemName: string;
  onCancel: () => void;
  onConfirm: (reason: string) => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  open,
  itemName,
  onCancel,
  onConfirm,
}) => {
  const [reason, setReason] = useState('');

  const handleOk = () => {
    onConfirm(reason.trim() || 'Deleted by admin');
    setReason('');
  };

  return (
    <Modal
      open={open}
      onCancel={() => {
        setReason('');
        onCancel();
      }}
      onOk={handleOk}
      okText="Confirm Delete"
      okButtonProps={{ danger: true }}
      title={
        <span>
          <ExclamationCircleOutlined style={{ color: '#FF4D4F', marginRight: 8 }} />
          Confirm Delete
        </span>
      }
    >
      <Typography.Paragraph style={{ color: '#D7CEF2', marginBottom: 12 }}>
        Are you sure you want to delete <strong>{itemName}</strong>? This action
        will be recorded in the Deletion History & Audit Log.
      </Typography.Paragraph>
      <Input.TextArea
        rows={2}
        placeholder="Reason for deletion (logged in audit history)..."
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
    </Modal>
  );
};

