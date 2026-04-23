import React from 'react';
import { createBrowserRouter, redirect } from 'react-router';
import { Layout } from './components/Layout';

// Settings pages
import AccountPage from './pages/settings/AccountPage';
import AccountTypePage from './pages/settings/AccountTypePage';
import AreaManagerPage from './pages/settings/AreaManagerPage';
import SupervisorZonePage from './pages/settings/SupervisorZonePage';
import BrandPage from './pages/settings/BrandPage';
import SubBrandPage from './pages/settings/SubBrandPage';
import ChannelPage from './pages/settings/ChannelPage';
import CompetitorPage from './pages/settings/CompetitorPage';
import CustomerGroupPage from './pages/settings/CustomerGroupPage';
import JobTitlePage from './pages/settings/JobTitlePage';
import PositionPage from './pages/settings/PositionPage';
import PromotionPage from './pages/settings/PromotionPage';
import ReasonPage from './pages/settings/ReasonPage';

// To Do pages
import EmployeeDashboardPage from './pages/todo/EmployeeDashboardPage';
import MyTasksPage from './pages/todo/MyTasksPage';
import TeamOverviewPage from './pages/todo/TeamOverviewPage';
import AdminCalendarPage from './pages/todo/AdminCalendarPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        index: true,
        loader: () => redirect('/todo/dashboard'),
      },
      // Settings routes
      { path: 'settings/account', Component: AccountPage },
      { path: 'settings/account-type', Component: AccountTypePage },
      { path: 'settings/area-manager', Component: AreaManagerPage },
      { path: 'settings/supervisor-zone', Component: SupervisorZonePage },
      { path: 'settings/brand', Component: BrandPage },
      { path: 'settings/sub-brand', Component: SubBrandPage },
      { path: 'settings/channel', Component: ChannelPage },
      { path: 'settings/competitor', Component: CompetitorPage },
      { path: 'settings/customer-group', Component: CustomerGroupPage },
      { path: 'settings/job-title', Component: JobTitlePage },
      { path: 'settings/position', Component: PositionPage },
      { path: 'settings/promotion', Component: PromotionPage },
      { path: 'settings/reason', Component: ReasonPage },
      // To Do routes
      { path: 'todo/dashboard', Component: EmployeeDashboardPage },
      { path: 'todo/my-tasks', Component: MyTasksPage },
      { path: 'todo/team-overview', Component: TeamOverviewPage },
      { path: 'todo/admin', Component: AdminCalendarPage },
      // Fallback
      {
        path: '*',
        Component: () => (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <p className="text-2xl font-bold mb-2">404</p>
            <p className="text-sm">ไม่พบหน้าที่ต้องการ</p>
          </div>
        ),
      },
    ],
  },
]);