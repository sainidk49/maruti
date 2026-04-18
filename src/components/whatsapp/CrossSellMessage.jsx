import React from 'react';
import { Sparkles, Bot } from 'lucide-react';

export default function CrossSellMessage({ showInitialMenu, crossSellChat, handleCrossSellAction }) {
  return (
    <>
      {showInitialMenu && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4">
          <div className="font-bold text-[#4ade80] text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> ASSURANCE PACKAGES
          </div>
          <p>Don't let Gurgaon’s monsoon rains stall your plans...</p>
          <div className="flex flex-col gap-2 mt-3 pt-2 border-t border-neutral-700/50">
            <button onClick={() => handleCrossSellAction('view_ccp')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10">ℹ️ Know more about CCP</button>
            <button onClick={() => handleCrossSellAction({ action: 'add_pkg', category: 'CCP', name: 'with Periodic Service', price: 590 })} className="w-full bg-[#4ade80] text-neutral-900 text-center px-3 py-2 rounded-lg text-[13.5px] font-bold">➕ Add CCP (₹590)</button>
            <button onClick={() => handleCrossSellAction('skip')} className="w-full bg-transparent border border-neutral-500 text-neutral-300 text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold">Skip Packages</button>
          </div>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">12:45 PM</div>
        </div>
      )}

      {crossSellChat.map((msg, i) => (
        msg.role === 'user' ? (
          <div key={i} className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%]">
            <p>{msg.text}</p>
            <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2">12:46 PM <span className="inline-block">✓</span></div>
          </div>
        ) : (
          <div key={i} className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4">
            <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">
              <Bot className="w-4 h-4 text-blue-400" /> SYSTEM RESPONSE
            </div>
            <div dangerouslySetInnerHTML={{ __html: msg.text }} />
            {msg.options && (
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-neutral-700/50">
                {msg.options.map(opt => (
                  <button key={opt.label} onClick={() => handleCrossSellAction(opt)} className="bg-transparent border border-[#42a5f5] text-[#42a5f5] text-center py-2 px-2 rounded-lg text-[13px] font-semibold hover:bg-[#42a5f5]/10">
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">12:47 PM</div>
          </div>
        )
      ))}
    </>
  );
}