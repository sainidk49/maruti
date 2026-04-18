import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function NavigationControls({ step, setStep, msgStep, handleManualMsgNav, restartSimulation }) {
  return (
    <div className="mt-8 flex flex-col items-center gap-5 z-10">
      <div className="flex flex-col items-center gap-2">
        <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Screen Navigation</span>
        <div className="flex items-center gap-6">
          <button onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2.5">
            {[0, 1, 2, 3, 4].map(idx => (
              <button 
                key={idx} 
                onClick={() => setStep(idx)} 
                className={`h-2.5 rounded-full transition-all ${step === idx ? 'bg-[#25D366] w-6' : 'bg-neutral-700 w-2.5 hover:bg-neutral-500'}`} 
              />
            ))}
          </div>
          <button onClick={() => step < 4 && setStep(step + 1)} disabled={step === 4} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {step === 3 && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Message Navigation</span>
          <div className="flex items-center gap-6">
            <button onClick={() => handleManualMsgNav(Math.max(0, msgStep - 1))} disabled={msgStep === 0} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
              {[...Array(15).keys()].map(idx => (
                <button 
                  key={idx} 
                  onClick={() => handleManualMsgNav(idx)} 
                  className={`h-2.5 shrink-0 rounded-full transition-all ${msgStep === idx ? 'bg-[#25D366] w-6' : 'bg-neutral-700 w-2.5 hover:bg-neutral-500'}`} 
                />
              ))}
            </div>
            <button onClick={() => handleManualMsgNav(Math.min(14, msgStep + 1))} disabled={msgStep === 14} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <button onClick={restartSimulation} className="text-neutral-500 hover:text-neutral-300 transition-colors text-[13px] font-medium flex items-center gap-1.5 mt-2">
        ↻ Restart Auto-Flow
      </button>
    </div>
  );
}