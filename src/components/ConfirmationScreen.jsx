import React from 'react';
import { Check } from 'lucide-react';

export default function ConfirmationScreen({ onProceed }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 text-center bg-[#0b141a]">
      <div className="w-20 h-20 bg-[#25D366]/20 rounded-full flex items-center justify-center mb-6">
        <Check className="w-10 h-10 text-[#25D366]" />
      </div>
      <h2 className="text-white text-xl font-semibold mb-10 leading-snug">
        7 Stakeholders joined the Whatsapp Group
      </h2>
      <button
        onClick={onProceed}
        className="w-full bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95 text-sm uppercase tracking-wider"
      >
        Proceed
      </button>
    </div>
  );
}