import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { channels } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส Channel' },
  { key: 'name', label: 'ชื่อ Channel' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function ChannelPage() {
  return (
    <SettingsTablePage
      title="Channel"
      columns={columns}
      initialData={channels as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name']}
    />
  );
}
