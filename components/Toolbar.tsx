import React from 'react';
import { Plus, Edit, Trash2, Eye, Printer, Search, Save, X } from 'lucide-react';

interface ToolbarProps {
  onAdd: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onAdd }) => {
  // WinForms styled button
  const btnClass = "flex items-center gap-1.5 px-3 py-1 border border-transparent hover:border-[#fce188] hover:bg-[#fffdd7] rounded-[2px] text-xs font-medium text-slate-700 transition-all active:bg-[#fce188]";
  const separatorClass = "w-px h-5 bg-gray-300 mx-1 shadow-[1px_0_0_white]";

  return (
    <div className="bg-[#eef3fa] border-b border-[#a3bde3] px-2 py-1.5 flex justify-between items-center shadow-sm shrink-0">
      <div className="flex items-center">
        <button onClick={onAdd} className={btnClass}>
          <Plus size={14} strokeWidth={2.5} className="text-blue-600" /> Thêm mới
        </button>
        <button className={btnClass}>
          <Edit size={14} className="text-orange-600" /> Chỉnh sửa
        </button>
        <button className={btnClass}>
          <Trash2 size={14} className="text-red-600" /> Xoá
        </button>
        
        <div className={separatorClass}></div>
        
        <button className={btnClass}>
          <Eye size={14} className="text-slate-600" /> Xem
        </button>
        <button className={btnClass}>
          <Printer size={14} className="text-slate-600" /> In
        </button>
        <button className={btnClass}>
          <Search size={14} className="text-slate-600" /> Tìm kiếm
        </button>
      </div>

      <div className="flex gap-2">
        <button className="flex items-center gap-1 px-5 py-1 bg-[#58a5f6] hover:bg-[#4793e3] border border-[#2e73c6] rounded-[3px] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
          <Save size={14} fill="white" /> Lưu
        </button>
        <button className="flex items-center gap-1 px-5 py-1 bg-[#f53d3d] hover:bg-[#e02e2e] border border-[#b92b2b] rounded-[3px] text-white text-xs font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
          <X size={14} strokeWidth={3} /> Huỷ
        </button>
      </div>
    </div>
  );
};

export default Toolbar;