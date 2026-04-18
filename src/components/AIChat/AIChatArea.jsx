import React from 'react';

export default function AIChatArea({ aiMsgs, isAiTyping, aiChatEndRef, handleQaClick }) {
  return (
    <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 relative bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center no-scrollbar">
      <div className="absolute inset-0 bg-[#0b141a]/95 z-0 pointer-events-none" />
      
      {aiMsgs.map((msg, idx) => (
        <div 
          key={idx} 
          className={`max-w-[85%] p-3.5 rounded-2xl text-[13.5px] leading-relaxed shadow-sm animate-in slide-in-from-bottom-2 duration-300 relative z-10 
            ${msg.role === 'bot' ? 'bg-[#202c33] text-[#e9edef] self-start rounded-tl-sm' : 'bg-[#1565c0] text-white self-end rounded-tr-sm'}`}
        >
          <div dangerouslySetInnerHTML={{ __html: msg.text }} />
          {msg.quickActions && msg.role === 'bot' && (
            <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-neutral-700/50">
              {msg.quickActions.map((qa, i) => (
                <button 
                  key={i} 
                  onClick={() => handleQaClick(qa)} 
                  className="px-3 py-1.5 bg-transparent border border-[#42a5f5] text-[#42a5f5] text-[12px] font-medium rounded-full hover:bg-[#42a5f5] hover:text-white transition-colors"
                >
                  {qa.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}

      {isAiTyping && (
        <div className="max-w-[85%] p-3.5 rounded-2xl bg-[#202c33] self-start rounded-tl-sm shadow-sm flex items-center gap-1.5 w-[70px] h-11 relative z-10">
          <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></span>
          <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
          <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
        </div>
      )}

      <div ref={aiChatEndRef} className="h-2 relative z-10" />
    </div>
  );
}