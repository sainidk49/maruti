import React from 'react';
import { FileText } from 'lucide-react';

export default function FinalDocuments({ packages }) {
  return (
    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug">
      <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">FINAL DOCUMENTS & SUMMARY</div>
      <p className="mb-3 mt-1">Here are your final digital certificates and invoices for your records.</p>
      
      <div className="space-y-2 mt-2 mb-4">
        <div className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 cursor-pointer hover:bg-[#1f2c34]">
          <div className="w-10 h-10 bg-[#e53935] rounded-md flex items-center justify-center">
            <span className="text-white text-[11px] font-black tracking-wider">PDF</span>
          </div>
          <div className="flex-1">
            <div className="text-white text-[13px] font-semibold">Final_Invoice_JC25003579.pdf</div>
            <div className="text-neutral-400 text-[11px]">125 KB • Tap to open</div>
          </div>
        </div>

        <div className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 cursor-pointer hover:bg-[#1f2c34]">
          <div className="w-10 h-10 bg-[#e53935] rounded-md flex items-center justify-center">
            <span className="text-white text-[11px] font-black tracking-wider">PDF</span>
          </div>
          <div className="flex-1">
            <div className="text-white text-[13px] font-semibold">Vehicle_Health_Card.pdf</div>
            <div className="text-neutral-400 text-[11px]">248 KB • Tap to open</div>
          </div>
        </div>

        {packages.map((pkg, idx) => (
          <div key={idx} className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 cursor-pointer hover:bg-[#1f2c34]">
            <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white text-[13px] font-semibold">{pkg.category}_Certificate.pdf</div>
              <div className="text-neutral-400 text-[11px]">Plan: {pkg.name} • Tap to view</div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">01:30 PM</div>
    </div>
  );
}