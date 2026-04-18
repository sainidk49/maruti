import React from 'react';

export default function AIChatInput({ chatInput, setChatInput, handleSendMessage, isAiTyping }) {
  return (
    <div className="bg-[#1f2c34] flex flex-col relative z-10 border-t border-neutral-800">
      <div className="px-3 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {/* Quick action buttons are already in AIChatArea, so optional here */}
      </div>
      <div className="p-3 flex gap-2 items-center">
        <input 
          type="text" 
          value={chatInput} 
          onChange={(e) => setChatInput(e.target.value)} 
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} 
          placeholder="Ask about your vehicle or packages..." 
          className="flex-1 bg-[#2a3942] rounded-full px-4 py-3 text-[13.5px] text-[#e9edef] outline-none placeholder:text-neutral-400 focus:ring-1 focus:ring-[#1565c0]" 
        />
        <button 
          onClick={handleSendMessage} 
          className="w-11 h-11 bg-[#1565c0] rounded-full flex items-center justify-center text-white shrink-0 shadow-md hover:bg-[#0d47a1] active:scale-95"
        >
          ➤
        </button>
      </div>
    </div>
  );
}