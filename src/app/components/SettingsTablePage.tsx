import React, { useState, ReactNode } from 'react';
import { Search, Upload, Plus, Pencil, Trash2, X, Check } from 'lucide-react';

export interface ColDef {
  key: string;
  label: string;
  type?: 'text' | 'status' | 'number';
  render?: (value: unknown, row: Record<string, unknown>) => ReactNode;
}

interface Props {
  title: string;
  columns: ColDef[];
  initialData: Record<string, unknown>[];
  searchKeys?: string[];
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none"
      style={{ width: 44, height: 24, background: checked ? '#F5A623' : '#D1D5DB' }}
    >
      <span
        className="inline-block w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
        style={{ transform: checked ? 'translateX(22px)' : 'translateX(2px)' }}
      />
    </button>
  );
}

export function SettingsTablePage({ title, columns, initialData, searchKeys }: Props) {
  const [data, setData] = useState<Record<string, unknown>[]>(
    initialData.map((r, i) => ({ ...r, _id: r.id ?? i }))
  );
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRow, setEditingRow] = useState<Record<string, unknown> | null>(null);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});

  const keys = searchKeys ?? columns.filter(c => c.type !== 'status').map(c => c.key);

  const filtered = data.filter(row =>
    !search || keys.some(k => String(row[k] ?? '').toLowerCase().includes(search.toLowerCase()))
  );

  const openAdd = () => {
    const init: Record<string, unknown> = {};
    columns.forEach(c => { if (c.type !== 'status') init[c.key] = ''; else init[c.key] = true; });
    setFormValues(init);
    setEditingRow(null);
    setShowModal(true);
  };

  const openEdit = (row: Record<string, unknown>) => {
    setFormValues({ ...row });
    setEditingRow(row);
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingRow) {
      setData(prev => prev.map(r => r._id === editingRow._id ? { ...formValues, _id: editingRow._id } : r));
    } else {
      const newId = Math.max(0, ...data.map(r => Number(r.id) || 0)) + 1;
      setData(prev => [...prev, { ...formValues, id: newId, _id: newId }]);
    }
    setShowModal(false);
  };

  const handleDelete = (row: Record<string, unknown>) => {
    setData(prev => prev.filter(r => r._id !== row._id));
  };

  const toggleStatus = (rowId: unknown, val: boolean) => {
    setData(prev => prev.map(r => r._id === rowId ? { ...r, status: val } : r));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 min-h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-48 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search ..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-blue-400"
          />
        </div>
        <div className="ml-auto flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
            <Upload size={14} />
            Export
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
            style={{ background: '#F5A623' }}
          >
            <Plus size={14} />
            เพิ่ม
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '2px solid #F0F0F0' }}>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-600 w-12">ID</th>
              {columns.map(col => (
                <th key={col.key} className="text-left py-3 px-2 text-sm font-semibold text-gray-600">
                  {col.label}
                </th>
              ))}
              <th className="text-center py-3 px-2 text-sm font-semibold text-gray-600">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, idx) => (
              <tr
                key={String(row._id)}
                className="hover:bg-gray-50 transition-colors"
                style={{ borderBottom: '1px solid #F5F5F5' }}
              >
                <td className="py-3 px-2 text-sm text-gray-500">{idx + 1}</td>
                {columns.map(col => (
                  <td key={col.key} className="py-3 px-2 text-sm text-gray-700">
                    {col.type === 'status' ? (
                      <Toggle
                        checked={Boolean(row[col.key])}
                        onChange={val => toggleStatus(row._id, val)}
                      />
                    ) : col.render ? (
                      col.render(row[col.key], row)
                    ) : (
                      String(row[col.key] ?? '')
                    )}
                  </td>
                ))}
                <td className="py-3 px-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => openEdit(row)}
                      className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(row)}
                      className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length + 2} className="py-12 text-center text-gray-400 text-sm">
                  ไม่พบข้อมูล
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">{editingRow ? 'แก้ไขข้อมูล' : `เพิ่ม${title}`}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-700">
                <X size={18} />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              {columns.map(col => (
                col.type === 'status' ? (
                  <div key={col.key} className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">{col.label}</label>
                    <Toggle
                      checked={Boolean(formValues[col.key])}
                      onChange={v => setFormValues(prev => ({ ...prev, [col.key]: v }))}
                    />
                  </div>
                ) : (
                  <div key={col.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{col.label}</label>
                    <input
                      value={String(formValues[col.key] ?? '')}
                      onChange={e => setFormValues(prev => ({ ...prev, [col.key]: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
                    />
                  </div>
                )
              ))}
            </div>
            <div className="px-6 pb-5 flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 text-sm rounded-lg text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                style={{ background: '#F5A623' }}
              >
                <Check size={16} />
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
