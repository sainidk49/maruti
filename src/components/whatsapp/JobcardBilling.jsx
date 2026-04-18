import React from 'react';
import { Lock, Check } from 'lucide-react';

export default function JobcardBilling({
  vhcApproval,
  packages,
  paymentOption,
  paymentPhase,
  totalAmount,
  handlePayNow
}) {
  return (
    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug">
      <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">JOBCARD BILLING</div>
      <p className="mb-3 mt-1">Here's your Proforma Invoice 👇</p>
      
      <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-3 mb-3">
        <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
          <span>Periodic Service</span>
          <span>₹5,475</span>
        </div>
        {vhcApproval === 'both' && (
          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
            <span>Front Brake Pad Set & Dent Repair</span>
            <span>₹4,129</span>
          </div>
        )}
        {vhcApproval === 'brakes_only' && (
          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
            <span>Front Brake Pad Set</span>
            <span>₹2,166</span>
          </div>
        )}
        {vhcApproval === 'bonnet_only' && (
          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
            <span>Bonnet Dent Repair</span>
            <span>₹1,963</span>
          </div>
        )}
        {paymentOption === 'Workshop' && packages.length > 0 && (
          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
            <span>CCP Package</span>
            <span>₹{packages.reduce((sum, p) => sum + p.price, 0)}</span>
          </div>
        )}
        <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
          <span>Discount</span>
          <span className="text-[#4ade80]">-₹1,000</span>
        </div>
        <div className="flex justify-between text-[11px] text-neutral-400 mb-1.5">
          <span>GST (18%)</span>
          <span>Included</span>
        </div>
        <div className="flex justify-between font-bold text-white border-t border-neutral-700/50 pt-2 mt-1 text-[14px]">
          <span>Total Amount Due</span>
          <span>₹{totalAmount}</span>
        </div>
      </div>

      {paymentPhase === 'pending' && (
        <button 
          onClick={handlePayNow} 
          className="w-full bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-2.5 rounded-lg transition-all mb-2 flex items-center justify-center gap-2 active:scale-95 shadow-sm"
        >
          <Lock className="w-4 h-4" /> Pay Now ₹{totalAmount}
        </button>
      )}

      {paymentPhase === 'processing' && (
        <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-2.5 text-center text-[13px] text-neutral-300 flex flex-col items-center gap-2">
          <div className="w-4 h-4 border-2 border-[#25D366] border-t-transparent rounded-full animate-spin"></div>
          Payment Processing...
        </div>
      )}

      {paymentPhase === 'success' && (
        <div className="bg-[#182229] border border-[#25D366]/50 rounded-lg p-2.5 text-center text-[13px] text-[#4ade80] flex items-center justify-center gap-1.5">
          <Check className="w-4 h-4" /> Payment Successful
        </div>
      )}

      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">01:15 PM</div>
    </div>
  );
}