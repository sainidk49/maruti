import React from 'react';

export default function ThankYouMessage() {
  return (
    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug">
      <p className="mb-2">Thank you for choosing Maruti Suzuki.</p>
      <p className="mb-2">Your vehicle is ready for delivery.</p>
      <p className="italic text-neutral-400 text-[13px]">We look forward to serving you again!</p>
      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">01:30 PM</div>
    </div>
  );
}