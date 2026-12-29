import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { LiveHostsPage } from '@/features/operations/pages/LiveHostsPage';
import { HostApprovalsPage } from '@/features/operations/pages/HostApprovalsPage';
import { CustomersPage } from '@/features/operations/pages/CustomersPage';
import { AgenciesPage } from '@/features/operations/pages/AgenciesPage';
import { LiveRoomsPage } from '@/features/operations/pages/LiveRoomsPage';
import { CoinPackagesPage } from '@/features/monetization/pages/CoinPackagesPage';
import { VirtualGiftsPage } from '@/features/monetization/pages/VirtualGiftsPage';
import { CommissionRulesPage } from '@/features/monetization/pages/CommissionRulesPage';
import { WithdrawalsPage } from '@/features/monetization/pages/WithdrawalsPage';
import { TransactionsPage } from '@/features/monetization/pages/TransactionsPage';
import { FaceFiltersPage } from '@/features/system/pages/FaceFiltersPage';
import { CallSettingsPage } from '@/features/system/pages/CallSettingsPage';
import { ReportsLogsPage } from '@/features/system/pages/ReportsLogsPage';
import { SettingsPage } from '@/features/system/pages/SettingsPage';

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: <AdminLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'hosts', element: <LiveHostsPage /> },
      { path: 'host-approvals', element: <HostApprovalsPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'agencies', element: <AgenciesPage /> },
      { path: 'rooms', element: <LiveRoomsPage /> },
      { path: 'coin-packages', element: <CoinPackagesPage /> },
      { path: 'gifts', element: <VirtualGiftsPage /> },
      { path: 'commission', element: <CommissionRulesPage /> },
      { path: 'withdrawals', element: <WithdrawalsPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'face-filters', element: <FaceFiltersPage /> },
      { path: 'call-settings', element: <CallSettingsPage /> },
      { path: 'reports-logs', element: <ReportsLogsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
]);

export const AppRoutes: React.FC = () => <RouterProvider router={router} />;
