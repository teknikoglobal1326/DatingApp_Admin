# LoveVibe Admin — Remaining Tasks

> Full cross-repo checklist & home laptop setup is also in `DatingApp_Backend/REMAINING_TASKS.md`.

## Remaining in `DatingApp_Admin`
- [ ] **Connect Live Backend APIs:** Replace `localStorage` seeder (`src/shared/stores/seedData.store.ts`) with TanStack Query hooks calling `http://localhost:3000/api/v1`:
  - `POST /auth/admin/login` (with `withCredentials: true`)
  - `GET /admin/hosts`, `GET /admin/hosts/:id`, `PATCH /admin/hosts/:id/approval`, `PATCH /admin/hosts/:id/override-image`
  - `GET /admin/customers`, `PATCH /admin/customers/:id/status`
  - `GET /admin/agencies`, `PATCH /admin/agencies/:id/status`
  - `GET /payments/admin/packages`, `POST /payments/admin/packages`, `DELETE /payments/admin/packages/:id`
  - `GET /gifts`, `POST /gifts/admin`, `DELETE /gifts/admin/:id`
  - `GET /admin/commission/levels`, `POST /admin/commission/slabs`, `DELETE /admin/commission/slabs/:id`, `GET /admin/commission/tiers`, `PATCH /admin/commission/coin-rate`
  - `GET /withdrawals/admin`, `POST /withdrawals/admin/:id/approve`, `POST /withdrawals/admin/:id/reject`
  - `GET /admin/transactions/wallet`, `GET /admin/transactions/service`
  - `GET /admin/rbac/roles`, `POST /admin/rbac/roles`, `GET /admin/rbac/members`, `POST /admin/rbac/members`, `DELETE /admin/rbac/members/:id`
  - `GET /admin/audit-logs`
  - `GET/POST/PATCH/DELETE /admin/system-config/face-filters` & `GET/PUT /admin/system-config/call-settings`
- [ ] **Optional Screens:** `Support Tickets`, `CMS & Banners`, `Broadcast Notifications`, and dedicated `KYC Review Queue` page.
- [ ] **Admin 2FA:** Add TOTP 2FA verification flow in `src/features/auth/pages/LoginPage.tsx`.
