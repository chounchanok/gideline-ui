import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CheckCircle2, Clock, AlertTriangle, TrendingUp, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppStore';
import { useNavigate } from 'react-router';
import { TODAY, PRIORITY_LABELS, PRIORITY_COLORS } from '../../data/mockData';

export default function EmployeeDashboardPage() {
  const { tasks, currentEmployee, getEmployeeTasks } = useApp();
  const navigate = useNavigate();

  const myTasks = getEmployeeTasks(currentEmployee.id);
  const submitted = myTasks.filter(t => t.status.status === 'submitted');
  const pending = myTasks.filter(t => t.status.status === 'pending');

  const todayAllTasks = tasks.filter(t => t.scheduledDate === TODAY);
  const submittedAll = todayAllTasks.filter(t => t.status === 'submitted');
  const pendingAll = todayAllTasks.filter(t => t.status === 'pending');

  const chartData = [
    { name: 'ส่งแล้ว', value: submitted.length, color: '#22C55E' },
    { name: 'รอดำเนินการ', value: pending.length, color: '#F5A623' },
  ];

  const today = new Date();
  const dateStr = today.toLocaleDateString('th-TH', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const pct = myTasks.length > 0 ? Math.round((submitted.length / myTasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-800">แดชบอร์ดพนักงาน</h1>
        <p className="text-sm text-gray-500 mt-0.5">{dateStr}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="งานทั้งหมดวันนี้"
          value={myTasks.length}
          icon={<TrendingUp size={20} />}
          color="#2563EB"
          bg="#EFF6FF"
        />
        <StatCard
          label="ส่งแล้ว"
          value={submitted.length}
          icon={<CheckCircle2 size={20} />}
          color="#22C55E"
          bg="#F0FDF4"
        />
        <StatCard
          label="รอดำเนินการ"
          value={pending.length}
          icon={<Clock size={20} />}
          color="#F5A623"
          bg="#FFF9E6"
        />
        <StatCard
          label="ความสำเร็จ"
          value={`${pct}%`}
          icon={<AlertTriangle size={20} />}
          color={pct >= 80 ? '#22C55E' : pct >= 50 ? '#F5A623' : '#EF4444'}
          bg={pct >= 80 ? '#F0FDF4' : pct >= 50 ? '#FFF9E6' : '#FEF2F2'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-800 mb-4">สัดส่วนการส่งงานวันนี้</h2>
          {myTasks.length === 0 ? (
            <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
              ไม่มีงานสำหรับวันนี้
            </div>
          ) : (
            <div className="relative">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [`${value} รายการ`, name]}
                  />
                  <Legend
                    formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ top: -10 }}>
                <span className="text-3xl font-bold text-gray-800">{pct}%</span>
                <span className="text-xs text-gray-500">ส่งแล้ว</span>
              </div>
            </div>
          )}
        </div>

        {/* Today's tasks preview */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">รายการงานวันนี้</h2>
            <button
              onClick={() => navigate('/todo/my-tasks')}
              className="flex items-center gap-1 text-xs font-medium"
              style={{ color: '#F5A623' }}
            >
              ดูทั้งหมด <ChevronRight size={14} />
            </button>
          </div>
          {myTasks.length === 0 ? (
            <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
              ไม่มีงานสำหรับวันนี้
            </div>
          ) : (
            <div className="space-y-3">
              {myTasks.slice(0, 5).map(({ task, status }) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{
                    background: status.status === 'submitted' ? '#F0FDF4' : '#FFF9E6',
                    border: `1px solid ${status.status === 'submitted' ? '#BBF7D0' : '#FDE68A'}`,
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ background: PRIORITY_COLORS[task.priority] || '#F5A623' }}
                  >
                    {PRIORITY_LABELS[task.priority]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{task.name}</p>
                    <p className="text-xs text-gray-500">{task.brand}</p>
                  </div>
                  {status.status === 'submitted' ? (
                    <CheckCircle2 size={16} color="#22C55E" />
                  ) : (
                    <Clock size={16} color="#F5A623" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color, bg }: {
  label: string; value: number | string; icon: React.ReactNode; color: string; bg: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg, color }}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold" style={{ color }}>{value}</p>
        <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}