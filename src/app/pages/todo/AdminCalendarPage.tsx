import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X, Check, Calendar, Flag, Tag, Store } from 'lucide-react';
import { useApp } from '../../context/AppStore';
import { Task, BRANDS, REPORT_TYPES, TODAY, PRIORITY_LABELS, PRIORITY_COLORS, BRAND_STORES } from '../../data/mockData';

const DAYS_TH = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const MONTHS_TH = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

export default function AdminCalendarPage() {
  const { tasks, addTask, employees } = useApp();
  const [viewDate, setViewDate] = useState(new Date(2026, 3, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filterBrand, setFilterBrand] = useState<string>('all');

  const [form, setForm] = useState({
    name: '',
    reportType: REPORT_TYPES[0],
    priority: 1,
    targetBrands: [] as string[],
    targetStores: [] as string[],
    description: '',
    startDate: '',
    endDate: '',
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const getTasksForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter(t => {
      const inRange = dateStr >= t.scheduledDate && dateStr <= t.dueDate;
      return inRange && (filterBrand === 'all' || t.targetBrands.includes(filterBrand));
    });
  };

  const selectedDateTasks = selectedDate
    ? tasks.filter(t => {
        const inRange = selectedDate >= t.scheduledDate && selectedDate <= t.dueDate;
        return inRange && (filterBrand === 'all' || t.targetBrands.includes(filterBrand));
      })
    : [];

  const openCreateForm = (date: string) => {
    setForm({
      name: '', reportType: REPORT_TYPES[0], priority: 1,
      targetBrands: [], targetStores: [], description: '',
      startDate: date, endDate: date,
    });
    setShowForm(true);
  };

  const handleSaveTask = () => {
    if (!form.name || !form.startDate || !form.endDate) return;
    const assignedEmployees =
      form.targetStores.length > 0
        ? employees.filter(e => form.targetStores.some(s => s.startsWith(e.store))).map(e => e.id)
        : employees.map(e => e.id);

    const newTask: Task = {
      id: `t${Date.now()}`,
      name: form.name,
      reportType: form.reportType,
      store: form.targetStores[0] || form.targetBrands[0] || 'All',
      brand: form.targetBrands[0] || 'All',
      priority: form.priority,
      status: 'pending',
      dueDate: form.endDate,
      scheduledDate: form.startDate,
      targetBrands: form.targetBrands.length > 0 ? form.targetBrands : BRANDS,
      description: form.description,
      assignedTo: assignedEmployees.length > 0 ? assignedEmployees : employees.map(e => e.id),
    };
    addTask(newTask);
    setShowForm(false);
    setSelectedDate(form.startDate);
  };

  const toggleBrand = (brand: string) => {
    setForm(prev => {
      const newBrands = prev.targetBrands.includes(brand)
        ? prev.targetBrands.filter(b => b !== brand)
        : [...prev.targetBrands, brand];
      const availableStores = newBrands.flatMap(b => BRAND_STORES[b] || []);
      const newStores = prev.targetStores.filter(s => availableStores.includes(s));
      return { ...prev, targetBrands: newBrands, targetStores: newStores };
    });
  };

  const toggleStore = (store: string) => {
    setForm(prev => ({
      ...prev,
      targetStores: prev.targetStores.includes(store)
        ? prev.targetStores.filter(s => s !== store)
        : [...prev.targetStores, store],
    }));
  };

  // Available stores for selected brands
  const availableStores = form.targetBrands.flatMap(b => BRAND_STORES[b] || []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">จัดการงาน (Admin)</h1>
          <p className="text-sm text-gray-500 mt-0.5">กำหนดตารางงานและความสำคัญ</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterBrand}
            onChange={e => setFilterBrand(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-gray-200 bg-white focus:outline-none"
          >
            <option value="all">ทุก Brand/ร้านค้า</option>
            {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <button
            onClick={() => openCreateForm(TODAY)}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl text-white font-medium hover:opacity-90"
            style={{ background: '#F5A623' }}
          >
            <Plus size={15} />
            เพิ่มงาน
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="font-semibold text-gray-800">
              {MONTHS_TH[month]} {year + 543}
            </h2>
            <button
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {DAYS_TH.map((d, i) => (
              <div
                key={d}
                className="text-center text-xs font-semibold py-2"
                style={{ color: i === 0 ? '#EF4444' : i === 6 ? '#3B82F6' : '#6B7280' }}
              >
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-gray-100 rounded-xl overflow-hidden">
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} className="bg-white h-20" />;
              const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayTasks = getTasksForDate(day);
              const isSelected = selectedDate === dateStr;
              const isToday = dateStr === TODAY;
              const dow = (firstDay + day - 1) % 7;

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                  className="bg-white h-20 p-1.5 text-left hover:bg-blue-50 transition-colors relative"
                  style={{
                    outline: isSelected ? `2px solid #F5A623` : 'none',
                    outlineOffset: -2,
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mb-1"
                    style={{
                      background: isToday ? '#0B1464' : 'transparent',
                      color: isToday ? 'white' : dow === 0 ? '#EF4444' : dow === 6 ? '#3B82F6' : '#374151',
                    }}
                  >
                    {day}
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    {dayTasks.slice(0, 2).map(t => (
                      <div
                        key={t.id}
                        className="text-white text-xs px-1 py-0.5 rounded truncate"
                        style={{ background: PRIORITY_COLORS[t.priority] || '#6B7280', fontSize: 9 }}
                      >
                        {PRIORITY_LABELS[t.priority]} {t.name}
                      </div>
                    ))}
                    {dayTasks.length > 2 && (
                      <div className="text-gray-400 text-xs" style={{ fontSize: 9 }}>+{dayTasks.length - 2} อื่นๆ</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4">
            {[
              { color: '#EF4444', label: 'สูง (สำคัญสูงสุด)' },
              { color: '#F5A623', label: 'ปานกลาง' },
              { color: '#3B82F6', label: 'น้อย' },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
                <span className="text-xs text-gray-500">{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected date panel */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          {selectedDate ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={16} color="#0B1464" />
                  <h3 className="font-semibold text-gray-800 text-sm">
                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </h3>
                </div>
                <button
                  onClick={() => openCreateForm(selectedDate)}
                  className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg text-white font-medium"
                  style={{ background: '#F5A623' }}
                >
                  <Plus size={12} /> เพิ่ม
                </button>
              </div>

              {selectedDateTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">
                  <Calendar size={32} className="mx-auto mb-2 opacity-30" />
                  ไม่มีงานในวันนี้
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateTasks
                    .sort((a, b) => a.priority - b.priority)
                    .map(task => (
                      <TaskItem key={task.id} task={task} />
                    ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 text-gray-400 text-sm">
              <Calendar size={40} className="mx-auto mb-3 opacity-20" />
              <p>เลือกวันที่เพื่อดูรายการงาน</p>
            </div>
          )}
        </div>
      </div>

      {/* Tasks table */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-semibold text-gray-800 mb-4">รายการงานทั้งหมด (เรียงตาม Priority)</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '2px solid #F0F0F0' }}>
                {['Priority', 'ชื่องาน', 'ประเภทรายงาน', 'ช่วงวันที่', 'กลุ่มเป้าหมาย', 'สถานะ'].map(h => (
                  <th key={h} className="text-left py-3 px-3 text-xs font-semibold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks
                .filter(t => filterBrand === 'all' || t.targetBrands.includes(filterBrand))
                .sort((a, b) => {
                  if (a.scheduledDate !== b.scheduledDate) return a.scheduledDate < b.scheduledDate ? -1 : 1;
                  return a.priority - b.priority;
                })
                .map(task => (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: '1px solid #F5F5F5' }}>
                    <td className="py-3 px-3">
                      <span
                        className="inline-flex items-center justify-center px-2 h-6 rounded-lg text-xs font-bold text-white"
                        style={{ background: PRIORITY_COLORS[task.priority] }}
                      >
                        {PRIORITY_LABELS[task.priority]}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-sm text-gray-800 font-medium">{task.name}</td>
                    <td className="py-3 px-3 text-xs text-gray-500">{task.reportType}</td>
                    <td className="py-3 px-3 text-xs text-gray-600">
                      {task.scheduledDate === task.dueDate
                        ? new Date(task.scheduledDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })
                        : `${new Date(task.scheduledDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })} – ${new Date(task.dueDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}`
                      }
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-wrap gap-1">
                        {task.targetBrands.slice(0, 2).map(b => (
                          <span key={b} className="text-xs px-1.5 py-0.5 rounded" style={{ background: '#F0F4FF', color: '#3B5BDB' }}>{b}</span>
                        ))}
                        {task.targetBrands.length > 2 && (
                          <span className="text-xs text-gray-400">+{task.targetBrands.length - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={
                          task.status === 'submitted'
                            ? { background: '#DCFCE7', color: '#166534' }
                            : { background: '#FEF3C7', color: '#92400E' }
                        }
                      >
                        {task.status === 'submitted' ? 'ส่งแล้ว' : 'รอดำเนินการ'}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Task Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.45)' }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4" style={{ background: '#0B1464' }}>
              <h3 className="text-white font-semibold">เพิ่มงานใหม่</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-300 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4 max-h-[72vh] overflow-y-auto">

              {/* Date range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar size={14} /> ช่วงวันที่กำหนดส่ง
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">วันเริ่มต้น</p>
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={e => setForm(p => ({
                        ...p,
                        startDate: e.target.value,
                        endDate: p.endDate < e.target.value ? e.target.value : p.endDate,
                      }))}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">วันสิ้นสุด</p>
                    <input
                      type="date"
                      value={form.endDate}
                      min={form.startDate}
                      onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400"
                    />
                  </div>
                </div>
                {form.startDate && form.endDate && form.startDate !== form.endDate && (
                  <p className="text-xs text-blue-500 mt-1.5">
                    ช่วงเวลา {Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000) + 1} วัน
                  </p>
                )}
              </div>

              {/* Task name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่องาน / รายงาน</label>
                <input
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="เช่น รายงานยอดขายประจำวัน"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400"
                />
              </div>

              {/* Report type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                  <Tag size={14} /> ประเภทรายงาน
                </label>
                <select
                  value={form.reportType}
                  onChange={e => setForm(p => ({ ...p, reportType: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none bg-white"
                >
                  {REPORT_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Flag size={14} /> ลำดับความสำคัญ
                </label>
                <div className="flex gap-3">
                  {([1, 2, 3] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setForm(prev => ({ ...prev, priority: p }))}
                      className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                      style={{
                        background: form.priority === p ? PRIORITY_COLORS[p] : '#E5E7EB',
                        color: form.priority === p ? 'white' : '#6B7280',
                        transform: form.priority === p ? 'scale(1.05)' : 'scale(1)',
                      }}
                    >
                      {PRIORITY_LABELS[p]}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {form.priority === 1 ? 'สำคัญสูงสุด - แสดงเป็นอันดับแรก' : form.priority === 2 ? 'ปานกลาง - แสดงลำดับกลาง' : 'น้อย - แสดงเป็นอันดับสุดท้าย'}
                </p>
              </div>

              {/* Target brands */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  กลุ่มเป้าหมาย (Brand/ร้านค้า)
                </label>
                <div className="flex flex-wrap gap-2">
                  {BRANDS.map(b => (
                    <button
                      key={b}
                      onClick={() => toggleBrand(b)}
                      className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                      style={{
                        background: form.targetBrands.includes(b) ? '#F5A623' : '#F3F4F6',
                        color: form.targetBrands.includes(b) ? 'white' : '#6B7280',
                      }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {form.targetBrands.length === 0 ? 'ไม่ได้เลือก = แจ้งเตือนทุกกลุ่ม' : `เลือก ${form.targetBrands.length} กลุ่ม`}
                </p>
              </div>

              {/* Branch selection (shows when brands are selected) */}
              {form.targetBrands.length > 0 && availableStores.length > 0 && (
                <div className="rounded-xl p-3" style={{ background: '#F8FAFF', border: '1px solid #E0E8FF' }}>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Store size={14} color="#3B5BDB" /> สาขา
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableStores.map(store => (
                      <button
                        key={store}
                        onClick={() => toggleStore(store)}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                        style={{
                          background: form.targetStores.includes(store) ? '#3B5BDB' : '#EEF2FF',
                          color: form.targetStores.includes(store) ? 'white' : '#3B5BDB',
                        }}
                      >
                        {store}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">
                    {form.targetStores.length === 0
                      ? 'ไม่ได้เลือก = ทุกสาขาในกลุ่มเป้าหมาย'
                      : `เลือก ${form.targetStores.length} สาขา`}
                  </p>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย (ไม่บังคับ)</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 resize-none"
                />
              </div>
            </div>
            <div className="px-6 pb-5 flex gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 py-2.5 text-sm rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleSaveTask}
                disabled={!form.name || !form.startDate || !form.endDate}
                className="flex-1 py-2.5 text-sm rounded-xl text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: '#F5A623' }}
              >
                <Check size={15} /> บันทึกงาน
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TaskItem({ task }: { task: Task }) {
  return (
    <div
      className="p-3 rounded-xl"
      style={{
        background: task.status === 'submitted' ? '#F0FDF4' : '#FFF9E6',
        border: `1px solid ${task.status === 'submitted' ? '#BBF7D0' : '#FDE68A'}`,
      }}
    >
      <div className="flex items-start gap-2">
        <span
          className="px-2 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
          style={{ background: PRIORITY_COLORS[task.priority] }}
        >
          {PRIORITY_LABELS[task.priority]}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{task.name}</p>
          <p className="text-xs text-gray-500">{task.reportType}</p>
          {task.scheduledDate !== task.dueDate && (
            <p className="text-xs text-blue-500 mt-0.5">
              {new Date(task.scheduledDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
              {' – '}
              {new Date(task.dueDate + 'T00:00:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
            </p>
          )}
          <div className="flex flex-wrap gap-1 mt-1">
            {task.targetBrands.slice(0, 3).map(b => (
              <span key={b} className="text-xs px-1.5 py-0.5 rounded" style={{ background: '#F0F4FF', color: '#3B5BDB', fontSize: 10 }}>{b}</span>
            ))}
          </div>
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
          style={
            task.status === 'submitted'
              ? { background: '#DCFCE7', color: '#166534' }
              : { background: '#FEF3C7', color: '#92400E' }
          }
        >
          {task.status === 'submitted' ? 'ส่งแล้ว' : 'รอ'}
        </span>
      </div>
    </div>
  );
}
