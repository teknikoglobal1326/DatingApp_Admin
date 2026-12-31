export type GiftCategory = 'Classic' | 'Luxury' | 'Lucky' | 'VIP';

export interface HostRecord {
  id: string;
  name: string;
  initials: string;
  phone: string;
  city: string;
  agencyCode: string;
  languages: string[];
  level: number;
  realImageUrl: string;
  adminOverrideImageUrl?: string;
  videoRatePerMinCoins: number;
  chatRatePerMinCoins: number;
  status: 'Online' | 'In Call' | 'Offline';
  approvalStatus: 'pending' | 'approved' | 'rejected';
  rating: number;
  boosted: boolean;
  walletCoins: number;
  totalEarnedCoins: number;
  totalCalls: number;
  totalCallMinutes: number;
  totalChats: number;
  panLast4: string;
  bankMasked: string;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  city: string;
  coinBalance: number;
  totalSpentCoins: number;
  status: 'active' | 'suspended' | 'blocked';
  joinedAt: string;
}

export interface WalletTierConfig {
  id: string;
  name: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  minCoins: number;
  bonusCoinsLabel: string;
  badgeText?: string;
  color: string;
}

export interface AgencyRecord {
  id: string;
  code: string;
  name: string;
  ownerName: string;
  mappedHosts: number;
  commissionPct: number;
  status: 'verified' | 'pending' | 'suspended';
  totalRevenueCoins: number;
}

export interface RoomRecord {
  id: string;
  title: string;
  ownerName: string;
  type: 'Public' | 'Private';
  entryFeeCoins: number;
  membersCount: number;
  maxMembers: number;
  status: 'active' | 'closed';
}

export interface CoinPackageRecord {
  id: string;
  name: string;
  coins: number;
  bonusCoins: number;
  priceInr: number;
  badge?: string;
  active: boolean;
}

export interface VirtualGiftRecord {
  id: string;
  name: string;
  category: GiftCategory;
  coins: number;
  animationType: 'Lottie' | 'SVGA' | 'MP4';
  active: boolean;
}

export interface SlabRule {
  id: string;
  serviceType: 'video' | 'chat';
  durationLabel: string;
  userPriceCoins: number;
  hostEarningCoins: number;
}

export interface HostLevelConfig {
  level: number;
  title: string;
  requiredCallMinutes: number;
  levelUpBonusCoins: number;
  videoSlabs: SlabRule[];
  chatSlabs: SlabRule[];
}

export interface WithdrawalRecord {
  id: string;
  hostName: string;
  coins: number;
  amountInr: number;
  method: string;
  kycStatus: 'Submitted' | 'Approved' | 'Rejected';
  payoutStatus: 'Pending' | 'Paid' | 'Rejected';
  panLast4: string;
  utr?: string;
  requestedAt: string;
}

export interface WalletTransactionRecord {
  id: string;
  type: 'Coin Recharge' | 'Level Bonus' | 'Admin Adjustment' | 'Withdrawal' | 'Refund';
  userType: 'Customer' | 'Host';
  actorName: string;
  coins: number;
  amountInr?: number;
  gatewayOrRef: string;
  status: 'Success' | 'Pending' | 'Failed';
  createdAt: string;
}

export interface ServiceTransactionRecord {
  id: string;
  serviceType: 'Video Call' | '1:1 Chat' | 'Virtual Gift';
  customerName: string;
  hostName: string;
  hostLevel: number;
  slabOrItem: string;
  userPaidCoins: number;
  hostCreditedCoins: number;
  adminCommissionCoins: number;
  createdAt: string;
}

export interface FaceFilterRecord {
  id: string;
  name: string;
  category: 'Beauty' | 'Neon AR' | 'Fun';
  usageCount: number;
  active: boolean;
}

export interface CallSettingsData {
  autoAcceptEnabled: boolean;
  autoAcceptSeconds: number;
  minBalanceMinutes: number;
  heartbeatSeconds: number;
  reconnectGraceSeconds: number;
  defaultVideoRateCoins: number;
  defaultAudioRateCoins: number;
}

export interface AdminRoleRecord {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface AdminMemberRecord {
  id: string;
  name: string;
  email: string;
  roleId: string;
  active: boolean;
  lastLogin: string;
}

export interface AuditLogRecord {
  id: string;
  kind: 'Audit' | 'Deletion' | 'Report';
  actorName: string;
  actorRole: string;
  module: string;
  action: string;
  target: string;
  details: string;
  severity: 'Info' | 'Warning' | 'High';
  createdAt: string;
}

export interface AdminSeedState {
  coinValueInr: number;
  hosts: HostRecord[];
  customers: CustomerRecord[];
  walletTiers: WalletTierConfig[];
  agencies: AgencyRecord[];
  rooms: RoomRecord[];
  coinPackages: CoinPackageRecord[];
  gifts: VirtualGiftRecord[];
  hostLevels: HostLevelConfig[];
  withdrawals: WithdrawalRecord[];
  walletTransactions: WalletTransactionRecord[];
  serviceTransactions: ServiceTransactionRecord[];
  faceFilters: FaceFilterRecord[];
  callSettings: CallSettingsData;
  adminRoles: AdminRoleRecord[];
  adminMembers: AdminMemberRecord[];
  activeMemberId: string;
  auditLogs: AuditLogRecord[];
  maintenanceMode: boolean;
}

export const ALL_MODULES = [
  'dashboard',
  'hosts',
  'approvals',
  'customers',
  'agencies',
  'packages',
  'gifts',
  'commission',
  'withdrawals',
  'transactions',
  'filters',
  'call_settings',
  'reports',
  'roles',
  'settings',
] as const;

export const INITIAL_ADMIN_SEED: AdminSeedState = {
  coinValueInr: 1,
  hosts: [
    {
      id: 'H-9041',
      name: 'Ananya Sharma',
      initials: 'AS',
      phone: '+91 98201 •••• 42',
      city: 'Mumbai',
      agencyCode: 'LV-MUM-04',
      languages: ['Hindi', 'English'],
      level: 1,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ananya',
      videoRatePerMinCoins: 300,
      chatRatePerMinCoins: 50,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.9,
      boosted: false,
      walletCoins: 0,
      totalEarnedCoins: 0,
      totalCalls: 0,
      totalCallMinutes: 0,
      totalChats: 0,
      panLast4: '4412',
      bankMasked: 'HDFC •••• 1120',
    },
    {
      id: 'H-9042',
      name: 'Riya Verma',
      initials: 'RV',
      phone: '+91 97114 •••• 19',
      city: 'Delhi NCR',
      agencyCode: 'LV-DEL-11',
      languages: ['Hindi', 'Punjabi'],
      level: 1,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riya',
      videoRatePerMinCoins: 300,
      chatRatePerMinCoins: 50,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.8,
      boosted: false,
      walletCoins: 0,
      totalEarnedCoins: 0,
      totalCalls: 0,
      totalCallMinutes: 0,
      totalChats: 0,
      panLast4: '9910',
      bankMasked: 'SBI •••• 7732',
    },
    {
      id: 'H-9043',
      name: 'Meera Nair',
      initials: 'MN',
      phone: '+91 99450 •••• 87',
      city: 'Bengaluru',
      agencyCode: 'INDEPENDENT',
      languages: ['English', 'Malayalam'],
      level: 1,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Meera',
      videoRatePerMinCoins: 300,
      chatRatePerMinCoins: 50,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.7,
      boosted: false,
      walletCoins: 0,
      totalEarnedCoins: 0,
      totalCalls: 0,
      totalCallMinutes: 0,
      totalChats: 0,
      panLast4: '3321',
      bankMasked: 'ICICI •••• 4409',
    },
    {
      id: 'H-1001',
      name: 'Zoya Khan',
      initials: 'ZK',
      phone: '+91 98190 •••• 11',
      city: 'Mumbai',
      agencyCode: 'LV-MUM-04',
      languages: ['Hindi', 'English'],
      level: 2,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=ZoyaReal',
      adminOverrideImageUrl: 'https://api.dicebear.com/9.x/lorelei/svg?seed=ZoyaAdmin',
      videoRatePerMinCoins: 400,
      chatRatePerMinCoins: 75,
      status: 'Online',
      approvalStatus: 'approved',
      rating: 4.95,
      boosted: true,
      walletCoins: 28500,
      totalEarnedCoins: 184500,
      totalCalls: 412,
      totalCallMinutes: 2390,
      totalChats: 1840,
      panLast4: '8492',
      bankMasked: 'UPI • zoya@okicici',
    },
    {
      id: 'H-1002',
      name: 'Nisha Patel',
      initials: 'NP',
      phone: '+91 98250 •••• 77',
      city: 'Ahmedabad',
      agencyCode: 'LV-AMD-07',
      languages: ['Gujarati', 'Hindi'],
      level: 1,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nisha',
      videoRatePerMinCoins: 300,
      chatRatePerMinCoins: 50,
      status: 'In Call',
      approvalStatus: 'approved',
      rating: 4.88,
      boosted: false,
      walletCoins: 19200,
      totalEarnedCoins: 142300,
      totalCalls: 298,
      totalCallMinutes: 1620,
      totalChats: 1120,
      panLast4: '3104',
      bankMasked: 'HDFC •••• 4821',
    },
    {
      id: 'H-1003',
      name: 'Tanya Roy',
      initials: 'TR',
      phone: '+91 98301 •••• 55',
      city: 'Kolkata',
      agencyCode: 'LV-KOL-03',
      languages: ['Bengali', 'Hindi', 'English'],
      level: 3,
      realImageUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Tanya',
      videoRatePerMinCoins: 500,
      chatRatePerMinCoins: 100,
      status: 'In Call',
      approvalStatus: 'approved',
      rating: 4.92,
      boosted: true,
      walletCoins: 42000,
      totalEarnedCoins: 210400,
      totalCalls: 540,
      totalCallMinutes: 3180,
      totalChats: 2490,
      panLast4: '7729',
      bankMasked: 'ICICI •••• 9103',
    },
  ],
  customers: [
    {
      id: 'C-5011',
      name: 'Aarav Mehta',
      phone: '+91 98200 •••• 12',
      city: 'Mumbai',
      coinBalance: 1650,
      totalSpentCoins: 18500,
      status: 'active',
      joinedAt: '2026-11-12',
    },
    {
      id: 'C-5012',
      name: 'Rohan Malhotra',
      phone: '+91 98110 •••• 45',
      city: 'Delhi',
      coinBalance: 1050,
      totalSpentCoins: 9200,
      status: 'active',
      joinedAt: '2026-11-28',
    },
    {
      id: 'C-5013',
      name: 'Vikram Singh',
      phone: '+91 99001 •••• 93',
      city: 'Bengaluru',
      coinBalance: 5400,
      totalSpentCoins: 44000,
      status: 'active',
      joinedAt: '2026-12-03',
    },
    {
      id: 'C-5014',
      name: 'Karan Bedi',
      phone: '+91 97654 •••• 08',
      city: 'Pune',
      coinBalance: 520,
      totalSpentCoins: 1200,
      status: 'suspended',
      joinedAt: '2026-12-19',
    },
  ],
  walletTiers: [
    {
      id: 'TIER-1',
      name: 'Bronze',
      minCoins: 500,
      bonusCoinsLabel: '500 coins',
      color: '#CD7F32',
    },
    {
      id: 'TIER-2',
      name: 'Silver',
      minCoins: 1000,
      bonusCoinsLabel: '1,000 coins',
      color: '#C0C0C0',
    },
    {
      id: 'TIER-3',
      name: 'Gold',
      minCoins: 1500,
      bonusCoinsLabel: '1,500 coins + 50 extra',
      badgeText: 'Best Value',
      color: '#FFB800',
    },
    {
      id: 'TIER-4',
      name: 'Diamond',
      minCoins: 5000,
      bonusCoinsLabel: '5,000+ coins',
      badgeText: 'VIP',
      color: '#00D2FF',
    },
  ],
  agencies: [
    {
      id: 'AG-01',
      code: 'LV-MUM-04',
      name: 'Starlight Talent',
      ownerName: 'Siddharth Rao',
      mappedHosts: 24,
      commissionPct: 20,
      status: 'verified',
      totalRevenueCoins: 592000,
    },
    {
      id: 'AG-02',
      code: 'LV-DEL-11',
      name: 'NeonWave Media',
      ownerName: 'Pooja Bhatia',
      mappedHosts: 19,
      commissionPct: 20,
      status: 'verified',
      totalRevenueCoins: 418500,
    },
    {
      id: 'AG-04',
      code: 'LV-HYD-09',
      name: 'Aura Talent Hub',
      ownerName: 'Deepak Reddy',
      mappedHosts: 0,
      commissionPct: 20,
      status: 'pending',
      totalRevenueCoins: 0,
    },
  ],
  rooms: [
    {
      id: 'RM-101',
      title: 'Midnight Lounge & Music',
      ownerName: 'Zoya Khan',
      type: 'Public',
      entryFeeCoins: 0,
      membersCount: 48,
      maxMembers: 100,
      status: 'active',
    },
  ],
  coinPackages: [
    { id: 'PKG-1', name: 'Bronze Starter', coins: 500, bonusCoins: 0, priceInr: 499, active: true },
    { id: 'PKG-2', name: 'Silver Pack', coins: 1000, bonusCoins: 0, priceInr: 999, badge: 'Popular', active: true },
    { id: 'PKG-3', name: 'Gold Value Pack', coins: 1500, bonusCoins: 50, priceInr: 1499, badge: 'Best Value', active: true },
    { id: 'PKG-4', name: 'Diamond VIP Pack', coins: 5000, bonusCoins: 500, priceInr: 4499, badge: 'VIP', active: true },
  ],
  gifts: [
    { id: 'GFT-1', name: 'Neon Rose', category: 'Classic', coins: 25, animationType: 'Lottie', active: true },
    { id: 'GFT-2', name: 'Love Clover', category: 'Lucky', coins: 100, animationType: 'Lottie', active: true },
    { id: 'GFT-3', name: 'Diamond Crown', category: 'Luxury', coins: 500, animationType: 'SVGA', active: true },
    { id: 'GFT-4', name: 'Galaxy Yacht', category: 'VIP', coins: 2500, animationType: 'MP4', active: true },
  ],
  hostLevels: [
    {
      level: 1,
      title: 'Level 1 — Rising Star',
      requiredCallMinutes: 0,
      levelUpBonusCoins: 200,
      videoSlabs: [
        { id: 'L1-V1', serviceType: 'video', durationLabel: '0–2 min', userPriceCoins: 300, hostEarningCoins: 100 },
        { id: 'L1-V2', serviceType: 'video', durationLabel: '2–5 min', userPriceCoins: 600, hostEarningCoins: 200 },
        { id: 'L1-V3', serviceType: 'video', durationLabel: '5–10 min', userPriceCoins: 1200, hostEarningCoins: 500 },
      ],
      chatSlabs: [
        { id: 'L1-C1', serviceType: 'chat', durationLabel: '0–2 min', userPriceCoins: 100, hostEarningCoins: 40 },
        { id: 'L1-C2', serviceType: 'chat', durationLabel: '2–5 min', userPriceCoins: 250, hostEarningCoins: 100 },
        { id: 'L1-C3', serviceType: 'chat', durationLabel: '5–10 min', userPriceCoins: 450, hostEarningCoins: 190 },
      ],
    },
    {
      level: 2,
      title: 'Level 2 — Pro Host',
      requiredCallMinutes: 1000,
      levelUpBonusCoins: 500,
      videoSlabs: [
        { id: 'L2-V1', serviceType: 'video', durationLabel: '0–2 min', userPriceCoins: 400, hostEarningCoins: 150 },
        { id: 'L2-V2', serviceType: 'video', durationLabel: '2–5 min', userPriceCoins: 800, hostEarningCoins: 320 },
        { id: 'L2-V3', serviceType: 'video', durationLabel: '5–10 min', userPriceCoins: 1500, hostEarningCoins: 650 },
      ],
      chatSlabs: [
        { id: 'L2-C1', serviceType: 'chat', durationLabel: '0–2 min', userPriceCoins: 150, hostEarningCoins: 60 },
        { id: 'L2-C2', serviceType: 'chat', durationLabel: '2–5 min', userPriceCoins: 350, hostEarningCoins: 150 },
        { id: 'L2-C3', serviceType: 'chat', durationLabel: '5–10 min', userPriceCoins: 650, hostEarningCoins: 280 },
      ],
    },
    {
      level: 3,
      title: 'Level 3 — VIP Elite',
      requiredCallMinutes: 3000,
      levelUpBonusCoins: 1500,
      videoSlabs: [
        { id: 'L3-V1', serviceType: 'video', durationLabel: '0–2 min', userPriceCoins: 500, hostEarningCoins: 220 },
        { id: 'L3-V2', serviceType: 'video', durationLabel: '2–5 min', userPriceCoins: 1000, hostEarningCoins: 450 },
        { id: 'L3-V3', serviceType: 'video', durationLabel: '5–10 min', userPriceCoins: 1800, hostEarningCoins: 850 },
      ],
      chatSlabs: [
        { id: 'L3-C1', serviceType: 'chat', durationLabel: '0–2 min', userPriceCoins: 200, hostEarningCoins: 90 },
        { id: 'L3-C2', serviceType: 'chat', durationLabel: '2–5 min', userPriceCoins: 450, hostEarningCoins: 200 },
        { id: 'L3-C3', serviceType: 'chat', durationLabel: '5–10 min', userPriceCoins: 850, hostEarningCoins: 390 },
      ],
    },
  ],
  withdrawals: [
    {
      id: 'WD-4412',
      hostName: 'Zoya Khan',
      coins: 28500,
      amountInr: 28500,
      method: 'UPI • zoya@okicici',
      kycStatus: 'Submitted',
      payoutStatus: 'Pending',
      panLast4: '8492',
      requestedAt: '2026-12-28 11:20',
    },
    {
      id: 'WD-4413',
      hostName: 'Nisha Patel',
      coins: 19200,
      amountInr: 19200,
      method: 'HDFC •••• 4821',
      kycStatus: 'Submitted',
      payoutStatus: 'Pending',
      panLast4: '3104',
      requestedAt: '2026-12-28 12:05',
    },
  ],
  walletTransactions: [
    {
      id: 'WTX-101',
      type: 'Coin Recharge',
      userType: 'Customer',
      actorName: 'Vikram Singh',
      coins: 5500,
      amountInr: 4499,
      gatewayOrRef: 'Razorpay #pay_Q81x2',
      status: 'Success',
      createdAt: '2026-12-31 10:15',
    },
    {
      id: 'WTX-102',
      type: 'Level Bonus',
      userType: 'Host',
      actorName: 'Zoya Khan',
      coins: 500,
      gatewayOrRef: 'Achieved Level 2',
      status: 'Success',
      createdAt: '2026-12-31 09:40',
    },
    {
      id: 'WTX-103',
      type: 'Coin Recharge',
      userType: 'Customer',
      actorName: 'Aarav Mehta',
      coins: 1550,
      amountInr: 1499,
      gatewayOrRef: 'Razorpay #pay_Q81w9',
      status: 'Success',
      createdAt: '2026-12-30 22:10',
    },
  ],
  serviceTransactions: [
    {
      id: 'STX-501',
      serviceType: 'Video Call',
      customerName: 'Aarav Mehta',
      hostName: 'Nisha Patel',
      hostLevel: 1,
      slabOrItem: '0–2 min slab',
      userPaidCoins: 300,
      hostCreditedCoins: 100,
      adminCommissionCoins: 200,
      createdAt: '2026-12-31 11:10',
    },
    {
      id: 'STX-502',
      serviceType: 'Virtual Gift',
      customerName: 'Vikram Singh',
      hostName: 'Zoya Khan',
      hostLevel: 2,
      slabOrItem: 'Diamond Crown (Luxury)',
      userPaidCoins: 500,
      hostCreditedCoins: 250,
      adminCommissionCoins: 250,
      createdAt: '2026-12-31 10:52',
    },
    {
      id: 'STX-503',
      serviceType: '1:1 Chat',
      customerName: 'Rohan Malhotra',
      hostName: 'Tanya Roy',
      hostLevel: 3,
      slabOrItem: '0–2 min chat slab',
      userPaidCoins: 200,
      hostCreditedCoins: 90,
      adminCommissionCoins: 110,
      createdAt: '2026-12-31 09:30',
    },
  ],
  faceFilters: [
    { id: 'FF-1', name: 'Soft Glow Beauty', category: 'Beauty', usageCount: 1420, active: true },
    { id: 'FF-2', name: 'Magenta Neon Aura', category: 'Neon AR', usageCount: 980, active: true },
    { id: 'FF-3', name: 'Sparkle Heart Crown', category: 'Fun', usageCount: 645, active: true },
  ],
  callSettings: {
    autoAcceptEnabled: true,
    autoAcceptSeconds: 10,
    minBalanceMinutes: 1,
    heartbeatSeconds: 15,
    reconnectGraceSeconds: 30,
    defaultVideoRateCoins: 300,
    defaultAudioRateCoins: 150,
  },
  adminRoles: [
    {
      id: 'ROLE-SUPER',
      name: 'Super Admin',
      description: 'Full unrestricted access across all modules',
      permissions: ['*'],
    },
    {
      id: 'ROLE-FINANCE',
      name: 'Finance Manager',
      description: 'Packages, commission slabs, withdrawals & transactions',
      permissions: [
        'dashboard:view',
        'packages:view',
        'packages:edit',
        'commission:view',
        'commission:edit',
        'withdrawals:view',
        'withdrawals:approve',
        'transactions:view',
        'reports:view',
      ],
    },
    {
      id: 'ROLE-OPS',
      name: 'Host Operations',
      description: 'Hosts, approvals, customers & agencies',
      permissions: [
        'dashboard:view',
        'hosts:view',
        'hosts:edit',
        'approvals:view',
        'approvals:approve',
        'customers:view',
        'agencies:view',
        'reports:view',
      ],
    },
  ],
  adminMembers: [
    {
      id: 'ADM-1',
      name: 'Ajeet (Root)',
      email: 'admin@lovevibe.app',
      roleId: 'ROLE-SUPER',
      active: true,
      lastLogin: '2026-12-31 11:20',
    },
    {
      id: 'ADM-2',
      name: 'Priya Finance',
      email: 'finance@lovevibe.app',
      roleId: 'ROLE-FINANCE',
      active: true,
      lastLogin: '2026-12-31 09:15',
    },
    {
      id: 'ADM-3',
      name: 'Rahul Ops',
      email: 'ops@lovevibe.app',
      roleId: 'ROLE-OPS',
      active: true,
      lastLogin: '2026-12-30 19:40',
    },
  ],
  activeMemberId: 'ADM-1',
  auditLogs: [
    {
      id: 'LOG-301',
      kind: 'Audit',
      actorName: 'Ajeet (Root)',
      actorRole: 'Super Admin',
      module: 'Call Settings',
      action: 'UPDATED',
      target: '10s Auto-Accept',
      details: 'Enabled 10s auto-accept for incoming calls',
      severity: 'Info',
      createdAt: '2026-12-31 10:05',
    },
    {
      id: 'LOG-302',
      kind: 'Report',
      actorName: 'Nisha Patel',
      actorRole: 'Host',
      module: 'Moderation',
      action: 'REPORTED_USER',
      target: 'Karan Bedi (C-5014)',
      details: 'Reported abusive messages in 1:1 chat',
      severity: 'High',
      createdAt: '2026-12-30 18:45',
    },
  ],
  maintenanceMode: false,
};
