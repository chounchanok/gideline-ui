import React, { useState } from 'react';
import { CheckCircle2, Clock, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppStore';
import { PRIORITY_LABELS, PRIORITY_COLORS } from '../../data/mockData';

export default function MyTasksPage() {
  const { currentEmployee, getEmployeeTasks, updateEmployeeTaskStatus } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const myTasks = getEmployeeTasks(currentEmployee.id);
  const submitted = myTasks.filter(t => t.status.status === 'submitted');
  const pending = myTasks.filter(t => t.status.status === 'pending');

  const today = new Date();
  const dateStr = today.toLocaleDateString('th-TH', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const handleToggle = (taskId: string, currentStatus: 'pending' | 'submitted') => {
    const next = currentStatus === 'pending' ? 'submitted' : 'pending';
    updateEmployeeTaskStatus(currentEmployee.id, taskId, next);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">รายการงานของฉัน</h1>
          <p className="text-sm text-gray-500 mt-0.5">{dateStr}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="px-3 py-1 rounded-full font-medium" style={{ background: '#F0FDF4', color: '#22C55E' }}>
            ส่งแล้ว {submitted.length}
          </span>
          <span className="px-3 py-1 rounded-full font-medium" style={{ background: '#FFF9E6', color: '#D97706' }}>
            รอดำเนินการ {pending.length}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">ความคืบหน้าวันนี้</span>
          <span className="text-sm font-bold" style={{ color: '#F5A623' }}>
            {myTasks.length > 0 ? Math.round((submitted.length / myTasks.length) * 100) : 0}%
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: myTasks.length > 0 ? `${(submitted.length / myTasks.length) * 100}%` : '0%',
              background: 'linear-gradient(to right, #F5A623, #22C55E)',
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-gray-400">0 รายการ</span>
          <span className="text-xs text-gray-400">{myTasks.length} รายการ</span>
        </div>
      </div>

      {myTasks.length === 0 && (
        <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
          <CheckCircle2 size={48} color="#22C55E" className="mx-auto mb-3" />
          <p className="text-gray-500">ไม่มีงานสำหรับวันนี้</p>
        </div>
      )}

      {/* Pending tasks */}
      {pending.length > 0 && (
        <Section title="รอดำเนินการ" count={pending.length} accentColor="#F5A623">
          {pending.map(({ task, status }) => (
            <TaskCard
              key={task.id}
              task={task}
              status={status.status}
              submittedAt={status.submittedAt}
              expanded={expandedId === task.id}
              onToggleExpand={() => setExpandedId(expandedId === task.id ? null : task.id)}
              onToggleStatus={() => handleToggle(task.id, status.status)}
            />
          ))}
        </Section>
      )}

      {/* Submitted tasks */}
      {submitted.length > 0 && (
        <Section title="ส่งแล้ว" count={submitted.length} accentColor="#22C55E">
          {submitted.map(({ task, status }) => (
            <TaskCard
              key={task.id}
              task={task}
              status={status.status}
              submittedAt={status.submittedAt}
              expanded={expandedId === task.id}
              onToggleExpand={() => setExpandedId(expandedId === task.id ? null : task.id)}
              onToggleStatus={() => handleToggle(task.id, status.status)}
            />
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({ title, count, accentColor, children }: {
  title: string; count: number; accentColor: string; children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-1 h-5 rounded-full" style={{ background: accentColor }} />
        <h2 className="font-semibold text-gray-700 text-sm">{title}</h2>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: accentColor + '25', color: accentColor }}
        >
          {count}
        </span>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function TaskCard({ task, status, submittedAt, expanded, onToggleExpand, onToggleStatus }: {
  task: { id: string; name: string; reportType: string; brand: string; store: string; priority: number; description?: string; targetBrands: string[] };
  status: 'pending' | 'submitted';
  submittedAt?: string;
  expanded: boolean;
  onToggleExpand: () => void;
  onToggleStatus: () => void;
}) {
  const isPending = status === 'pending';

  return (
    <div
      className="bg-white rounded-2xl shadow-sm overflow-hidden border"
      style={{ borderColor: isPending ? '#FDE68A' : '#BBF7D0' }}
    >
      <div className="p-4 flex items-start gap-4">
        {/* Priority Badge */}
        <div
          className="px-2 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
          style={{ background: PRIORITY_COLORS[task.priority] || '#F5A623' }}
        >
          {PRIORITY_LABELS[task.priority]}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-gray-800 text-sm">{task.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">{task.reportType} • {task.brand}</p>
            </div>
            <span
              className="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0"
              style={
                isPending
                  ? { background: '#FEF3C7', color: '#92400E' }
                  : { background: '#DCFCE7', color: '#166534' }
              }
            >
              {isPending ? 'รอดำเนินการ' : `ส่งแล้ว ${submittedAt ?? ''}`}
            </span>
          </div>

          {expanded && (
            <div className="mt-3 space-y-2 pt-3 border-t border-gray-100">
              {task.description && (
                <p className="text-xs text-gray-600">{task.description}</p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {task.targetBrands.map(b => (
                  <span
                    key={b}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: '#F0F4FF', color: '#3B5BDB' }}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <button onClick={onToggleExpand} className="text-gray-400 hover:text-gray-600 flex-shrink-0 mt-0.5">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Action row */}
      <div
        className="px-4 pb-4 flex justify-end"
      >
        <button
          onClick={onToggleStatus}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-90"
          style={
            isPending
              ? { background: '#F5A623', color: 'white' }
              : { background: '#F3F4F6', color: '#6B7280' }
          }
        >
          {isPending ? (
            <>
              <CheckCircle2 size={15} />
              ส่งรายงาน
            </>
          ) : (
            <>
              <RotateCcw size={15} />
              ยกเลิกการส่ง
            </>
          )}
        </button>
      </div>
    </div>
  );
}