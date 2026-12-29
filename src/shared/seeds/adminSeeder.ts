export interface HostRecord {
  id: string;
  name: string;
  initials: string;
  phone: string;
  city: string;
  agencyCode: string;
  languages: string[];
  videoRatePerMin: number;
  chatRatePerMsg: number;
  status: 'Online' | 'In Call' | 'Offline';
  approvalStatus: 'pending' | 'approved' | 'rejected';
  rating: number;
  boosted: boolean;
  totalEarningsInr: number;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  city: string;
  coinBalance: number;
  totalSpentInr: number;
  status: 'active' | 'suspended' | 'blocked';
  joinedAt: string;
}

export interface AgencyRecord {
  id: string;
  code: string;
  name: string;
  ownerName: string;
  mappedHosts: number;
  commissionPct: number;
  status: 'verified' | 'pending' | 'suspended';
  totalRevenueInr: number;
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
  category: string;
  coins: number;
  animationType: 'Lottie' | 'SVGA' | 'MP4';
  active: boolean;
}

export interface CommissionRuleRecord {
  id: string;
  scope: 'Global' | 'Agency' | 'Host';
  txType: 'Video Call' | '1:1 Chat' | 'Virtual Gift' | 'Room Fee';
  hostPct: number;
  agencyPct: number;
  platformPct: number;
  effectiveFrom: string;
}

export interface WithdrawalRecord {
  id: string;
  hostName: string;
  amountInr: number;
  method: string;
  kycStatus: 'Submitted' | 'Approved' | 'Rejected';
  payoutStatus: 'Pending' | 'Paid' | 'Rejected';
  panLast4: string;
  utr?: string;
  requestedAt: string;
}

export interface TransactionRecord {
  id: string;
  type: 'Coin Recharge' | 'Video Call' | 'Virtual Gift' | '1:1 Chat' | 'Withdrawal';
  actor: string;
  counterparty: string;
  coins: number;
  amountInr: number;
  status: 'Success' | 'Pending' | 'Failed';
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

export interface ReportLogRecord {
  id: string;
  kind: 'Report' | 'Audit';
  actor: string;
  action: string;
  target: string;
  severity: 'Info' | 'Warning' | 'High';
  createdAt: string;
}

export interface AdminSeedState {
  hosts: HostRecord[];
  customers: CustomerRecord[];
  agencies: AgencyRecord[];
  rooms: RoomRecord[];
  coinPackages: CoinPackageRecord[];
  gifts: VirtualGiftRecord[];
  commissionRules: CommissionRuleRecord[];
  withdrawals: WithdrawalRecord[];
  transactions: TransactionRecord[];
  faceFilters: FaceFilterRecord[];
  callSettings: CallSettingsData;
  reportsLogs: ReportLogRecord[];
  maintenanceMode: boolean;
}

export const INITIAL_ADMIN_SEED: AdminSeedState = {
  hosts: [
    {
      id: 'H-9041',
      name: 'Ananya Sharma',
      initials: 'AS',
      phone: '+91 98201 •••• 42',
      city: 'Mumbai',
      agencyCode: 'LV-MUM-04',
      languages: ['Hindi', 'English'],
      videoRatePerMin: 60,
      chatRatePerMsg: 5,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.9,
      boosted: false,
      totalEarningsInr: 0,
    },
    {
      id: 'H-9042',
      name: 'Riya Verma',
      initials: 'RV',
      phone: '+91 97114 •••• 19',
      city: 'Delhi NCR',
      agencyCode: 'LV-DEL-11',
      languages: ['Hindi', 'Punjabi'],
      videoRatePerMin: 50,
      chatRatePerMsg: 5,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.8,
      boosted: false,
      totalEarningsInr: 0,
    },
    {
      id: 'H-9043',
      name: 'Meera Nair',
      initials: 'MN',
      phone: '+91 99450 •••• 87',
      city: 'Bengaluru',
      agencyCode: 'INDEPENDENT',
      languages: ['English', 'Malayalam'],
      videoRatePerMin: 80,
      chatRatePerMsg: 10,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.7,
      boosted: false,
      totalEarningsInr: 0,
    },
    {
      id: 'H-9044',
      name: 'Kavya Kapoor',
      initials: 'KK',
      phone: '+91 98765 •••• 03',
      city: 'Pune',
      agencyCode: 'LV-PUN-02',
      languages: ['Hindi', 'Marathi'],
      videoRatePerMin: 60,
      chatRatePerMsg: 5,
      status: 'Offline',
      approvalStatus: 'pending',
      rating: 4.8,
      boosted: false,
      totalEarningsInr: 0,
    },
    {
      id: 'H-1001',
      name: 'Zoya Khan',
      initials: 'ZK',
      phone: '+91 98190 •••• 11',
      city: 'Mumbai',
      agencyCode: 'LV-MUM-04',
      languages: ['Hindi', 'English'],
      videoRatePerMin: 100,
      chatRatePerMsg: 10,
      status: 'Online',
      approvalStatus: 'approved',
      rating: 4.95,
      boosted: true,
      totalEarningsInr: 184500,
    },
    {
      id: 'H-1002',
      name: 'Nisha Patel',
      initials: 'NP',
      phone: '+91 98250 •••• 77',
      city: 'Ahmedabad',
      agencyCode: 'LV-AMD-07',
      languages: ['Gujarati', 'Hindi'],
      videoRatePerMin: 70,
      chatRatePerMsg: 5,
      status: 'In Call',
      approvalStatus: 'approved',
      rating: 4.88,
      boosted: false,
      totalEarningsInr: 142300,
    },
    {
      id: 'H-1003',
      name: 'Tanya Roy',
      initials: 'TR',
      phone: '+91 98301 •••• 55',
      city: 'Kolkata',
      agencyCode: 'LV-KOL-03',
      languages: ['Bengali', 'Hindi', 'English'],
      videoRatePerMin: 90,
      chatRatePerMsg: 8,
      status: 'In Call',
      approvalStatus: 'approved',
      rating: 4.92,
      boosted: true,
      totalEarningsInr: 210400,
    },
    {
      id: 'H-1004',
      name: 'Simran Kaur',
      initials: 'SK',
      phone: '+91 98140 •••• 28',
      city: 'Chandigarh',
      agencyCode: 'LV-DEL-11',
      languages: ['Punjabi', 'Hindi'],
      videoRatePerMin: 60,
      chatRatePerMsg: 5,
      status: 'Online',
      approvalStatus: 'approved',
      rating: 4.81,
      boosted: false,
      totalEarningsInr: 96800,
    },
  ],
  customers: [
    {
      id: 'C-5011',
      name: 'Aarav Mehta',
      phone: '+91 98200 •••• 12',
      city: 'Mumbai',
      coinBalance: 2450,
      totalSpentInr: 18500,
      status: 'active',
      joinedAt: '2026-11-12',
    },
    {
      id: 'C-5012',
      name: 'Rohan Malhotra',
      phone: '+91 98110 •••• 45',
      city: 'Delhi',
      coinBalance: 820,
      totalSpentInr: 9200,
      status: 'active',
      joinedAt: '2026-11-28',
    },
    {
      id: 'C-5013',
      name: 'Vikram Singh',
      phone: '+91 99001 •••• 93',
      city: 'Bengaluru',
      coinBalance: 5100,
      totalSpentInr: 44000,
      status: 'active',
      joinedAt: '2026-12-03',
    },
    {
      id: 'C-5014',
      name: 'Karan Bedi',
      phone: '+91 97654 •••• 08',
      city: 'Pune',
      coinBalance: 0,
      totalSpentInr: 1200,
      status: 'suspended',
      joinedAt: '2026-12-19',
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
      totalRevenueInr: 592000,
    },
    {
      id: 'AG-02',
      code: 'LV-DEL-11',
      name: 'NeonWave Media',
      ownerName: 'Pooja Bhatia',
      mappedHosts: 19,
      commissionPct: 20,
      status: 'verified',
      totalRevenueInr: 418500,
    },
    {
      id: 'AG-03',
      code: 'LV-KOL-03',
      name: 'Velvet Creators',
      ownerName: 'Arjun Sen',
      mappedHosts: 12,
      commissionPct: 20,
      status: 'verified',
      totalRevenueInr: 289000,
    },
    {
      id: 'AG-04',
      code: 'LV-HYD-09',
      name: 'Aura Talent Hub',
      ownerName: 'Deepak Reddy',
      mappedHosts: 0,
      commissionPct: 20,
      status: 'pending',
      totalRevenueInr: 0,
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
    {
      id: 'RM-102',
      title: 'VIP Neon Afterparty',
      ownerName: 'Tanya Roy',
      type: 'Private',
      entryFeeCoins: 100,
      membersCount: 22,
      maxMembers: 30,
      status: 'active',
    },
    {
      id: 'RM-103',
      title: 'Chill Vibes Delhi',
      ownerName: 'Simran Kaur',
      type: 'Public',
      entryFeeCoins: 0,
      membersCount: 31,
      maxMembers: 80,
      status: 'active',
    },
  ],
  coinPackages: [
    {
      id: 'PKG-1',
      name: 'Starter Pack',
      coins: 100,
      bonusCoins: 10,
      priceInr: 99,
      active: true,
    },
    {
      id: 'PKG-2',
      name: 'Vibe Pack',
      coins: 500,
      bonusCoins: 75,
      priceInr: 499,
      badge: 'Popular',
      active: true,
    },
    {
      id: 'PKG-3',
      name: 'Neon VIP Pack',
      coins: 1500,
      bonusCoins: 300,
      priceInr: 1299,
      badge: 'Best Value',
      active: true,
    },
    {
      id: 'PKG-4',
      name: 'Royal Whale Pack',
      coins: 5000,
      bonusCoins: 1250,
      priceInr: 3999,
      badge: 'VIP',
      active: true,
    },
  ],
  gifts: [
    {
      id: 'GFT-1',
      name: 'Neon Rose',
      category: 'Romance',
      coins: 25,
      animationType: 'Lottie',
      active: true,
    },
    {
      id: 'GFT-2',
      name: 'Heart Fireworks',
      category: 'Love',
      coins: 150,
      animationType: 'SVGA',
      active: true,
    },
    {
      id: 'GFT-3',
      name: 'Diamond Crown',
      category: 'Luxury',
      coins: 500,
      animationType: 'SVGA',
      active: true,
    },
    {
      id: 'GFT-4',
      name: 'Galaxy Yacht',
      category: 'Luxury',
      coins: 2500,
      animationType: 'MP4',
      active: true,
    },
  ],
  commissionRules: [
    {
      id: 'CR-1',
      scope: 'Global',
      txType: 'Video Call',
      hostPct: 60,
      agencyPct: 20,
      platformPct: 20,
      effectiveFrom: '2026-12-01',
    },
    {
      id: 'CR-2',
      scope: 'Global',
      txType: 'Virtual Gift',
      hostPct: 60,
      agencyPct: 20,
      platformPct: 20,
      effectiveFrom: '2026-12-01',
    },
    {
      id: 'CR-3',
      scope: 'Global',
      txType: '1:1 Chat',
      hostPct: 65,
      agencyPct: 15,
      platformPct: 20,
      effectiveFrom: '2026-12-01',
    },
    {
      id: 'CR-4',
      scope: 'Global',
      txType: 'Room Fee',
      hostPct: 50,
      agencyPct: 20,
      platformPct: 30,
      effectiveFrom: '2026-12-01',
    },
  ],
  withdrawals: [
    {
      id: 'WD-4412',
      hostName: 'Zoya Khan',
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
      amountInr: 19200,
      method: 'HDFC •••• 4821',
      kycStatus: 'Submitted',
      payoutStatus: 'Pending',
      panLast4: '3104',
      requestedAt: '2026-12-28 12:05',
    },
    {
      id: 'WD-4414',
      hostName: 'Tanya Roy',
      amountInr: 42000,
      method: 'ICICI •••• 9103',
      kycStatus: 'Submitted',
      payoutStatus: 'Pending',
      panLast4: '7729',
      requestedAt: '2026-12-28 13:40',
    },
    {
      id: 'WD-4415',
      hostName: 'Simran Kaur',
      amountInr: 14800,
      method: 'UPI • simran@ybl',
      kycStatus: 'Submitted',
      payoutStatus: 'Pending',
      panLast4: '5518',
      requestedAt: '2026-12-28 14:15',
    },
  ],
  transactions: [
    {
      id: 'TXN-99812',
      type: 'Coin Recharge',
      actor: 'Vikram Singh',
      counterparty: 'Razorpay',
      coins: 1800,
      amountInr: 1299,
      status: 'Success',
      createdAt: '2026-12-28 16:40',
    },
    {
      id: 'TXN-99811',
      type: 'Video Call',
      actor: 'Aarav Mehta',
      counterparty: 'Zoya Khan (12m)',
      coins: 1200,
      amountInr: 1200,
      status: 'Success',
      createdAt: '2026-12-28 16:32',
    },
    {
      id: 'TXN-99810',
      type: 'Virtual Gift',
      actor: 'Rohan Malhotra',
      counterparty: 'Tanya Roy (Diamond Crown)',
      coins: 500,
      amountInr: 500,
      status: 'Success',
      createdAt: '2026-12-28 16:18',
    },
    {
      id: 'TXN-99809',
      type: '1:1 Chat',
      actor: 'Aarav Mehta',
      counterparty: 'Nisha Patel (18 msgs)',
      coins: 90,
      amountInr: 90,
      status: 'Success',
      createdAt: '2026-12-28 15:54',
    },
  ],
  faceFilters: [
    { id: 'FF-1', name: 'Soft Glow Beauty', category: 'Beauty', usageCount: 1420, active: true },
    { id: 'FF-2', name: 'Magenta Neon Aura', category: 'Neon AR', usageCount: 980, active: true },
    { id: 'FF-3', name: 'Sparkle Heart Crown', category: 'Fun', usageCount: 645, active: true },
    { id: 'FF-4', name: 'Cyberpunk Visor', category: 'Neon AR', usageCount: 310, active: false },
  ],
  callSettings: {
    autoAcceptEnabled: true,
    autoAcceptSeconds: 10,
    minBalanceMinutes: 1,
    heartbeatSeconds: 15,
    reconnectGraceSeconds: 30,
    defaultVideoRateCoins: 60,
    defaultAudioRateCoins: 30,
  },
  reportsLogs: [
    {
      id: 'LOG-301',
      kind: 'Audit',
      actor: 'Super Admin',
      action: 'UPDATED_CALL_SETTINGS',
      target: '10s Auto-Accept Enabled',
      severity: 'Info',
      createdAt: '2026-12-28 15:10',
    },
    {
      id: 'LOG-302',
      kind: 'Report',
      actor: 'Nisha Patel',
      action: 'REPORTED_CUSTOMER',
      target: 'Karan Bedi (Abusive Chat)',
      severity: 'High',
      createdAt: '2026-12-28 14:45',
    },
    {
      id: 'LOG-303',
      kind: 'Audit',
      actor: 'Super Admin',
      action: 'SUSPENDED_CUSTOMER',
      target: 'Karan Bedi (C-5014)',
      severity: 'Warning',
      createdAt: '2026-12-28 14:48',
    },
  ],
  maintenanceMode: false,
};
