import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { accountTypes } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส' },
  { key: 'name', label: 'ประเภท Account' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function AccountTypePage() {
  return (
    <SettingsTablePage
      title="Account Type"
      columns={columns}
      initialData={accountTypes as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name']}
    />
  );
}
