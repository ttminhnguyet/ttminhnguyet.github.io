export interface PurchaseRequest {
  id: string;
  requesterName: string;
  date: string;
  status: 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';
  email: string;
  unit: string;
  department: string;
  section: string;
  title: string;
  voucherNo: string;
  currency: string;
  dueDate: string;
  content: string;
  items: RequestItem[];
}

export interface RequestItem {
  id: string;
  code: string;
  name: string;
  unit: string;
  quantity: number;
  price: number;
  description: string;
}

export enum ViewMode {
  VIEW = 'VIEW',
  EDIT = 'EDIT',
  ADD = 'ADD'
}