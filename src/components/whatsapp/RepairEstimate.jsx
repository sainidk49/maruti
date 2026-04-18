import React from 'react';
import { Bot, ClipboardList } from 'lucide-react';

export default function RepairEstimate({
  vhcApproval,
  showRevertMsg,
  getRevisedDeliveryTime,
  getRepairTimeHours,
  handleApprovalDecision,
  handleManualJobcardClose
}) {
  return (
    <>
      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug">
        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">REPAIR ESTIMATE & APPROVAL</div>
        <p className="mb-3 mt-1">Dear Arjun,</p>
        <p className="mb-3">Based on the VHC inspection, the following issues require your attention:</p>
        
        <ul className="mb-4 space-y-2 text-[14px]">
          <li className="flex justify-between items-start">
            <span><strong className="text-[#ef4444]">🛑 Front Brake Pad Set (CRITICAL):</strong><br /><span className="text-neutral-400 text-xs">Pads severely worn out</span></span>
            <span className="font-medium">₹2,166</span>
          </li>
          <li className="flex justify-between items-start border-t border-neutral-700/50 pt-2">
            <span><strong>💥 Bonnet Repair:</strong><br /><span className="text-neutral-400 text-xs">Minor dent removal & paint</span></span>
            <span className="font-medium">₹1,963</span>
          </li>
          <li className="flex justify-between items-center border-t border-neutral-600 pt-2 font-bold text-white">
            <span>Total Recommended:</span>
            <span className="text-[#f5a623]">₹4,129</span>
          </li>
        </ul>

        <div className="pt-3 border-t border-neutral-700/50 pb-2">
          <p className="mb-3 text-neutral-300 text-[13px] leading-tight">Do you approve proceeding with these repairs?</p>
          
          {vhcApproval === null ? (
            <div className="flex flex-col gap-2">
              <button onClick={() => handleApprovalDecision('both')} className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center py-2 rounded-lg text-sm font-semibold hover:bg-[#25D366]/10">Approve Both (₹4,129)</button>
              <div className="flex gap-2">
                <button onClick={() => handleApprovalDecision('brakes_only')} className="flex-1 bg-transparent border border-blue-400 text-blue-400 text-center py-2 rounded-lg text-[13px] font-semibold hover:bg-blue-400/10">Brakes Only (₹2,166)</button>
                <button onClick={() => handleApprovalDecision('bonnet_only')} className="flex-1 bg-transparent border border-blue-400 text-blue-400 text-center py-2 rounded-lg text-[13px] font-semibold hover:bg-blue-400/10">Bonnet Only (₹1,963)</button>
              </div>
              <button onClick={() => handleApprovalDecision('none')} className="w-full bg-transparent border border-neutral-500 text-neutral-300 text-center py-2 rounded-lg text-sm font-semibold hover:bg-neutral-600/20">Skip All</button>
            </div>
          ) : (
            <div className="bg-[#182229] p-2 rounded text-center text-[13px] border border-neutral-700/50">
              {vhcApproval === 'both' && '✅ You approved both repairs.'}
              {vhcApproval === 'brakes_only' && '✅ You approved Brakes only.'}
              {vhcApproval === 'bonnet_only' && '✅ You approved Bonnet only.'}
              {vhcApproval === 'none' && '❌ You skipped all repairs.'}
            </div>
          )}
        </div>
        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:16 PM</div>
      </div>

      {vhcApproval !== null && (
        <div className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px]">
          <p>
            {vhcApproval === 'both' && 'Yes, please proceed with both repairs.'}
            {vhcApproval === 'brakes_only' && 'Please proceed with the Brakes repair only.'}
            {vhcApproval === 'bonnet_only' && 'Please proceed with the Bonnet repair only.'}
            {vhcApproval === 'none' && 'No, skip these for now.'}
          </p>
          <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">02:18 PM <span>✓</span></div>
        </div>
      )}

      {showRevertMsg && vhcApproval !== 'none' && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug">
          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">APPROVAL RECEIVED</div>
          <p>Dear Arjun, we have received your approval for {vhcApproval === 'both' ? 'both repairs' : vhcApproval === 'brakes_only' ? 'the Brakes repair' : 'the Bonnet repair'}. Our team has initiated the work.</p>
          
          <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-2.5 mb-2 text-[13px]">
            <div className="flex justify-between border-b border-neutral-700/50 pb-1.5 mb-1.5">
              <span className="text-neutral-400">⏱️ Estimated Repair Time:</span>
              <span className="text-white font-medium">{getRepairTimeHours()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">🕒 Revised Delivery:</span>
              <span className="text-[#4ade80] font-medium">05-May-26 {getRevisedDeliveryTime()}</span>
            </div>
          </div>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">02:19 PM</div>
        </div>
      )}

      {showRevertMsg && vhcApproval === 'none' && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug">
          <div className="font-bold text-[#ef4444] text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">⚠️ SAFETY ADVISORY</div>
          <p>Dear Arjun, we have noted your preference. Please be advised that driving with worn brakes is dangerous.</p>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">02:19 PM</div>
        </div>
      )}

      {showRevertMsg && !isJobcardClosed && (
        <div className="mx-auto my-6 px-4">
          <div className="bg-neutral-800/80 border border-neutral-700 rounded-xl p-4 text-center">
            <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold mb-3 block">System Action</span>
            <button
              onClick={handleManualJobcardClose}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-black py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
            >
              <ClipboardList className="w-5 h-5" />
              JOBCARD CLOSE
            </button>
            <p className="text-[10px] text-neutral-500 mt-2 italic">Triggers Delivery and Billing messages to Customer</p>
          </div>
        </div>
      )}
    </>
  );
}