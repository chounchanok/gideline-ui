import React from 'react';
import { SettingsTablePage, ColDef } from '../../components/SettingsTablePage';
import { promotions } from '../../data/mockData';

const columns: ColDef[] = [
  { key: 'name', label: 'ชื่อโปรโมชัน' },
  { key: 'type', label: 'ประเภท' },
  { key: 'discount', label: 'ส่วนลด' },
  { key: 'status', label: 'สถานะ', type: 'status' },
];

export default function PromotionPage() {
  return (
    <SettingsTablePage
      title="Promotion"
      columns={columns}
      initialData={promotions as unknown as Record<string, unknown>[]}
      searchKeys={['name', 'type']}
    />
  );
}
