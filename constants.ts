import { PurchaseRequest } from './types';

export const MOCK_REQUESTS: PurchaseRequest[] = [
  {
    id: 'YC001',
    requesterName: 'Nguyễn Văn Minh',
    date: '11/8/2025',
    status: 'Chờ duyệt',
    email: 'minhnv@company.com',
    unit: 'Phòng HCNS',
    department: 'Hành chính',
    section: 'Mua hàng',
    title: 'Nhân viên',
    voucherNo: '1',
    currency: 'VND',
    dueDate: '11/13/2025',
    content: 'Mua văn phòng phẩm tháng 11',
    items: [
      { id: 'SP01', code: 'SP01', name: 'Giấy A4', unit: 'Ream', quantity: 5, price: 45000, description: 'Văn phòng phẩm' },
      { id: 'SP02', code: 'SP02', name: 'Bút bi Thiên Long', unit: 'Hộp', quantity: 2, price: 30000, description: 'Dụng cụ viết' }
    ]
  },
  {
    id: 'YC002',
    requesterName: 'Trần Thị Lan',
    date: '11/9/2025',
    status: 'Đã duyệt',
    email: 'lantt@company.com',
    unit: 'Phòng Kế toán',
    department: 'Kế toán',
    section: 'Kho',
    title: 'Trưởng nhóm',
    voucherNo: '2',
    currency: 'VND',
    dueDate: '11/15/2025',
    content: 'Mua máy tính mới cho nhân viên mới',
    items: []
  },
  {
    id: 'YC003',
    requesterName: 'Phạm Văn Hùng',
    date: '11/10/2025',
    status: 'Từ chối',
    email: 'hungpv@company.com',
    unit: 'Phòng IT',
    department: 'Kỹ thuật',
    section: 'Hệ thống',
    title: 'Nhân viên',
    voucherNo: '3',
    currency: 'USD',
    dueDate: '11/20/2025',
    content: '',
    items: []
  },
  { id: 'YC004', requesterName: 'Đỗ Thị Hạnh', date: '11/10/2025', status: 'Từ chối', email: '', unit: '', department: '', section: '', title: '', voucherNo: '', currency: 'VND', dueDate: '', content: '', items: [] },
  { id: 'YC005', requesterName: 'Lê Quốc Khánh', date: '11/10/2025', status: 'Từ chối', email: '', unit: '', department: '', section: '', title: '', voucherNo: '', currency: 'VND', dueDate: '', content: '', items: [] },
  { id: 'YC006', requesterName: 'Nguyễn Thị Mai', date: '11/10/2025', status: 'Từ chối', email: '', unit: '', department: '', section: '', title: '', voucherNo: '', currency: 'VND', dueDate: '', content: '', items: [] },
  { id: 'YC007', requesterName: 'Võ Văn Tuấn', date: '11/10/2025', status: 'Từ chối', email: '', unit: '', department: '', section: '', title: '', voucherNo: '', currency: 'VND', dueDate: '', content: '', items: [] },
];
