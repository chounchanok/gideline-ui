import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { ChevronDown, Settings, Sun, User, Bell, Clock, ListChecks, Users, CalendarDays, LayoutDashboard } from 'lucide-react';
import { AppProvider, useApp } from '../context/AppStore';
import { NotificationPopup } from './NotificationPopup';

const TODO_ITEMS = [
  { label: 'แดชบอร์ด', path: '/todo/dashboard', Icon: LayoutDashboard },
  { label: 'รายการงานของฉัน', path: '/todo/my-tasks', Icon: ListChecks },
  { label: 'ภาพรวมทีม', path: '/todo/team-overview', Icon: Users },
  { label: 'จัดการงาน (Admin)', path: '/todo/admin', Icon: CalendarDays },
];

const ROLE_LABELS: Record<string, string> = {
  employee: '👤 พนักงาน',
  supervisor: '👥 Supervisor',
  admin: '⚙️ Admin',
};

// Outer shell — provides context to everything below
export function Layout() {
  return (
    <AppProvider>
      <LayoutInner />
    </AppProvider>
  );
}

// Inner shell — safely consumes context
function LayoutInner() {
  const { userRole, setUserRole, showNotification, setShowNotification, pendingTodayTasks } = useApp();
  const [todoOpen, setTodoOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f0f4f8' }}>
      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col flex-shrink-0 overflow-y-auto"
        style={{ width: 265, background: '#0B1464' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 pt-5 pb-3">
          <div
            className="flex items-center rounded px-2 py-1"
            style={{ background: '#1565C0', border: '1px solid #2979CE' }}
          >
            <span style={{ color: 'white', fontWeight: 900, fontSize: 20, fontFamily: 'sans-serif' }}>i</span>
            <span style={{ color: '#F5A623', fontWeight: 700, fontSize: 20, fontFamily: 'sans-serif' }}>-SERV</span>
          </div>
          <Clock size={16} color="#6B7CC0" />
        </div>

        {/* Role Switcher */}
        <div className="px-3 pb-3">
          <select
            value={userRole}
            onChange={e => setUserRole(e.target.value as 'employee' | 'supervisor' | 'admin')}
            className="w-full text-xs px-3 py-2 rounded-lg focus:outline-none cursor-pointer"
            style={{ background: '#1A2A8F', color: 'white', border: '1px solid #2E3DA0' }}
          >
            <option value="employee">👤 พนักงาน</option>
            <option value="supervisor">👥 Supervisor</option>
            <option value="admin">⚙️ Admin (Brand)</option>
          </select>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 pb-4 overflow-y-auto space-y-1">
          {/* TO DO LIST Section */}
          <p className="text-xs font-semibold tracking-widest px-2 pt-3 pb-1" style={{ color: '#6B7CC0' }}>
            TO DO LIST
          </p>

          <button
            onClick={() => setTodoOpen(v => !v)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-colors"
            style={{ color: '#CBD5E1' }}
          >
            <div className="flex items-center gap-2">
              <ListChecks size={16} style={{ color: '#6B7CC0' }} />
              <span className="font-medium">Task Management</span>
            </div>
            <ChevronDown
              size={14}
              style={{ transform: todoOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', color: '#6B7CC0' }}
            />
          </button>

          {todoOpen && (
            <div className="pl-2 space-y-0.5">
              {TODO_ITEMS.map(({ label, path, Icon }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm transition-all"
                  style={{
                    background: isActive(path) ? '#F5A623' : 'transparent',
                    color: isActive(path) ? 'white' : '#A0AEC0',
                  }}
                >
                  <Icon size={14} style={{ flexShrink: 0, color: isActive(path) ? 'white' : '#4A5580' }} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </nav>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header gradient */}
        <header
          className="flex items-center justify-between px-6"
          style={{
            background: 'linear-gradient(135deg, #E8F4FD 0%, #C5DCF5 50%, #A8CAF0 100%)',
            minHeight: 60,
            flexShrink: 0,
          }}
        >
          <div />
          <div className="flex items-center gap-4">
            {/* Notification bell */}
            <button
              onClick={() => setShowNotification(true)}
              className="relative p-1"
            >
              <Bell size={20} style={{ color: '#4A5580' }} />
              {pendingTodayTasks.length > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-xs text-white font-bold"
                  style={{ background: '#EF4444', fontSize: 9 }}
                >
                  {pendingTodayTasks.length}
                </span>
              )}
            </button>
            <Sun size={20} style={{ color: '#4A5580' }} />
            <div className="relative">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#2563EB' }}>
                <User size={15} color="white" />
              </div>
              <span
                className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white"
                style={{ background: '#22C55E' }}
              />
            </div>
            <div className="text-xs text-gray-600">
              <div className="font-semibold">สมชาย ใจดี</div>
              <div style={{ color: '#6B7CC0' }}>{ROLE_LABELS[userRole]}</div>
            </div>
          </div>
        </header>

        {/* Blue accent bar */}
        <div style={{ background: 'linear-gradient(to right, #1565C0, #0B1464)', height: 6, flexShrink: 0 }} />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

      {/* ── Floating Settings Gear ── */}
      <button
        onClick={() => setShowSettings(v => !v)}
        className="fixed right-0 top-1/2 -translate-y-1/2 p-2.5 rounded-l-xl shadow-lg z-40 transition-colors"
        style={{ background: '#F5A623' }}
      >
        <Settings size={18} color="white" />
      </button>

      {/* ── Notification Popup ── */}
      {showNotification && (
        <NotificationPopup
          tasks={pendingTodayTasks}
          onDismiss={() => setShowNotification(false)}
        />
      )}
    </div>
  );
}