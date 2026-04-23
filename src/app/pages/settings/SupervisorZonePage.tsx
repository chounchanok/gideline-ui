import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { supervisorZones } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'zone', label: 'เขต' },
  { key: 'area', label: 'พื้นที่' },
  { key: 'supervisorCount', label: 'จำนวน Supervisor', type: 'number' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function SupervisorZonePage() {
  return (
    <SettingsTablePage
      title="เขต Supervisor"
      columns={columns}
      initialData={supervisorZones as unknown as Record<string, unknown>[]}
      searchKeys={['zone', 'area']}
    />
  );
}
