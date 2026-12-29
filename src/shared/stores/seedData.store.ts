import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AdminSeedState,
  CallSettingsData,
  CoinPackageRecord,
  CommissionRuleRecord,
  CustomerRecord,
  HostRecord,
  INITIAL_ADMIN_SEED,
} from '@/shared/seeds/adminSeeder';

interface SeedStore extends AdminSeedState {
  approveHost: (id: string) => void;
  rejectHost: (id: string) => void;
  toggleHostBoost: (id: string) => void;
  setCustomerStatus: (id: string, status: CustomerRecord['status']) => void;
  adjustCustomerCoins: (id: string, delta: number) => void;
  verifyAgency: (id: string) => void;
  toggleAgencyStatus: (id: string) => void;
  toggleRoomStatus: (id: string) => void;
  addCoinPackage: (pkg: Omit<CoinPackageRecord, 'id'>) => void;
  toggleCoinPackage: (id: string) => void;
  toggleGift: (id: string) => void;
  updateCommissionRule: (rule: CommissionRuleRecord) => void;
  approveWithdrawal: (id: string, utr?: string) => void;
  rejectWithdrawal: (id: string) => void;
  toggleFaceFilter: (id: string) => void;
  updateCallSettings: (settings: CallSettingsData) => void;
  toggleMaintenanceMode: () => void;
  resetAllSeedData: () => void;
}

export const useSeedStore = create<SeedStore>()(
  persist(
    (set) => ({
      ...INITIAL_ADMIN_SEED,

      approveHost: (id) =>
        set((state) => ({
          hosts: state.hosts.map((h) =>
            h.id === id
              ? { ...h, approvalStatus: 'approved', status: 'Online' }
              : h,
          ),
          reportsLogs: [
            {
              id: `LOG-${Date.now()}`,
              kind: 'Audit',
              actor: 'Super Admin',
              action: 'APPROVED_HOST',
              target: id,
              severity: 'Info',
              createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            },
            ...state.reportsLogs,
          ],
        })),

      rejectHost: (id) =>
        set((state) => ({
          hosts: state.hosts.map((h) =>
            h.id === id ? { ...h, approvalStatus: 'rejected' } : h,
          ),
          reportsLogs: [
            {
              id: `LOG-${Date.now()}`,
              kind: 'Audit',
              actor: 'Super Admin',
              action: 'REJECTED_HOST',
              target: id,
              severity: 'Warning',
              createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
            },
            ...state.reportsLogs,
          ],
        })),

      toggleHostBoost: (id) =>
        set((state) => ({
          hosts: state.hosts.map((h) =>
            h.id === id ? { ...h, boosted: !h.boosted } : h,
          ),
        })),

      setCustomerStatus: (id, status) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id ? { ...c, status } : c,
          ),
        })),

      adjustCustomerCoins: (id, delta) =>
        set((state) => ({
          customers: state.customers.map((c) =>
            c.id === id
              ? { ...c, coinBalance: Math.max(0, c.coinBalance + delta) }
              : c,
          ),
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
              ? {
                  ...a,
                  status: a.status === 'suspended' ? 'verified' : 'suspended',
                }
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
            { ...pkg, id: `PKG-${state.coinPackages.length + 1}` },
          ],
        })),

      toggleCoinPackage: (id) =>
        set((state) => ({
          coinPackages: state.coinPackages.map((p) =>
            p.id === id ? { ...p, active: !p.active } : p,
          ),
        })),

      toggleGift: (id) =>
        set((state) => ({
          gifts: state.gifts.map((g) =>
            g.id === id ? { ...g, active: !g.active } : g,
          ),
        })),

      updateCommissionRule: (rule) =>
        set((state) => ({
          commissionRules: state.commissionRules.map((r) =>
            r.id === rule.id ? rule : r,
          ),
        })),

      approveWithdrawal: (id, utr) =>
        set((state) => ({
          withdrawals: state.withdrawals.map((w) =>
            w.id === id
              ? {
                  ...w,
                  kycStatus: 'Approved',
                  payoutStatus: 'Paid',
                  utr: utr || `UTR${Math.floor(10000000 + Math.random() * 89999999)}`,
                }
              : w,
          ),
        })),

      rejectWithdrawal: (id) =>
        set((state) => ({
          withdrawals: state.withdrawals.map((w) =>
            w.id === id
              ? { ...w, kycStatus: 'Rejected', payoutStatus: 'Rejected' }
              : w,
          ),
        })),

      toggleFaceFilter: (id) =>
        set((state) => ({
          faceFilters: state.faceFilters.map((f) =>
            f.id === id ? { ...f, active: !f.active } : f,
          ),
        })),

      updateCallSettings: (callSettings) => set({ callSettings }),

      toggleMaintenanceMode: () =>
        set((state) => ({ maintenanceMode: !state.maintenanceMode })),

      resetAllSeedData: () => set({ ...INITIAL_ADMIN_SEED }),
    }),
    {
      name: 'lovevibe-admin-seed-v1',
    },
  ),
);

export type { HostRecord };
