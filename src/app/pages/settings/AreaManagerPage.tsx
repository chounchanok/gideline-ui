import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { areaManagers } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'name', label: 'ชื่อ Area Manager' },
  { key: 'region', label: 'ภาค/พื้นที่' },
  { key: 'branch', label: 'สาขา' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function AreaManagerPage() {
  return (
    <SettingsTablePage
      title="Area Manager (VIP2)"
      columns={columns}
      initialData={areaManagers as unknown as Record<string, unknown>[]}
      searchKeys={['name', 'region', 'branch']}
    />
  );
}
