import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AdminMemberRecord,
  AdminRoleRecord,
  AdminSeedState,
  AuditLogRecord,
  CallSettingsData,
  CoinPackageRecord,
  CustomerRecord,
  HostLevelConfig,
  HostRecord,
  INITIAL_ADMIN_SEED,
  SlabRule,
  VirtualGiftRecord,
  WalletTierConfig,
} from '@/shared/seeds/adminSeeder';

const nowStamp = () => new Date().toISOString().slice(0, 16).replace('T', ' ');

function buildAuditEntry(
  state: AdminSeedState,
  params: Omit<AuditLogRecord, 'id' | 'actorName' | 'actorRole' | 'createdAt'>,
): AuditLogRecord {
  const member = state.adminMembers.find((m) => m.id === state.activeMemberId);
  const role = state.adminRoles.find((r) => r.id === member?.roleId);
  return {
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 100)}`,
    actorName: member?.name ?? 'Super Admin',
    actorRole: role?.name ?? 'Super Admin',
    createdAt: nowStamp(),
    ...params,
  };
}

interface SeedStore extends AdminSeedState {
  setCoinValueInr: (value: number) => void;
  setActiveMemberId: (id: string) => void;

  approveHost: (id: string) => void;
  rejectHost: (id: string) => void;
  toggleHostBoost: (id: string) => void;
  setHostOverrideImage: (id: string, url?: string) => void;
  promoteHostLevel: (id: string, nextLevel: number) => void;

  setCustomerStatus: (id: string, status: CustomerRecord['status']) => void;
  adjustCustomerCoins: (id: string, delta: number) => void;
  updateWalletTier: (tier: WalletTierConfig) => void;

  verifyAgency: (id: string) => void;
  toggleAgencyStatus: (id: string) => void;
  toggleRoomStatus: (id: string) => void;

  addCoinPackage: (pkg: Omit<CoinPackageRecord, 'id'>) => void;
  toggleCoinPackage: (id: string) => void;
  deleteCoinPackage: (id: string, reason: string) => void;

  addGift: (gift: Omit<VirtualGiftRecord, 'id'>) => void;
  updateGift: (gift: VirtualGiftRecord) => void;
  toggleGift: (id: string) => void;
  deleteGift: (id: string, reason: string) => void;

  updateHostLevelConfig: (config: HostLevelConfig) => void;
  addSlabToLevel: (level: number, slab: Omit<SlabRule, 'id'>) => void;
  deleteSlabFromLevel: (level: number, serviceType: 'video' | 'chat', slabId: string, reason: string) => void;

  approveWithdrawal: (id: string, utr?: string) => void;
  rejectWithdrawal: (id: string) => void;

  toggleFaceFilter: (id: string) => void;
  deleteFaceFilter: (id: string, reason: string) => void;

  updateCallSettings: (settings: CallSettingsData) => void;
  toggleMaintenanceMode: () => void;

  saveAdminRole: (role: AdminRoleRecord) => void;
  addAdminMember: (member: Omit<AdminMemberRecord, 'id' | 'lastLogin'>) => void;
  toggleAdminMemberActive: (id: string) => void;
  deleteAdminMember: (id: string, reason: string) => void;

  resetAllSeedData: () => void;
}

export const useSeedStore = create<SeedStore>()(
  persist(
    (set) => ({
      ...INITIAL_ADMIN_SEED,

      setCoinValueInr: (coinValueInr) =>
        set((state) => ({
          coinValueInr,
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Settings',
              action: 'UPDATED_COIN_VALUE',
              target: `1 Coin = ₹${coinValueInr}`,
              details: `Updated dynamic coin rate to ₹${coinValueInr}/coin`,
              severity: 'Warning',
            }),
            ...state.auditLogs,
          ],
        })),

      setActiveMemberId: (activeMemberId) => set({ activeMemberId }),

      approveHost: (id) =>
        set((state) => {
          const host = state.hosts.find((h) => h.id === id);
          return {
            hosts: state.hosts.map((h) =>
              h.id === id ? { ...h, approvalStatus: 'approved', status: 'Online' } : h,
            ),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Host Approvals',
                action: 'APPROVED_HOST',
                target: host?.name ?? id,
                details: `Approved host ${id} for live operations`,
                severity: 'Info',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      rejectHost: (id) =>
        set((state) => {
          const host = state.hosts.find((h) => h.id === id);
          return {
            hosts: state.hosts.map((h) =>
              h.id === id ? { ...h, approvalStatus: 'rejected' } : h,
            ),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Host Approvals',
                action: 'REJECTED_HOST',
                target: host?.name ?? id,
                details: `Rejected host application ${id}`,
                severity: 'Warning',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      toggleHostBoost: (id) =>
        set((state) => ({
          hosts: state.hosts.map((h) =>
            h.id === id ? { ...h, boosted: !h.boosted } : h,
          ),
        })),

      setHostOverrideImage: (id, url) =>
        set((state) => {
          const host = state.hosts.find((h) => h.id === id);
          return {
            hosts: state.hosts.map((h) =>
              h.id === id ? { ...h, adminOverrideImageUrl: url || undefined } : h,
            ),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Hosts',
                action: url ? 'SET_OVERRIDE_IMAGE' : 'CLEARED_OVERRIDE_IMAGE',
                target: host?.name ?? id,
                details: url
                  ? `Set admin-visible override image for ${id}`
                  : `Reverted to host real image for ${id}`,
                severity: 'Info',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      promoteHostLevel: (id, nextLevel) =>
        set((state) => {
          const host = state.hosts.find((h) => h.id === id);
          const lvlCfg = state.hostLevels.find((l) => l.level === nextLevel);
          const bonus = lvlCfg?.levelUpBonusCoins ?? 0;
          if (!host) return state;

          return {
            hosts: state.hosts.map((h) =>
              h.id === id
                ? {
                    ...h,
                    level: nextLevel,
                    walletCoins: h.walletCoins + bonus,
                    totalEarnedCoins: h.totalEarnedCoins + bonus,
                  }
                : h,
            ),
            walletTransactions: bonus
              ? [
                  {
                    id: `WTX-${Date.now()}`,
                    type: 'Level Bonus',
                    userType: 'Host',
                    actorName: host.name,
                    coins: bonus,
                    gatewayOrRef: `Achieved Level ${nextLevel}`,
                    status: 'Success',
                    createdAt: nowStamp(),
                  },
                  ...state.walletTransactions,
                ]
              : state.walletTransactions,
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Hosts',
                action: 'PROMOTED_HOST_LEVEL',
                target: host.name,
                details: `Promoted to Level ${nextLevel} & credited ${bonus} bonus coins`,
                severity: 'Info',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      setCustomerStatus: (id, status) =>
        set((state) => {
          const c = state.customers.find((x) => x.id === id);
          return {
            customers: state.customers.map((x) => (x.id === id ? { ...x, status } : x)),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Customers',
                action: `SET_STATUS_${status.toUpperCase()}`,
                target: c?.name ?? id,
                details: `Changed customer ${id} status to ${status}`,
                severity: 'Warning',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      adjustCustomerCoins: (id, delta) =>
        set((state) => {
          const c = state.customers.find((x) => x.id === id);
          return {
            customers: state.customers.map((x) =>
              x.id === id ? { ...x, coinBalance: Math.max(0, x.coinBalance + delta) } : x,
            ),
            walletTransactions: [
              {
                id: `WTX-${Date.now()}`,
                type: 'Admin Adjustment',
                userType: 'Customer',
                actorName: c?.name ?? id,
                coins: delta,
                gatewayOrRef: 'Manual Admin Credit',
                status: 'Success',
                createdAt: nowStamp(),
              },
              ...state.walletTransactions,
            ],
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Customers',
                action: 'ADJUSTED_COINS',
                target: c?.name ?? id,
                details: `Adjusted wallet by ${delta > 0 ? `+${delta}` : delta} coins`,
                severity: 'Info',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      updateWalletTier: (tier) =>
        set((state) => ({
          walletTiers: state.walletTiers.map((t) => (t.id === tier.id ? tier : t)),
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Wallet Tiers',
              action: 'UPDATED_TIER',
              target: tier.name,
              details: `Set ${tier.name} min threshold to ${tier.minCoins} coins (${tier.bonusCoinsLabel})`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      verifyAgency: (id) =>
        set((state) => ({
          agencies: state.agencies.map((a) =>
            a.id === id ? { ...a, status: 'verified' } : a,
          ),
        })),

      toggleAgencyStatus: (id) =>
        set((state) => ({
          agencies: state.agencies.map((a) =>
            a.id === id
              ? { ...a, status: a.status === 'suspended' ? 'verified' : 'suspended' }
              : a,
          ),
        })),

      toggleRoomStatus: (id) =>
        set((state) => ({
          rooms: state.rooms.map((r) =>
            r.id === id
              ? { ...r, status: r.status === 'active' ? 'closed' : 'active' }
              : r,
          ),
        })),

      addCoinPackage: (pkg) =>
        set((state) => ({
          coinPackages: [
            ...state.coinPackages,
            { ...pkg, id: `PKG-${Date.now()}` },
          ],
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Coin Packages',
              action: 'CREATED_PACKAGE',
              target: pkg.name,
              details: `Added ${pkg.coins} (+${pkg.bonusCoins}) coins for ₹${pkg.priceInr}`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      toggleCoinPackage: (id) =>
        set((state) => ({
          coinPackages: state.coinPackages.map((p) =>
            p.id === id ? { ...p, active: !p.active } : p,
          ),
        })),

      deleteCoinPackage: (id, reason) =>
        set((state) => {
          const pkg = state.coinPackages.find((p) => p.id === id);
          return {
            coinPackages: state.coinPackages.filter((p) => p.id !== id),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Deletion',
                module: 'Coin Packages',
                action: 'DELETED_PACKAGE',
                target: `${pkg?.name ?? id} (${pkg?.coins ?? 0} coins)`,
                details: `Reason: ${reason}`,
                severity: 'High',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      addGift: (gift) =>
        set((state) => ({
          gifts: [...state.gifts, { ...gift, id: `GFT-${Date.now()}` }],
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Virtual Gifts',
              action: 'CREATED_GIFT',
              target: gift.name,
              details: `Category: ${gift.category}, Price: ${gift.coins} coins`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      updateGift: (gift) =>
        set((state) => ({
          gifts: state.gifts.map((g) => (g.id === gift.id ? gift : g)),
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Virtual Gifts',
              action: 'UPDATED_GIFT',
              target: gift.name,
              details: `Category: ${gift.category}, Price: ${gift.coins} coins`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      toggleGift: (id) =>
        set((state) => ({
          gifts: state.gifts.map((g) =>
            g.id === id ? { ...g, active: !g.active } : g,
          ),
        })),

      deleteGift: (id, reason) =>
        set((state) => {
          const gift = state.gifts.find((g) => g.id === id);
          return {
            gifts: state.gifts.filter((g) => g.id !== id),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Deletion',
                module: 'Virtual Gifts',
                action: 'DELETED_GIFT',
                target: `${gift?.name ?? id} (${gift?.category ?? ''})`,
                details: `Reason: ${reason}`,
                severity: 'High',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      updateHostLevelConfig: (config) =>
        set((state) => ({
          hostLevels: state.hostLevels.map((l) =>
            l.level === config.level ? config : l,
          ),
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Commission & Levels',
              action: 'UPDATED_LEVEL_CONFIG',
              target: config.title,
              details: `Bonus: ${config.levelUpBonusCoins} coins`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      addSlabToLevel: (level, slab) =>
        set((state) => ({
          hostLevels: state.hostLevels.map((l) => {
            if (l.level !== level) return l;
            const newSlab: SlabRule = { ...slab, id: `SLB-${Date.now()}` };
            return slab.serviceType === 'video'
              ? { ...l, videoSlabs: [...l.videoSlabs, newSlab] }
              : { ...l, chatSlabs: [...l.chatSlabs, newSlab] };
          }),
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Commission & Levels',
              action: 'ADDED_SLAB',
              target: `Level ${level} (${slab.serviceType})`,
              details: `${slab.durationLabel}: User ${slab.userPriceCoins}c / Host ${slab.hostEarningCoins}c`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      deleteSlabFromLevel: (level, serviceType, slabId, reason) =>
        set((state) => ({
          hostLevels: state.hostLevels.map((l) => {
            if (l.level !== level) return l;
            return serviceType === 'video'
              ? { ...l, videoSlabs: l.videoSlabs.filter((s) => s.id !== slabId) }
              : { ...l, chatSlabs: l.chatSlabs.filter((s) => s.id !== slabId) };
          }),
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Deletion',
              module: 'Commission & Levels',
              action: 'DELETED_SLAB',
              target: `Level ${level} ${serviceType} slab ${slabId}`,
              details: `Reason: ${reason}`,
              severity: 'High',
            }),
            ...state.auditLogs,
          ],
        })),

      approveWithdrawal: (id, utr) =>
        set((state) => {
          const w = state.withdrawals.find((x) => x.id === id);
          return {
            withdrawals: state.withdrawals.map((x) =>
              x.id === id
                ? {
                    ...x,
                    kycStatus: 'Approved',
                    payoutStatus: 'Paid',
                    utr:
                      utr ||
                      `UTR${Math.floor(10000000 + Math.random() * 89999999)}`,
                  }
                : x,
            ),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Withdrawals & KYC',
                action: 'APPROVED_PAYOUT',
                target: `${w?.hostName ?? id} (${w?.coins ?? 0} coins)`,
                details: `KYC verified & payout released`,
                severity: 'Info',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      rejectWithdrawal: (id) =>
        set((state) => ({
          withdrawals: state.withdrawals.map((x) =>
            x.id === id
              ? { ...x, kycStatus: 'Rejected', payoutStatus: 'Rejected' }
              : x,
          ),
        })),

      toggleFaceFilter: (id) =>
        set((state) => ({
          faceFilters: state.faceFilters.map((f) =>
            f.id === id ? { ...f, active: !f.active } : f,
          ),
        })),

      deleteFaceFilter: (id, reason) =>
        set((state) => {
          const filter = state.faceFilters.find((f) => f.id === id);
          return {
            faceFilters: state.faceFilters.filter((f) => f.id !== id),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Deletion',
                module: 'Face Filters',
                action: 'DELETED_FILTER',
                target: filter?.name ?? id,
                details: `Reason: ${reason}`,
                severity: 'High',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      updateCallSettings: (callSettings) =>
        set((state) => ({
          callSettings,
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Call Settings',
              action: 'UPDATED_CALL_SETTINGS',
              target: `${callSettings.autoAcceptSeconds}s Auto-Accept`,
              details: `AutoAccept=${callSettings.autoAcceptEnabled}, Heartbeat=${callSettings.heartbeatSeconds}s`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      toggleMaintenanceMode: () =>
        set((state) => ({ maintenanceMode: !state.maintenanceMode })),

      saveAdminRole: (role) =>
        set((state) => {
          const exists = state.adminRoles.some((r) => r.id === role.id);
          return {
            adminRoles: exists
              ? state.adminRoles.map((r) => (r.id === role.id ? role : r))
              : [...state.adminRoles, role],
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Audit',
                module: 'Roles & Members',
                action: exists ? 'UPDATED_ROLE' : 'CREATED_ROLE',
                target: role.name,
                details: `Permissions count: ${role.permissions.length}`,
                severity: 'Warning',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      addAdminMember: (member) =>
        set((state) => ({
          adminMembers: [
            ...state.adminMembers,
            { ...member, id: `ADM-${Date.now()}`, lastLogin: 'Never' },
          ],
          auditLogs: [
            buildAuditEntry(state, {
              kind: 'Audit',
              module: 'Roles & Members',
              action: 'ADDED_MEMBER',
              target: member.name,
              details: `Email: ${member.email}`,
              severity: 'Info',
            }),
            ...state.auditLogs,
          ],
        })),

      toggleAdminMemberActive: (id) =>
        set((state) => ({
          adminMembers: state.adminMembers.map((m) =>
            m.id === id ? { ...m, active: !m.active } : m,
          ),
        })),

      deleteAdminMember: (id, reason) =>
        set((state) => {
          const m = state.adminMembers.find((x) => x.id === id);
          return {
            adminMembers: state.adminMembers.filter((x) => x.id !== id),
            auditLogs: [
              buildAuditEntry(state, {
                kind: 'Deletion',
                module: 'Roles & Members',
                action: 'DELETED_MEMBER',
                target: `${m?.name ?? id} (${m?.email ?? ''})`,
                details: `Reason: ${reason}`,
                severity: 'High',
              }),
              ...state.auditLogs,
            ],
          };
        }),

      resetAllSeedData: () => set({ ...INITIAL_ADMIN_SEED }),
    }),
    {
      name: 'lovevibe-admin-seed-v2',
    },
  ),
);

export type { HostRecord };
