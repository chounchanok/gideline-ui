import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { competitors } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'name', label: 'ชื่อคู่แข่ง' },
  { key: 'category', label: 'ประเภทธุรกิจ' },
  { key: 'products', label: 'สินค้าหลัก' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function CompetitorPage() {
  return (
    <SettingsTablePage
      title="คู่แข่ง"
      columns={columns}
      initialData={competitors as unknown as Record<string, unknown>[]}
      searchKeys={['name', 'category', 'products']}
    />
  );
}
