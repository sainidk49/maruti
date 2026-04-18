import React from 'react';
import { ChevronLeft } from 'lucide-react';

export default function AIChatHeader({ onBack }) {
  return (
    <div className="bg-[#1565c0] flex items-center px-4 py-3.5 text-white shadow-md z-10 relative">
      <button className="text-white/80 mr-3 hover:text-white transition-colors" onClick={onBack}>
        <ChevronLeft className="w-6 h-6" />
      </button>
      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 text-2xl shadow-sm shrink-0 pb-0.5">🤖</div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-[15px] leading-tight truncate">Vehicle Health Assistant</div>
        <div className="text-[11px] text-white/80 flex items-center gap-1.5 mt-1">
          <span className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-pulse"></span>
          Online — powered by AI
        </div>
      </div>
    </div>
  );
}