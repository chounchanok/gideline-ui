import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { jobTitles } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส' },
  { key: 'name', label: 'ตำแหน่งงาน' },
  { key: 'level', label: 'ระดับ', type: 'number' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function JobTitlePage() {
  return (
    <SettingsTablePage
      title="ตำแหน่งงาน"
      columns={columns}
      initialData={jobTitles as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name']}
    />
  );
}
