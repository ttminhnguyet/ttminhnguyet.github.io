import React, { useState } from 'react';
import { Home } from 'lucide-react';
import Toolbar from './components/Toolbar';
import MasterList from './components/MasterList';
import DetailView from './components/DetailView';
import { MOCK_REQUESTS } from './constants';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('YC001');

  const selectedRequest = MOCK_REQUESTS.find(r => r.id === selectedId);

  return (
    <div className="flex flex-col h-full w-full bg-[#dbeafe] font-[Segoe UI]">
      {/* Top Tab Bar */}
      <div className="bg-[#dce6f4] pt-1 px-1 flex gap-1 border-b border-[#8ba0bc] select-none">
        <div className="flex items-center gap-2 px-4 py-1.5 bg-[#e6effc] border-t border-l border-r border-[#8ba0bc] rounded-t-sm text-sm font-bold text-slate-800 shadow-[0_-2px_2px_rgba(0,0,0,0.02)] relative -mb-px z-10">
          <Home size={14} className="text-slate-700" /> 
          Trang chủ
        </div>
      </div>

      {/* Toolbar Area */}
      <Toolbar onAdd={() => console.log('Add new')} />

      {/* Main Content Split View */}
      <div className="flex-1 flex flex-col p-1 gap-1 overflow-hidden">
        {/* Top Half: Master List */}
        <div className="h-[30%] min-h-[150px] flex flex-col bg-white border border-[#99bbe8] shadow-sm">
            <MasterList 
                requests={MOCK_REQUESTS} 
                selectedId={selectedId} 
                onSelect={setSelectedId} 
            />
        </div>

        {/* Resizer Simulation */}
        <div className="h-1 bg-[#dbeafe] cursor-row-resize flex justify-center items-center hover:bg-blue-200">
           <div className="w-8 h-[3px] border-t border-b border-blue-300"></div>
        </div>

        {/* Bottom Half: Detail View */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white border border-[#99bbe8] shadow-sm">
             <DetailView data={selectedRequest} />
        </div>
      </div>
      
    </div>
  );
};

export default App;