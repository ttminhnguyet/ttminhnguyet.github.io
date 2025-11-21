import React from 'react';
import { PurchaseRequest } from '../types';

interface MasterListProps {
  requests: PurchaseRequest[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const MasterList: React.FC<MasterListProps> = ({ requests, selectedId, onSelect }) => {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="bg-gradient-to-b from-[#eff6fe] to-[#dbe8f7] px-2 py-1 border-b border-[#9eb6ce]">
        <h2 className="text-[#1e395b] font-bold text-[11px] uppercase tracking-wide">Danh sách yêu cầu mua hàng</h2>
      </div>
      <div className="overflow-auto flex-1 relative bg-white">
        <table className="w-full text-[12px] border-collapse table-fixed">
          <thead className="sticky top-0 z-10">
            <tr className="bg-[#f0f0f0] text-slate-700 border-b border-[#c5c5c5] h-6">
              <th className="w-8 border-r border-[#c5c5c5] bg-[#e4ecf7] p-0"></th>
              <th className="text-left border-r border-[#c5c5c5] px-2 font-semibold text-slate-700 bg-gradient-to-b from-white to-[#e4ecf7]">Mã yêu cầu</th>
              <th className="text-left border-r border-[#c5c5c5] px-2 font-semibold text-slate-700 bg-gradient-to-b from-white to-[#e4ecf7]">Người đăng ký</th>
              <th className="text-left border-r border-[#c5c5c5] px-2 font-semibold text-slate-700 bg-gradient-to-b from-white to-[#e4ecf7]">Ngày chứng từ</th>
              <th className="text-left border-r border-[#c5c5c5] px-2 font-semibold text-slate-700 bg-gradient-to-b from-white to-[#e4ecf7]">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => {
              const isSelected = req.id === selectedId;
              return (
                <tr 
                  key={req.id} 
                  onClick={() => onSelect(req.id)}
                  className={`cursor-default h-6 ${isSelected ? 'bg-[#3399ff] text-white' : 'hover:bg-[#eef4fa] text-slate-800'}`}
                >
                  <td className="border-r border-b border-[#e0e0e0] border-r-[#d0d0d0] bg-[#f0f0f0] text-center p-0">
                    {isSelected && <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[5px] border-l-[#444] border-b-[4px] border-b-transparent inline-block ml-1"></div>}
                  </td>
                  <td className="border-r border-b border-[#e0e0e0] border-r-[#d0d0d0] px-2 truncate">{req.id}</td>
                  <td className="border-r border-b border-[#e0e0e0] border-r-[#d0d0d0] px-2 truncate">{req.requesterName}</td>
                  <td className="border-r border-b border-[#e0e0e0] border-r-[#d0d0d0] px-2 truncate">{req.date}</td>
                  <td className="border-b border-[#e0e0e0] px-2 truncate">{req.status}</td>
                </tr>
              );
            })}
            {/* Fill remaining space with lines */}
            {Array.from({ length: 10 }).map((_, i) => (
                <tr key={`filler-${i}`} className="h-6">
                    <td className="border-r border-b border-[#f0f0f0] bg-[#f0f0f0] border-r-[#d0d0d0]"></td>
                    <td className="border-r border-b border-[#f0f0f0] border-r-[#d0d0d0]"></td>
                    <td className="border-r border-b border-[#f0f0f0] border-r-[#d0d0d0]"></td>
                    <td className="border-r border-b border-[#f0f0f0] border-r-[#d0d0d0]"></td>
                    <td className="border-b border-[#f0f0f0]"></td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MasterList;