import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { CheckCircle2, Clock, X, Users, TrendingUp, Download } from 'lucide-react';
import { useApp } from '../../context/AppStore';
import { Employee, PRIORITY_LABELS, PRIORITY_COLORS } from '../../data/mockData';

interface EmployeeSummary {
  employee: Employee;
  total: number;
  submitted: number;
  pending: number;
  pct: number;
}

export default function TeamOverviewPage() {
  const { employees, getEmployeeTasks } = useApp();
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeSummary | null>(null);
  const [filterBrand, setFilterBrand] = useState<string>('all');

  const summaries: EmployeeSummary[] = employees.map(emp => {
    const tasks = getEmployeeTasks(emp.id);
    const submitted = tasks.filter(t => t.status.status === 'submitted').length;
    const total = tasks.length;
    return {
      employee: emp,
      total,
      submitted,
      pending: total - submitted,
      pct: total > 0 ? Math.round((submitted / total) * 100) : 0,
    };
  });

  const stores = ['all', ...Array.from(new Set(employees.map(e => e.store)))];
  const filtered = filterBrand === 'all' ? summaries : summaries.filter(s => s.employee.store === filterBrand);

  const totalEmp = filtered.length;
  const fullySubmitted = filtered.filter(s => s.pct === 100).length;
  const avgPct = filtered.length > 0 ? Math.round(filtered.reduce((a, s) => a + s.pct, 0) / filtered.length) : 0;

  const today = new Date().toLocaleDateString('th-TH', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const barData = filtered.map(s => ({
    name: s.employee.name.split(' ')[0],
    pct: s.pct,
    fullName: s.employee.name,
    store: s.employee.store,
  }));

  const handleExport = () => {
    // Collect all unique tasks across filtered employees
    const allTasksMap = new Map<string, { id: string; name: string; reportType: string }>();
    filtered.forEach(summary => {
      getEmployeeTasks(summary.employee.id).forEach(({ task }) => {
        if (!allTasksMap.has(task.id)) {
          allTasksMap.set(task.id, { id: task.id, name: task.name, reportType: task.reportType });
        }
      });
    });
    const allTasks = Array.from(allTasksMap.values());

    const headers = [
      'ชื่อพนักงาน',
      'ร้านค้า',
      ...allTasks.map(t => `${t.name} (${t.reportType})`),
      'ส่งแล้ว',
      'รอส่ง',
      '% สำเร็จ',
    ];

    const rows = filtered.map(summary => {
      const tasks = getEmployeeTasks(summary.employee.id);
      const taskStatusMap: Record<string, string> = {};
      tasks.forEach(({ task, status }) => {
        taskStatusMap[task.id] = status.status === 'submitted'
          ? `ส่งแล้ว${status.submittedAt ? ' ' + status.submittedAt : ''}`
          : 'รอส่ง';
      });
      return [
        summary.employee.name,
        summary.employee.store,
        ...allTasks.map(t => taskStatusMap[t.id] ?? '-'),
        String(summary.submitted),
        String(summary.pending),
        `${summary.pct}%`,
      ];
    });

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toISOString().split('T')[0];
    link.download = `team-overview-${dateStr}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">ภาพรวมทีม (Supervisor)</h1>
          <p className="text-sm text-gray-500 mt-0.5">{today}</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterBrand}
            onChange={e => setFilterBrand(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 bg-white"
          >
            {stores.map(s => (
              <option key={s} value={s}>{s === 'all' ? 'ทั้งหมด' : s}</option>
            ))}
          </select>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl font-medium hover:opacity-90 transition-opacity"
            style={{ background: '#0B1464', color: 'white' }}
          >
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#EFF6FF' }}>
            <Users size={18} color="#2563EB" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{totalEmp}</p>
            <p className="text-xs text-gray-500">พนักงานทั้งหมด</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#F0FDF4' }}>
            <CheckCircle2 size={18} color="#22C55E" />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: '#22C55E' }}>{fullySubmitted}</p>
            <p className="text-xs text-gray-500">ส่งครบ 100%</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#FFF9E6' }}>
            <TrendingUp size={18} color="#F5A623" />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: '#F5A623' }}>{avgPct}%</p>
            <p className="text-xs text-gray-500">เฉลี่ยทีม</p>
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-semibold text-gray-800 mb-4">% การส่งงานของแต่ละพนักงาน</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B7280' }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6B7280' }} tickFormatter={v => `${v}%`} />
            <Tooltip
              formatter={(v: number, _: string, props: { payload?: { fullName?: string; store?: string } }) => [
                `${v}%`,
                props.payload?.fullName ?? ''
              ]}
              contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }}
            />
            <Bar dataKey="pct" radius={[6, 6, 0, 0]}>
              {barData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.pct >= 80 ? '#22C55E' : entry.pct >= 50 ? '#F5A623' : '#EF4444'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">รายชื่อพนักงานในทีม</h2>
          <p className="text-xs text-gray-400">คลิก "ดูรายการ" เพื่อดูสถานะรายงานแต่ละประเภท</p>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid #F5F5F5', background: '#FAFAFA' }}>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">ชื่อพนักงาน</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500">ร้านค้า</th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500">งานวันนี้</th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500">ส่งแล้ว</th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500">รอส่ง</th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500">% สำเร็จ</th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-gray-500">ดูรายละเอียด</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(summary => (
              <tr
                key={summary.employee.id}
                className="hover:bg-gray-50 transition-colors"
                style={{ borderBottom: '1px solid #F5F5F5' }}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: '#0B1464' }}
                    >
                      {summary.employee.name[0]}
                    </div>
                    <span className="text-sm text-gray-800">{summary.employee.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{summary.employee.store}</td>
                <td className="py-3 px-4 text-center text-sm text-gray-700">{summary.total}</td>
                <td className="py-3 px-4 text-center">
                  <span className="text-sm font-medium" style={{ color: '#22C55E' }}>{summary.submitted}</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="text-sm font-medium" style={{ color: '#F5A623' }}>{summary.pending}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-20 h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${summary.pct}%`,
                          background: summary.pct >= 80 ? '#22C55E' : summary.pct >= 50 ? '#F5A623' : '#EF4444',
                        }}
                      />
                    </div>
                    <span
                      className="text-xs font-semibold w-9 text-right"
                      style={{ color: summary.pct >= 80 ? '#22C55E' : summary.pct >= 50 ? '#D97706' : '#EF4444' }}
                    >
                      {summary.pct}%
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => setSelectedEmployee(summary)}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
                    style={{ background: '#EFF6FF', color: '#2563EB' }}
                  >
                    ดูรายการ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Employee detail modal */}
      {selectedEmployee && (
        <EmployeeDetailModal summary={selectedEmployee} onClose={() => setSelectedEmployee(null)} />
      )}
    </div>
  );
}

function EmployeeDetailModal({ summary, onClose }: { summary: EmployeeSummary; onClose: () => void }) {
  const { getEmployeeTasks } = useApp();
  const tasks = getEmployeeTasks(summary.employee.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.45)' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4" style={{ background: '#0B1464' }}>
          <div>
            <p className="text-white font-semibold">{summary.employee.name}</p>
            <p className="text-blue-300 text-xs">{summary.employee.store} • {summary.employee.position}</p>
          </div>
          <button onClick={onClose} className="text-gray-300 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-gray-100 border-b border-gray-100">
          {[
            { label: 'งานทั้งหมด', value: summary.total, color: '#2563EB' },
            { label: 'ส่งแล้ว', value: summary.submitted, color: '#22C55E' },
            { label: 'รอส่ง', value: summary.pending, color: '#F5A623' },
          ].map(s => (
            <div key={s.label} className="bg-white py-3 text-center">
              <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Report detail header */}
        <div className="px-6 pt-4 pb-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">รายการรายงานวันนี้</p>
        </div>

        <div className="px-6 pb-4 space-y-2 max-h-72 overflow-y-auto">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-8">ไม่มีงานสำหรับวันนี้</p>
          ) : (
            tasks.map(({ task, status }) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: status.status === 'submitted' ? '#F0FDF4' : '#FFF9E6',
                  border: `1px solid ${status.status === 'submitted' ? '#BBF7D0' : '#FDE68A'}`,
                }}
              >
                {/* Priority badge */}
                <span
                  className="px-2 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: PRIORITY_COLORS[task.priority] }}
                >
                  {PRIORITY_LABELS[task.priority]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{task.name}</p>
                  <p className="text-xs text-gray-500">{task.reportType} • {task.brand}</p>
                </div>
                {/* Status */}
                {status.status === 'submitted' ? (
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <CheckCircle2 size={15} color="#22C55E" />
                    <span className="text-xs text-gray-500">{status.submittedAt}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Clock size={14} color="#F5A623" />
                    <span className="text-xs" style={{ color: '#92400E' }}>รอส่ง</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Progress bar inside modal */}
        <div className="px-6 pb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">ความคืบหน้า</span>
            <span className="text-xs font-bold" style={{ color: summary.pct >= 80 ? '#22C55E' : summary.pct >= 50 ? '#F5A623' : '#EF4444' }}>
              {summary.pct}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${summary.pct}%`,
                background: summary.pct >= 80 ? '#22C55E' : summary.pct >= 50 ? '#F5A623' : '#EF4444',
              }}
            />
          </div>
        </div>

        <div className="px-6 pb-5 pt-3">
          <button
            onClick={onClose}
            className="w-full py-2.5 text-sm rounded-xl text-white font-medium"
            style={{ background: '#F5A623' }}
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}
