import React from 'react';
import { ChevronLeft, Video, Phone, MoreVertical } from 'lucide-react';

export default function WhatsAppHeader({ onBack }) {
  return (
    <div className="bg-[#1f2c34] flex items-center px-2 py-3 text-white shadow-sm z-10">
      <button className="flex items-center gap-0.5 text-neutral-300 mr-2 rounded-full hover:bg-white/10 pr-1 transition-colors" onClick={onBack}>
        <ChevronLeft className="w-6 h-6" />
        <div className="bg-[#2a3942] rounded-full px-2 py-0.5 text-sm font-medium">78</div>
      </button>
      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 relative shrink-0">
        <span className="text-blue-900 text-[7px] font-black leading-tight text-center tracking-tighter">MARUTI<br />SUZUKI</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-[15px] truncate">Maruti Suzuki Service</div>
        <div className="text-[11px] text-neutral-400 truncate">AI Agent, Arjun, GM, +4 more</div>
      </div>
      <div className="flex items-center gap-4 text-neutral-300 ml-2">
        <Video className="w-5 h-5" />
        <Phone className="w-4 h-4" />
        <MoreVertical className="w-5 h-5" />
      </div>
    </div>
  );
}