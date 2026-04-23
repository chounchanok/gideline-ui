import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { brands } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'code', label: 'รหัส Brand' },
  { key: 'name', label: 'ชื่อ Brand' },
  { key: 'category', label: 'ประเภท' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function BrandPage() {
  return (
    <SettingsTablePage
      title="Brand"
      columns={columns}
      initialData={brands as unknown as Record<string, unknown>[]}
      searchKeys={['code', 'name', 'category']}
    />
  );
}
