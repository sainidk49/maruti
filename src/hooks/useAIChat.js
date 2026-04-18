import { useState } from 'react';

const initialAiMsg = {
  role: 'bot',
  text: `👋 Hi! I'm your <strong>Vehicle Health Assistant</strong>.<br /><br />I've analyzed your <strong>NEW BALENO</strong> (HR26XX2675) report...`,
  quickActions: [
    { label: '💎 Packages Info', response: `I see you are interested in our packages!...` },
    { label: '🛑 Brake status', response: `⚠️ <strong>CRITICAL: Your brake system requires immediate action!</strong>...` },
    { label: '💥 Damage details', response: `Your car has <strong>1 exterior damage area</strong>...` },
    { label: '🛞 Tyre health', response: `Your tyre health is <strong>great</strong>! 🎉...` },
    { label: '📅 Next service?', response: `Your car just had its <strong>Periodic Service</strong>...` },
    { label: '📋 Overall summary', response: `<strong>Overall Health Score: 70% 🟠</strong>...` }
  ]
};

export const useAIChat = () => {
  const [aiMsgs, setAiMsgs] = useState([initialAiMsg]);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const handleQaClick = (qa) => {
    if (isAiTyping) return;
    setAiMsgs(prev => [...prev, { role: 'user', text: qa.label }]);
    setIsAiTyping(true);
    setTimeout(() => {
      setIsAiTyping(false);
      setAiMsgs(prev => [...prev, { role: 'bot', text: qa.response }]);
    }, 1200);
  };

  const handleSendMessage = () => {
    if (isAiTyping || !chatInput.trim()) return;
    const text = chatInput.trim();
    setChatInput('');
    setAiMsgs(prev => [...prev, { role: 'user', text }]);
    setIsAiTyping(true);

    let responseText = `I can help you understand your VHC report...`;

    const lower = text.toLowerCase();
    if (lower.includes('damage') || lower.includes('dent')) responseText = initialAiMsg.quickActions[2].response;
    else if (lower.includes('tyre') || lower.includes('tire')) responseText = initialAiMsg.quickActions[3].response;
    else if (lower.includes('brake')) responseText = initialAiMsg.quickActions[1].response;
    else if (lower.includes('service')) responseText = initialAiMsg.quickActions[4].response;
    else if (lower.includes('cost') || lower.includes('price')) responseText = `Total estimated repair: <strong>₹4,129</strong>...`;

    setTimeout(() => {
      setIsAiTyping(false);
      setAiMsgs(prev => [...prev, { role: 'bot', text: responseText }]);
    }, 1200);
  };

  const reset = () => {
    setAiMsgs([initialAiMsg]);
    setChatInput('');
    setIsAiTyping(false);
  };

  return {
    aiMsgs,
    isAiTyping,
    chatInput,
    setChatInput,
    handleQaClick,
    handleSendMessage,
    reset
  };
};