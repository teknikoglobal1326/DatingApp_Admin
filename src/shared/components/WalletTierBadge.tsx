import React from 'react';
import {
  CrownFilled,
  SketchOutlined,
  StarFilled,
  TrophyFilled,
} from '@ant-design/icons';
import { Tag, Tooltip } from 'antd';
import { useSeedStore } from '@/shared/stores/seedData.store';

export const WalletTierBadge: React.FC<{ coins: number }> = ({ coins }) => {
  const walletTiers = useSeedStore((s) => s.walletTiers);
  const sorted = [...walletTiers].sort((a, b) => b.minCoins - a.minCoins);
  const matched = sorted.find((t) => coins >= t.minCoins);

  if (!matched) {
    return (
      <Tag style={{ borderRadius: 999, fontSize: 11, color: '#9F93C2' }}>
        Standard
      </Tag>
    );
  }

  const icon =
    matched.name === 'Diamond' ? (
      <SketchOutlined />
    ) : matched.name === 'Gold' ? (
      <CrownFilled />
    ) : matched.name === 'Silver' ? (
      <StarFilled />
    ) : (
      <TrophyFilled />
    );

  return (
    <Tooltip title={`${matched.name} (${matched.bonusCoinsLabel})`}>
      <Tag
        icon={icon}
        style={{
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 600,
          color: matched.color,
          borderColor: `${matched.color}66`,
          background: `${matched.color}1A`,
        }}
      >
        {matched.name}
      </Tag>
    </Tooltip>
  );
};

