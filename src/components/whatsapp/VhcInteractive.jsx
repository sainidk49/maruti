import React from 'react';
import { Bot } from 'lucide-react';

export default function VhcInteractive({
  showVhcMenu,
  vhcChat,
  handleVhcAction,
  handleWaChatSubmit,
  waInputText,
  isWaTyping
}) {
  return (
    <>
      {showVhcMenu && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug">
          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">VEHICLE HEALTH CARD</div>
          <p className="mb-3 mt-1">Dear Arjun,<br/>A Quick Update!!<br/>Know more about your Vehicle Health observed during the Vehicle inspection.</p>
          
          <p className="mb-2">Here's a quick summary:</p>
          <div className="text-[13.5px] space-y-2 mb-4 bg-[#182229] p-2.5 rounded border border-neutral-700/50">
            <div>✅ <b>Engine, Electrical, Air Conditioner, Suspension, Clutch & Transmission, Steering, Wheel & Tyres</b> — <span className="text-[#4ade80]">Checked & Found Ok</span></div>
            <div>⚠️ <b>Exterior Damage</b> — <span className="text-[#f5a623]">Requires Future Attention</span></div>
            <div>🛑 <b>Brakes</b> — <span className="text-[#ef4444]">Needs Immediate Attention</span></div>
          </div>

          <p className="mb-3 text-[13.5px]">Would you like details on any of these before proceeding?</p>

          <div className="flex flex-col gap-2 pt-2 border-t border-neutral-700/50">
            <button onClick={() => handleVhcAction('view_vhc_info')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10">ℹ️ What is VHC?</button>
            <button onClick={() => handleVhcAction('view_brakes')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10">🛑 Issue with Brakes</button>
            <button onClick={() => handleVhcAction('view_exterior')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10">⚠️ Issue with Exterior</button>
          </div>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:00 PM</div>
        </div>
      )}

      {vhcChat.map((msg, i) => (
        msg.role === 'user' ? (
          <div key={i} className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px]">
            <p>{msg.text}</p>
            <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">02:01 PM <span>✓</span></div>
          </div>
        ) : (
          <div key={i} className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug">
            <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">
              <Bot className="w-4 h-4 text-blue-400" /> SYSTEM RESPONSE
            </div>
            <div dangerouslySetInnerHTML={{ __html: msg.text }} className="mb-2 text-[13.5px]" />
            {msg.options && (
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-neutral-700/50">
                {msg.options.map(opt => (
                  <button 
                    key={opt.label} 
                    onClick={() => handleVhcAction(opt.action)} 
                    className={`flex-1 bg-transparent border text-center py-2 px-2 rounded-lg text-[13px] font-semibold transition-colors ${opt.action === 'menu' ? 'border-neutral-500 text-neutral-300 hover:bg-neutral-600/20' : 'border-[#42a5f5] text-[#42a5f5] hover:bg-[#42a5f5]/10'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
            <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:02 PM</div>
          </div>
        )
      ))}
    </>
  );
}