import React from 'react';
import { ChevronLeft, MoreVertical, Check } from 'lucide-react';

export default function BookingScreen({ onProceed }) {
  return (
    <div className="flex-1 flex flex-col bg-[#0b141a] relative">
      <div className="bg-[#1f2c34] flex items-center px-3 py-2.5 text-white shadow-sm z-10 border-b border-neutral-800">
        <button className="text-neutral-300 mr-2"><ChevronLeft className="w-6 h-6" /></button>
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 relative shrink-0">
          <span className="text-blue-900 text-[7px] font-black leading-tight text-center tracking-tighter">MARUTI<br />SUZUKI</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-[15px] flex items-center gap-1.5">Maruti Suzuki <div className="w-3.5 h-3.5 bg-[#25D366] rounded-full flex items-center justify-center"><Check className="w-2.5 h-2.5 text-white" strokeWidth={3} /></div></div>
          <div className="text-[12px] text-neutral-400">Business Account</div>
        </div>
        <MoreVertical className="w-5 h-5 text-neutral-300" />
      </div>

      <div className="flex-1 p-4 overflow-y-auto bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center relative pb-[300px]">
        <div className="absolute inset-0 bg-[#0b141a]/95 z-0 pointer-events-none"></div>
        {/* Static booking messages - copy from original if needed */}
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-[#1f2c34] rounded-t-[24px] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] z-20 flex flex-col px-5 pt-5 pb-6 border-t border-neutral-700/50">
        <div className="flex justify-between items-center mb-6">
          <button className="text-neutral-400"><span className="text-xl">✕</span></button>
          <span className="text-white text-[17px] font-medium tracking-wide">Book an Appointment</span>
          <MoreVertical className="w-5 h-5 text-neutral-400" />
        </div>
        <button 
          onClick={onProceed} 
          className="w-full bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-3.5 rounded-full transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          Send
        </button>
      </div>
    </div>
  );
}