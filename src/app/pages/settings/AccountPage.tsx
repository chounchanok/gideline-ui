import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { accounts } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'customerGroup', label: 'กลุ่มลูกค้า' },
  { key: 'account', label: 'ACCOUNT' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function AccountPage() {
  return (
    <SettingsTablePage
      title="Account"
      columns={columns}
      initialData={accounts as unknown as Record<string, unknown>[]}
      searchKeys={['customerGroup', 'account']}
    />
  );
}
