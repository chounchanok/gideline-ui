import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { subBrands } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'brand', label: 'Brand หลัก' },
  { key: 'subBrand', label: 'Sub Brand' },
  { key: 'code', label: 'รหัส' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function SubBrandPage() {
  return (
    <SettingsTablePage
      title="Sub Brand"
      columns={columns}
      initialData={subBrands as unknown as Record<string, unknown>[]}
      searchKeys={['brand', 'subBrand', 'code']}
    />
  );
}
