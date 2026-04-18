import React from 'react';

export default function RepairComplete({ vhcApproval, getRepairCompleteTime }) {
  return (
    <>
      <div className="flex justify-center mb-4 relative z-10 mt-6">
        <span className="bg-[#182229] text-[#4ade80] text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium uppercase tracking-wider border border-[#4ade80]/30">05-May-26</span>
      </div>
      <div className="flex justify-center mb-4 relative z-10">
        <span className="bg-[#182229] text-neutral-400 text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">🔧 Repair Complete · {getRepairCompleteTime()}</span>
      </div>
      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug">
        <p className="mb-1">✅ <b>Repair completed successfully!</b></p>
        <p>Your vehicle's {
          vhcApproval === 'both' ? 'brakes and bonnet dent have been fixed' :
          vhcApproval === 'brakes_only' ? 'brakes have been fixed' :
          vhcApproval === 'bonnet_only' ? 'bonnet dent has been fixed' :
          'Periodic Service has been completed'
        }. Vehicle cleaned and ready for delivery 🚗</p>
        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">{getRepairCompleteTime()}</div>
      </div>
    </>
  );
}