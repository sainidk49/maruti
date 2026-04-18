import React from 'react';
import { Users } from 'lucide-react';

export default function RoleAnimation({ phase, setStep }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center relative bg-[#0b141a]">
      <div className="absolute top-10 text-center text-emerald-400 font-medium tracking-wide animate-pulse text-sm">
        {phase === 'enter' ? 'Assembling Stakeholders...' : phase === 'merging' ? 'Creating Group...' : ''}
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        <div className={`absolute transition-all duration-700 ease-out z-20 ${phase === 'merged' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="w-24 h-24 bg-[#25D366] rounded-full flex flex-col items-center justify-center shadow-[0_0_40px_rgba(37,211,102,0.3)]">
            <Users className="text-white w-10 h-10 mb-1" />
          </div>
          <div className="text-white text-center mt-4 font-semibold text-sm">Group Created</div>
        </div>
      </div>
    </div>
  );
}