import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { positions } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส Position' },
  { key: 'name', label: 'ชื่อ Position' },
  { key: 'area', label: 'พื้นที่' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function PositionPage() {
  return (
    <SettingsTablePage
      title="Position"
      columns={columns}
      initialData={positions as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name', 'area']}
    />
  );
}
