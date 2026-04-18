import React from 'react';

export default function PostServiceFollowUp() {
  return (
    <>
      <div className="flex justify-center mb-4 relative z-10 mt-6">
        <span className="bg-[#182229] text-[#4ade80] text-[11px] px-3 py-1.5 rounded-lg shadow-sm font-bold uppercase tracking-wider border border-[#4ade80]/30">📝 POST SERVICE FOLLOW UP</span>
      </div>
      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug">
        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-2">
          <span className="text-xl">📝</span> POST SERVICE FOLLOW UP
        </div>
        <p className="mb-2">Namaste 🙏,</p>
        <p className="mb-2">How would you rate the overall experience...</p>
        <p className="mb-3 text-neutral-300 text-[13.5px]">आप PREM MOTORS PVT. LTD. ... कैसे रेट करेंगे?</p>
        
        <div className="flex flex-col gap-2 pt-2 border-t border-neutral-700/50">
          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">↩ Excellent / बढ़िया</button>
          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">↩ Very Good / अच्छा</button>
          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">🔠 See all options</button>
        </div>
        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">04:30 PM</div>
      </div>
    </>
  );
}