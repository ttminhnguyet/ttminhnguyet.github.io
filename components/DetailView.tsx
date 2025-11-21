import React, { useMemo } from 'react';
import { PurchaseRequest } from '../types';

interface DetailViewProps {
  data: PurchaseRequest | undefined;
}

const DetailView: React.FC<DetailViewProps> = ({ data }) => {
  const displayData = data || {
    requesterName: '', email: '', unit: '', department: '', section: '', title: '',
    id: '', date: '', voucherNo: '', currency: '', dueDate: '', status: '',
    content: '', items: []
  };

  const totals = useMemo(() => {
    return displayData.items.reduce((acc, item) => ({
      qty: acc.qty + item.quantity,
      amount: acc.amount + (item.quantity * item.price)
    }), { qty: 0, amount: 0 });
  }, [displayData.items]);

  // Styles to match the screenshot
  const labelStyle = "block text-[11px] font-bold text-[#15428b] mb-0.5 whitespace-nowrap";
  const inputStyle = "w-full h-6 px-1 border border-[#b5b8c8] text-[12px] focus:border-[#5b9bd5] focus:outline-none rounded-sm bg-white disabled:bg-gray-50";
  const headerStyle = "text-[#15428b] text-[11px] font-bold uppercase my-1 mt-2 pb-0.5 border-b border-transparent hover:border-none";
  
  return (
    <div className="flex-1 flex flex-col px-2 pb-2 overflow-auto bg-white select-text">
      
      {/* Header centered */}
      <div className="text-center py-1.5 border-b border-[#d0d0d0] mb-1">
          <h2 className="text-[#15428b] font-bold text-sm uppercase">Chi tiết yêu cầu mua hàng</h2>
      </div>

      {/* Section 1: Người đăng ký */}
      <div className="flex flex-col">
        <h3 className={headerStyle}>Người đăng ký</h3>
        <div className="grid grid-cols-6 gap-x-3 gap-y-2">
          <div className="col-span-1">
            <label className={labelStyle}>Người đăng ký*:</label>
            <input type="text" readOnly value={displayData.requesterName} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Email:</label>
            <input type="text" readOnly value={displayData.email} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Đơn vị:</label>
            <input type="text" readOnly value={displayData.unit} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Phòng ban:</label>
            <input type="text" readOnly value={displayData.department} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Bộ phận:</label>
            <input type="text" readOnly value={displayData.section} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Chức danh:</label>
            <input type="text" readOnly value={displayData.title} className={inputStyle} />
          </div>
        </div>
      </div>

      {/* Section 2: THÔNG TIN */}
      <div className="flex flex-col mt-1">
        <h3 className={headerStyle}>Thông tin</h3>
        <div className="grid grid-cols-6 gap-x-3 gap-y-2">
          <div className="col-span-1">
             <label className={labelStyle}>Mã chứng từ*:</label>
             <div className="relative">
                <input type="text" readOnly value={displayData.id} className={inputStyle} />
             </div>
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Ngày chứng từ*:</label>
            <div className="relative">
               <input type="text" readOnly value={displayData.date} className={inputStyle} />
               <div className="absolute right-1 top-0.5 text-gray-400 text-[10px]">▼</div>
            </div>
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Số chứng từ*:</label>
            <input type="text" readOnly value={displayData.voucherNo} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Loại tiền:</label>
            <input type="text" readOnly value={displayData.currency} className={inputStyle} />
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Ngày cần*:</label>
            <div className="relative">
               <input type="text" readOnly value={displayData.dueDate} className={inputStyle} />
               <div className="absolute right-1 top-0.5 text-gray-400 text-[10px]">▼</div>
            </div>
          </div>
          <div className="col-span-1">
            <label className={labelStyle}>Trạng thái:</label>
            <input type="text" readOnly value={displayData.status} className={inputStyle} />
          </div>
        </div>
      </div>

      {/* Section 3: Nội dung */}
      <div className="mt-2">
        <label className={labelStyle}>Nội dung:</label>
        <textarea 
          readOnly 
          value={displayData.content} 
          className="w-full h-16 border border-[#b5b8c8] p-1 text-[12px] resize-none focus:border-[#5b9bd5] focus:outline-none rounded-sm"
        />
      </div>

      {/* Section 4: Header + Summary Block */}
      <div className="mt-1">
         <div className="flex justify-between items-end mb-1">
            <h3 className={headerStyle}>Chi tiết mặt hàng / Dịch vụ</h3>
            
            {/* Summary Block Floating Right */}
            <div className="flex items-center gap-3 bg-[#f5f5f5] p-1.5 border border-gray-300 rounded-sm shadow-sm">
                <div className="flex flex-col items-end">
                     <span className="text-[10px] font-bold text-gray-500 uppercase mb-1 self-center">Tổng hợp</span>
                     <div className="flex gap-2">
                        <div className="flex items-center gap-1">
                            <label className="text-[11px] font-semibold text-gray-700">Tổng SL:</label>
                            <input type="text" value={totals.qty} readOnly className="w-14 h-5 text-right px-1 text-[11px] border border-pink-300 bg-pink-50 font-semibold rounded-sm" />
                        </div>
                        <div className="flex items-center gap-1">
                            <label className="text-[11px] font-semibold text-gray-700">Tổng tiền:</label>
                            <input type="text" value={totals.amount.toLocaleString()} readOnly className="w-24 h-5 text-right px-1 text-[11px] border border-green-300 bg-green-50 font-semibold rounded-sm" />
                        </div>
                        <div className="flex items-center gap-1">
                            <label className="text-[11px] font-semibold text-gray-700">Tồn hiện tại:</label>
                            <input type="text" value="0" readOnly className="w-14 h-5 text-right px-1 text-[11px] border border-purple-300 bg-purple-50 rounded-sm" />
                        </div>
                        <div className="flex items-center gap-1">
                            <label className="text-[11px] font-semibold text-gray-700">Dự kiến nhập:</label>
                            <input type="text" value="0" readOnly className="w-14 h-5 text-right px-1 text-[11px] border border-cyan-300 bg-cyan-50 rounded-sm" />
                        </div>
                     </div>
                </div>
            </div>
         </div>

         {/* Data Grid */}
         <div className="border border-[#8ba0bc] flex-1 flex flex-col min-h-[150px]">
            <table className="w-full text-[12px] border-collapse table-fixed">
                <thead className="bg-[#e4ecf7] sticky top-0 z-10">
                    <tr className="text-[#15428b] border-b border-[#8ba0bc] h-6">
                        <th className="w-6 border-r border-[#a3bde3] p-0 text-center font-normal text-gray-500">*</th>
                        <th className="w-24 border-r border-[#a3bde3] px-2 text-left font-bold">Mã hàng*</th>
                        <th className="border-r border-[#a3bde3] px-2 text-left font-bold">Tên hàng*</th>
                        <th className="w-16 border-r border-[#a3bde3] px-1 text-center font-normal">Dvt</th>
                        <th className="w-20 border-r border-[#a3bde3] px-2 text-right font-bold">Số lượng*</th>
                        <th className="w-24 border-r border-[#a3bde3] px-2 text-right font-normal">Đơn giá</th>
                        <th className="w-28 border-r border-[#a3bde3] px-2 text-right font-normal">Thành tiền</th>
                        <th className="border-r border-[#a3bde3] px-2 text-left font-normal">Diễn giải</th>
                    </tr>
                </thead>
                <tbody>
                    {displayData.items.map((item, idx) => (
                        <tr key={item.id} className="border-b border-[#e0e0e0] hover:bg-[#eef4fa] h-6">
                            <td className="border-r border-[#e0e0e0] bg-[#f5f5f5] text-center text-gray-500">{idx + 1}</td>
                            <td className="border-r border-[#e0e0e0] px-2">{item.code}</td>
                            <td className="border-r border-[#e0e0e0] px-2">{item.name}</td>
                            <td className="border-r border-[#e0e0e0] px-1 text-center">{item.unit}</td>
                            <td className="border-r border-[#e0e0e0] px-2 text-right">{item.quantity}</td>
                            <td className="border-r border-[#e0e0e0] px-2 text-right">{item.price.toLocaleString()}</td>
                            <td className="border-r border-[#e0e0e0] px-2 text-right">{(item.quantity * item.price).toLocaleString()}</td>
                            <td className="border-r border-[#e0e0e0] px-2">{item.description}</td>
                        </tr>
                    ))}
                    {/* Empty rows */}
                    {Array.from({ length: Math.max(0, 6 - displayData.items.length) }).map((_, i) => (
                        <tr key={`empty-${i}`} className="border-b border-[#e0e0e0] h-6">
                             <td className="border-r border-[#e0e0e0] bg-[#f5f5f5]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                             <td className="border-r border-[#e0e0e0]"></td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default DetailView;