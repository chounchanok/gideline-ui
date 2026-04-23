import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { customerGroups } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส' },
  { key: 'name', label: 'กลุ่มลูกค้า' },
  { key: 'description', label: 'คำอธิบาย' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function CustomerGroupPage() {
  return (
    <SettingsTablePage
      title="กลุ่มลูกค้า"
      columns={columns}
      initialData={customerGroups as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name', 'description']}
    />
  );
}
