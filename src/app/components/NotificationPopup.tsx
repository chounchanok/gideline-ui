import React from 'react';
import { X, Bell, AlertCircle } from 'lucide-react';
import { Task } from '../data/mockData';

interface Props {
  tasks: Task[];
  onDismiss: () => void;
}

export function NotificationPopup({ tasks, onDismiss }: Props) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('th-TH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ background: '#0B1464' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#F5A623' }}>
              <Bell size={18} color="white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">แจ้งเตือนรายงาน</p>
              <p className="text-gray-300 text-xs">{timeStr} • {dateStr}</p>
            </div>
          </div>
          <button onClick={onDismiss} className="text-gray-300 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4">
          {tasks.length > 0 ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle size={16} color="#EF4444" />
                <p className="text-sm font-semibold text-gray-800">รายงานที่รอส่งวันนี้ ({tasks.length} รายการ)</p>
              </div>
              <div className="space-y-2">
                {tasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#FFF9E6', border: '1px solid #F5A623' }}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: '#F5A623' }}>
                      {task.priority}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{task.name}</p>
                      <p className="text-xs text-gray-500">{task.brand} • {task.reportType}</p>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0" style={{ background: '#FEF3C7', color: '#92400E' }}>
                      รอดำเนินการ
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 text-gray-400">
              <Bell size={32} className="mb-2 opacity-30" />
              <p className="text-sm">ไม่มีรายงานที่รอส่งวันนี้</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-5 flex gap-3">
          <button
            onClick={onDismiss}
            className="flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors"
            style={{ background: '#F5A623', color: 'white' }}
          >
            รับทราบ
          </button>
        </div>
      </div>
    </div>
  );
}