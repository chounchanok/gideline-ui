import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { reasons } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส' },
  { key: 'name', label: 'สาเหตุการไม่ได้พื้นที่' },
  { key: 'category', label: 'หมวดหมู่' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function ReasonPage() {
  return (
    <SettingsTablePage
      title="สาเหตุการไม่ได้พื้นที่"
      columns={columns}
      initialData={reasons as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name', 'category']}
    />
  );
}
