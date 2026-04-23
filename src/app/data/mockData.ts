export type TaskStatus = 'pending' | 'submitted';
export type UserRole = 'employee' | 'supervisor' | 'admin';

export interface Task {
  id: string;
  name: string;
  reportType: string;
  store: string;
  brand: string;
  priority: number;
  status: TaskStatus;
  dueDate: string;
  scheduledDate: string;
  targetBrands: string[];
  submittedAt?: string;
  assignedTo: string[];
  description?: string;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  brand: string;
  store: string;
  teamId: string;
}

export interface EmployeeTaskStatus {
  employeeId: string;
  taskId: string;
  status: TaskStatus;
  submittedAt?: string;
}

export const BRANDS = ["Lotus's", 'Big C', 'Makro', 'The Mall', 'Central', 'Tops', 'Villa Market', 'Foodland', 'Fuji', 'Donki'];
export const REPORT_TYPES = ['OOS', 'Stock', 'Offtake', 'Price', 'Promotion', 'Compliance', 'Extra Compliance', '12 Weeks'];

export const PRIORITY_LABELS: Record<number, string> = { 1: 'สูง', 2: 'ปานกลาง', 3: 'น้อย' };
export const PRIORITY_COLORS: Record<number, string> = { 1: '#EF4444', 2: '#F5A623', 3: '#3B82F6' };

export const BRAND_STORES: Record<string, string[]> = {
  "Lotus's": ["Lotus's รัชดาภิเษก", "Lotus's อ่อนนุช", "Lotus's บางนา", "Lotus's รามคำแหง", "Lotus's ปิ่นเกล้า"],
  "Big C": ["Big C ลาดพร้าว", "Big C บางนา", "Big C สุขาภิบาล", "Big C สายไหม", "Big C อ่อนนุช"],
  "Makro": ["Makro พระราม 4", "Makro บางนา", "Makro รัชดา", "Makro แจ้งวัฒนะ", "Makro ลาดพร้าว"],
  "The Mall": ["The Mall งามวงศ์วาน", "The Mall บางกะปิ", "The Mall ท่าพระ", "The Mall โคราช", "The Mall บางแค"],
  "Central": ["Central พระราม 9", "Central World", "Central ลาดพร้าว", "Central บางนา", "Central เอมโพเรียม"],
  "Tops": ["Tops Central World", "Tops พระราม 4", "Tops เดอะมอลล์", "Tops สยามพารากอน"],
  "Villa Market": ["Villa Market อารีย์", "Villa Market สุขุมวิท", "Villa Market ทองหล่อ", "Villa Market สาทร"],
  "Foodland": ["Foodland สุขุมวิท", "Foodland งามวงศ์วาน", "Foodland อ่อนนุช", "Foodland พัฒนาการ"],
  "Fuji": ["Fuji เซ็นทรัล", "Fuji สยามพารากอน", "Fuji เดอะมอลล์", "Fuji เซ็นทรัลเวิลด์"],
  "Donki": ["Donki ดอนกี้ ไทยแลนด์ (เอกมัย)", "Donki สยามพารากอน", "Donki เซ็นทรัล ลาดพร้าว"],
};

export const TODAY = '2026-04-10';

export const employees: Employee[] = [
  { id: 'e01', name: 'สมชาย ใจดี', position: 'Sale Representative', brand: 'UCT', store: "Lotus's", teamId: 't1' },
  { id: 'e02', name: 'สมหญิง รักงาน', position: 'Sale Representative', brand: 'UCT', store: 'Big C', teamId: 't1' },
  { id: 'e03', name: 'วิชัย แสงทอง', position: 'Sale Representative', brand: 'UCT', store: 'Makro', teamId: 't1' },
  { id: 'e04', name: 'นภา สุขใจ', position: 'Sale Representative', brand: 'UCT', store: 'The Mall', teamId: 't1' },
  { id: 'e05', name: 'ประสิทธิ์ ดีงาม', position: 'Sale Representative', brand: 'UCT', store: 'Central', teamId: 't1' },
  { id: 'e06', name: 'มาลี วิไล', position: 'Sale Representative', brand: 'UCT', store: 'Tops', teamId: 't1' },
  { id: 'e07', name: 'บุญมี แก้วใส', position: 'Sale Representative', brand: 'UCT', store: "Lotus's", teamId: 't1' },
  { id: 'e08', name: 'รัตนา ใสสะอาด', position: 'Sale Representative', brand: 'UCT', store: 'Big C', teamId: 't1' },
  { id: 'e09', name: 'สุรชัย เจริญ', position: 'Sale Representative', brand: 'UCT', store: 'Makro', teamId: 't1' },
  { id: 'e10', name: 'กาญจนา ทองดี', position: 'Sale Representative', brand: 'UCT', store: 'Villa Market', teamId: 't1' },
  { id: 'e11', name: 'อนุชา พรมแก้ว', position: 'Sale Representative', brand: 'UCT', store: 'Foodland', teamId: 't1' },
  { id: 'e12', name: 'เพ็ญพิสุทธิ์ สมศรี', position: 'Sale Representative', brand: 'UCT', store: "Lotus's", teamId: 't1' },
  { id: 'e13', name: 'ธีรศักดิ์ แสงดาว', position: 'Sale Representative', brand: 'UCT', store: 'Big C', teamId: 't1' },
  { id: 'e14', name: 'สุวรรณา ชมชื่น', position: 'Sale Representative', brand: 'UCT', store: 'Central', teamId: 't1' },
  { id: 'e15', name: 'นิรันดร์ สมบัติ', position: 'Sale Representative', brand: 'UCT', store: 'The Mall', teamId: 't1' },
];

export const initialTasks: Task[] = [
  {
    id: 't001', name: 'OOS', reportType: 'OOS',
    store: "Lotus's", brand: "Lotus's", priority: 1, status: 'submitted',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ["Lotus's", 'Big C', 'Makro'],
    submittedAt: '08:45', assignedTo: ['e01', 'e02', 'e03', 'e07', 'e08', 'e09'],
    description: 'รายงาน Out of Stock ประจำวันของแต่ละสาขา',
  },
  {
    id: 't002', name: 'Stock', reportType: 'Stock',
    store: 'Big C', brand: 'Big C', priority: 2, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['Big C', "Lotus's"],
    assignedTo: ['e01', 'e02', 'e07', 'e08'],
    description: 'ตรวจนับสต๊อกสินค้าประจำวัน',
  },
  {
    id: 't003', name: 'Promotion', reportType: 'Promotion',
    store: 'Makro', brand: 'Makro', priority: 3, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['Makro'],
    assignedTo: ['e03', 'e09'],
    description: 'รายงานการออกโปรโมชันประจำเดือน',
  },
  {
    id: 't004', name: 'Compliance', reportType: 'Compliance',
    store: 'The Mall', brand: 'The Mall', priority: 1, status: 'submitted',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['The Mall', 'Central'],
    submittedAt: '09:15', assignedTo: ['e04', 'e05', 'e14', 'e15'],
    description: 'รายงาน Compliance การวางสินค้าในร้านค้า',
  },
  {
    id: 't005', name: 'Price', reportType: 'Price',
    store: 'Central', brand: 'Central', priority: 2, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['Central', 'The Mall', 'Big C'],
    assignedTo: ['e05', 'e14'],
    description: 'รายงานราคาสินค้าและคู่แข่งในตลาด',
  },
  {
    id: 't006', name: 'Offtake', reportType: 'Offtake',
    store: 'Tops', brand: 'Tops', priority: 1, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['Tops', 'Villa Market', 'Foodland'],
    assignedTo: ['e06', 'e10', 'e11', 'e12'],
    description: 'รายงานยอดขาย Offtake ประจำสัปดาห์',
  },
  {
    id: 't007', name: '12 Weeks', reportType: '12 Weeks',
    store: 'Foodland', brand: 'Foodland', priority: 2, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ['Foodland', 'Villa Market'],
    assignedTo: ['e10', 'e11'],
    description: 'รายงานแนวโน้มยอดขาย 12 สัปดาห์ย้อนหลัง',
  },
  {
    id: 't008', name: 'Extra Compliance', reportType: 'Extra Compliance',
    store: "Lotus's", brand: "Lotus's", priority: 3, status: 'pending',
    dueDate: TODAY, scheduledDate: TODAY,
    targetBrands: ["Lotus's", 'Big C'],
    assignedTo: ['e01', 'e07', 'e12'],
    description: 'รายงาน Extra Compliance พื้นที่พิเศษ',
  },
];

export const initialEmployeeTaskStatuses: EmployeeTaskStatus[] = [
  { employeeId: 'e01', taskId: 't001', status: 'submitted', submittedAt: '08:45' },
  { employeeId: 'e01', taskId: 't002', status: 'pending' },
  { employeeId: 'e01', taskId: 't008', status: 'pending' },
  { employeeId: 'e02', taskId: 't001', status: 'submitted', submittedAt: '09:00' },
  { employeeId: 'e02', taskId: 't002', status: 'submitted', submittedAt: '10:30' },
  { employeeId: 'e03', taskId: 't001', status: 'pending' },
  { employeeId: 'e03', taskId: 't003', status: 'pending' },
  { employeeId: 'e04', taskId: 't004', status: 'submitted', submittedAt: '09:15' },
  { employeeId: 'e05', taskId: 't004', status: 'submitted', submittedAt: '09:20' },
  { employeeId: 'e05', taskId: 't005', status: 'pending' },
  { employeeId: 'e06', taskId: 't006', status: 'pending' },
  { employeeId: 'e07', taskId: 't001', status: 'submitted', submittedAt: '08:50' },
  { employeeId: 'e07', taskId: 't002', status: 'pending' },
  { employeeId: 'e07', taskId: 't008', status: 'pending' },
  { employeeId: 'e08', taskId: 't001', status: 'pending' },
  { employeeId: 'e08', taskId: 't002', status: 'submitted', submittedAt: '11:00' },
  { employeeId: 'e09', taskId: 't001', status: 'submitted', submittedAt: '09:30' },
  { employeeId: 'e09', taskId: 't003', status: 'submitted', submittedAt: '10:00' },
  { employeeId: 'e10', taskId: 't006', status: 'pending' },
  { employeeId: 'e10', taskId: 't007', status: 'pending' },
  { employeeId: 'e11', taskId: 't006', status: 'pending' },
  { employeeId: 'e11', taskId: 't007', status: 'pending' },
  { employeeId: 'e12', taskId: 't006', status: 'pending' },
  { employeeId: 'e12', taskId: 't008', status: 'pending' },
  { employeeId: 'e13', taskId: 't001', status: 'pending' },
  { employeeId: 'e14', taskId: 't004', status: 'submitted', submittedAt: '09:25' },
  { employeeId: 'e14', taskId: 't005', status: 'pending' },
  { employeeId: 'e15', taskId: 't004', status: 'pending' },
];

// ─── Settings Data ───────────────────────────────────────────────────────────

export const accounts = [
  { id: 1, customerGroup: 'UCT', account: 'Big C', status: true },
  { id: 2, customerGroup: 'UCT', account: 'Central', status: true },
  { id: 3, customerGroup: 'UCT', account: 'Donki', status: true },
  { id: 4, customerGroup: 'UCT', account: 'Eveandboy', status: true },
  { id: 5, customerGroup: 'UCT', account: 'Foodland', status: true },
  { id: 6, customerGroup: 'UCT', account: 'Fuji', status: true },
  { id: 7, customerGroup: 'UCT', account: "Lotus's", status: true },
  { id: 8, customerGroup: 'UCT', account: "Lotus's go Fresh", status: true },
  { id: 9, customerGroup: 'UCT', account: 'Makro', status: true },
  { id: 10, customerGroup: 'UCT', account: 'Maxvalu', status: true },
  { id: 11, customerGroup: 'UCT', account: 'The Mall', status: true },
  { id: 12, customerGroup: 'UCT', account: 'Tops', status: true },
  { id: 13, customerGroup: 'UCT', account: 'Villa Market', status: true },
  { id: 14, customerGroup: 'MSO', account: 'Watsons', status: false },
  { id: 15, customerGroup: 'MSO', account: 'Boots', status: true },
];

export const accountTypes = [
  { id: 1, code: 'MT', name: 'Modern Trade', status: true },
  { id: 2, code: 'TT', name: 'Traditional Trade', status: true },
  { id: 3, code: 'SS', name: 'Specialty Store', status: true },
  { id: 4, code: 'EC', name: 'E-Commerce', status: true },
  { id: 5, code: 'DT', name: 'Drug Store', status: true },
  { id: 6, code: 'CV', name: 'Convenience Store', status: false },
];

export const areaManagers = [
  { id: 1, name: 'อรรถพล วิชัยดิษฐ', region: 'กรุงเทพ', branch: 'สาขา 1', status: true },
  { id: 2, name: 'ศิริพร ทองคำ', region: 'ภาคกลาง', branch: 'สาขา 2', status: true },
  { id: 3, name: 'วัชรพล สุขเกษม', region: 'ภาคเหนือ', branch: 'สาขา 3', status: true },
  { id: 4, name: 'พิชญา รุ่งโรจน์', region: 'ภาคใต้', branch: 'สาขา 4', status: true },
  { id: 5, name: 'ณัฐพล แสงสุริยา', region: 'ภาคตะวันออก', branch: 'สาขา 5', status: false },
];

export const supervisorZones = [
  { id: 1, zone: 'Zone 1', area: 'กรุงเทพเหนือ', supervisorCount: 3, status: true },
  { id: 2, zone: 'Zone 2', area: 'กรุงเทพใต้', supervisorCount: 4, status: true },
  { id: 3, zone: 'Zone 3', area: 'กรุงเทพตะวันออก', supervisorCount: 2, status: true },
  { id: 4, zone: 'Zone 4', area: 'กรุงเทพตะวันตก', supervisorCount: 3, status: true },
  { id: 5, zone: 'Zone 5', area: 'ปริมณฑล', supervisorCount: 5, status: false },
];

export const brands = [
  { id: 1, code: 'UCT', name: 'UCT', category: 'Main Brand', status: true },
  { id: 2, code: 'MSO', name: 'MSO', category: 'Main Brand', status: true },
  { id: 3, code: 'SKN', name: 'Skincare Plus', category: 'Sub Brand', status: true },
  { id: 4, code: 'HRK', name: 'Haircare', category: 'Sub Brand', status: false },
  { id: 5, code: 'BCK', name: 'Bodycare', category: 'Sub Brand', status: true },
];

export const subBrands = [
  { id: 1, brand: 'UCT', subBrand: 'UCT Premium', code: 'UCT-P', status: true },
  { id: 2, brand: 'UCT', subBrand: 'UCT Essential', code: 'UCT-E', status: true },
  { id: 3, brand: 'MSO', subBrand: 'MSO Gold', code: 'MSO-G', status: true },
  { id: 4, brand: 'MSO', subBrand: 'MSO Silver', code: 'MSO-S', status: false },
];

export const channels = [
  { id: 1, code: 'HYP', name: 'Hypermarket', status: true },
  { id: 2, code: 'SUP', name: 'Supermarket', status: true },
  { id: 3, code: 'CVS', name: 'Convenience Store', status: true },
  { id: 4, code: 'DRG', name: 'Drug Store', status: true },
  { id: 5, code: 'SPE', name: 'Specialty Store', status: false },
  { id: 6, code: 'ONL', name: 'Online', status: true },
];

export const competitors = [
  { id: 1, name: 'P&G', category: 'Consumer Goods', products: 'Shampoo, Detergent', status: true },
  { id: 2, name: 'Unilever', category: 'Consumer Goods', products: 'Soap, Food', status: true },
  { id: 3, name: 'Beiersdorf', category: 'Skincare', products: 'NIVEA', status: true },
  { id: 4, name: "L'Oréal", category: 'Beauty', products: 'Hair, Skin', status: true },
  { id: 5, name: 'Colgate-Palmolive', category: 'Oral Care', products: 'Toothpaste', status: false },
];

export const customerGroups = [
  { id: 1, code: 'MTA', name: 'Modern Trade A', description: 'ห้างขนาดใหญ่', status: true },
  { id: 2, code: 'MTB', name: 'Modern Trade B', description: 'ห้างขนาดกลาง', status: true },
  { id: 3, code: 'TTA', name: 'Traditional Trade A', description: 'ร้านค้าส่ง', status: true },
  { id: 4, code: 'TTB', name: 'Traditional Trade B', description: 'ร้านค้าปลีก', status: true },
  { id: 5, code: 'SPE', name: 'Specialty', description: 'ร้านเฉพาะทาง', status: false },
];

export const jobTitles = [
  { id: 1, code: 'SR', name: 'Sale Representative', level: 1, status: true },
  { id: 2, code: 'SE', name: 'Sale Executive', level: 2, status: true },
  { id: 3, code: 'SM', name: 'Sale Manager', level: 3, status: true },
  { id: 4, code: 'AM', name: 'Area Manager', level: 4, status: true },
  { id: 5, code: 'SUP', name: 'Supervisor', level: 3, status: true },
  { id: 6, code: 'ADM', name: 'Admin', level: 5, status: true },
];

export const positions = [
  { id: 1, code: 'POS1', name: 'หน้าชั้นวางสินค้า', area: 'ชั้น 1', status: true },
  { id: 2, code: 'POS2', name: 'โซนเครื่องดื่ม', area: 'ชั้น 2', status: true },
  { id: 3, code: 'POS3', name: 'โซนของสด', area: 'ชั้น 1', status: true },
  { id: 4, code: 'POS4', name: 'โซนของแห้ง', area: 'ชั้น 2', status: false },
  { id: 5, code: 'POS5', name: 'โซนสินค้าอุปโภค', area: 'ชั้น 3', status: true },
];

export const promotions = [
  { id: 1, name: 'Buy 1 Get 1', type: 'BOGO', discount: '50%', status: true },
  { id: 2, name: 'ลด 20%', type: 'Discount', discount: '20%', status: true },
  { id: 3, name: 'ซื้อ 3 แถม 1', type: 'Bundle', discount: '25%', status: true },
  { id: 4, name: 'สะสมแต้ม', type: 'Points', discount: '-', status: false },
  { id: 5, name: 'Flash Sale', type: 'Flash', discount: '30%', status: true },
];

export const reasons = [
  { id: 1, code: 'R01', name: 'ร้านปิดปรับปรุง', category: 'ร้านค้า', status: true },
  { id: 2, code: 'R02', name: 'ไม่มีพื้นที่ว่าง', category: 'พื้นที่', status: true },
  { id: 3, code: 'R03', name: 'สัญญาหมดอายุ', category: 'สัญญา', status: true },
  { id: 4, code: 'R04', name: 'คู่แข่งครองพื้นที่', category: 'การแข่งขัน', status: true },
  { id: 5, code: 'R05', name: 'งบประมาณไม่เพียงพอ', category: 'งบประมาณ', status: false },
  { id: 6, code: 'R06', name: 'ไม่ตรงกลุ่มเป้าหมาย', category: 'เป้าหมาย', status: true },
];