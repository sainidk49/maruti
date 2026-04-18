import { useState, useRef } from 'react';

export const useWhatsAppFlow = () => {
  const [msgStep, setMsgStep] = useState(0);
  const [vhcApproval, setVhcApproval] = useState(null);
  const [showRevertMsg, setShowRevertMsg] = useState(false);
  const [isJobcardClosed, setIsJobcardClosed] = useState(false);
  const [paymentPhase, setPaymentPhase] = useState('pending');
  const [crossSellChat, setCrossSellChat] = useState([]);
  const [packages, setPackages] = useState([]);
  const [paymentOption, setPaymentOption] = useState(null);
  const [showInitialMenu, setShowInitialMenu] = useState(true);
  const [vhcChat, setVhcChat] = useState([]);
  const [showVhcMenu, setShowVhcMenu] = useState(true);
  const [waInputText, setWaInputText] = useState('');
  const [isWaTyping, setIsWaTyping] = useState(false);
  const [askedSafety, setAskedSafety] = useState(false);
  const [askedTime, setAskedTime] = useState(false);

  const msgTimersRef = useRef([]);

  const approvedVhcCost = vhcApproval === 'both' ? 4129 :
                          vhcApproval === 'brakes_only' ? 2166 :
                          vhcApproval === 'bonnet_only' ? 1963 : 0;

  const totalAmount = 5475 + approvedVhcCost +
    (paymentOption === 'Workshop' ? packages.reduce((sum, p) => sum + p.price, 0) : 0) - 1000;

  const getRevisedDeliveryTime = () => {
    if (vhcApproval === 'both') return '04:30 PM';
    if (vhcApproval === 'bonnet_only') return '04:00 PM';
    if (vhcApproval === 'brakes_only') return '02:30 PM';
    return '02:00 PM';
  };

  const getRepairTimeHours = () => {
    if (vhcApproval === 'both') return '2.5 Hours';
    if (vhcApproval === 'bonnet_only') return '2 Hours';
    if (vhcApproval === 'brakes_only') return '0.5 Hours';
    return '0 Hours';
  };

  const getRepairCompleteTime = () => {
    if (vhcApproval === 'both') return '04:00 PM';
    if (vhcApproval === 'bonnet_only') return '03:30 PM';
    if (vhcApproval === 'brakes_only') return '02:00 PM';
    return '01:30 PM';
  };

  const handleCrossSellAction = (payload) => {
    // Full logic from your original code
    const action = typeof payload === 'string' ? payload : payload.action;
    setShowInitialMenu(false);
    setCrossSellChat(prev => prev.map(msg => ({ ...msg, hideOptions: true })));

    let newMsgs = [];
    let currentPackages = [...packages];

    const getExploreMenu = (pkgs) => {
      let opts = [];
      if (!pkgs.some(p => p.category === 'CCP')) opts.push({ label: 'Explore CCP', action: 'view_ccp' });
      opts.push({ label: pkgs.length > 0 ? 'Proceed to Checkout' : 'Skip Packages', action: pkgs.length > 0 ? 'checkout' : 'skip' });
      return opts;
    };

    if (action === 'view_ccp') {
      newMsgs.push({ role: 'user', text: 'Know more about CCP' });
      newMsgs.push({
        role: 'bot',
        text: `Thanks for expressing your interest. Following are the key benefits of CCP.<br /><br />
        • Hydrostatic Lock: Covers engine damage from water entry.<br />
        • Rodent Damage: Protects against rat bite in wiring harnesses.<br />
        • Fuel Adulteration: Guards against contaminated or watered-down fuel.<br />
        • Validity : 1 Years / 12,000KM (Whichever is earlier)<br />
        • Value Pricing: Affordable protection when added to your regular service.<br /><br />
        Would you like to add this package?`,
        options: [{ label: 'Add CCP (₹590)', action: 'add_pkg', category: 'CCP', name: 'with Periodic Service', price: 590 }]
      });
    } else if (action === 'add_pkg') {
      if (!currentPackages.some(p => p.category === payload.category)) {
        currentPackages.push({ category: payload.category, name: payload.name, price: payload.price });
        setPackages(currentPackages);
      }
      newMsgs.push({ role: 'user', text: payload.category === 'CCP' ? 'Select CCP with Periodic Service' : `Select ${payload.category}` });
      newMsgs.push({
        role: 'bot',
        text: `✅ <strong>${payload.category} - ${payload.name}</strong> added to your selection.<br /><br />What would you like to do next?`,
        options: getExploreMenu(currentPackages)
      });
    } else if (action === 'skip') {
      newMsgs.push({ role: 'user', text: 'Skip Packages' });
      newMsgs.push({ role: 'bot', text: 'No problem!' });
      setTimeout(() => setMsgStep(3), 800);
    } else if (action === 'checkout') {
      const pkgSummary = currentPackages.map(p => `${p.category} ${p.name}`).join(', ');
      const totalCost = currentPackages.reduce((sum, p) => sum + p.price, 0);
      newMsgs.push({ role: 'user', text: 'Proceed to Checkout' });
      newMsgs.push({
        role: 'bot',
        text: `You have selected: <strong>${pkgSummary}</strong><br />Total Packages Cost: <strong>₹${totalCost}</strong><br /><br />How would you like to pay?`,
        options: [
          { label: 'Online Payment', action: 'pay_online' },
          { label: 'Pay at Workshop', action: 'pay_workshop' }
        ]
      });
    } else if (action === 'pay_online' || action === 'pay_workshop') {
      setPaymentOption(action === 'pay_online' ? 'Online' : 'Workshop');
      newMsgs.push({ role: 'user', text: action === 'pay_online' ? 'Online Payment' : 'Pay at Workshop' });
      newMsgs.push({
        role: 'bot',
        text: action === 'pay_online' 
          ? `Here is your secure payment link: <a href="#" style="color:#42a5f5">https://msuti.co/pay/1a2b3c</a><br /><br />✅ <strong>Payment Successful!</strong>` 
          : `Noted. The estimates for your selected package will be added to your final workshop bill.`
      });
      setTimeout(() => setMsgStep(3), 1200);
    }

    setCrossSellChat(prev => [...prev, ...newMsgs]);
  };

  const handleVhcAction = (action) => {
    setShowVhcMenu(false);
    setVhcChat(prev => prev.map(msg => ({ ...msg, hideOptions: true })));

    let newMsgs = [];

    if (action === 'view_brakes') {
      newMsgs.push({ role: 'user', text: 'What exactly is the issue with the brakes?' });
      newMsgs.push({ role: 'bot', text: 'Your front brake pads are at <b>1.0mm thickness</b>.<br />• Minimum safe limit: <b>1.5mm</b><br />Replacement recommended immediately.', options: [{ label: 'Back to Menu', action: 'menu' }] });
    } else if (action === 'view_exterior') {
      newMsgs.push({ role: 'user', text: 'What about the exterior dent?' });
      newMsgs.push({ role: 'bot', text: 'There is a <b>minor dent on the bonnet</b>. It is a cosmetic issue.', options: [{ label: 'Back to Menu', action: 'menu' }] });
    } else if (action === 'view_vhc_info') {
      newMsgs.push({ role: 'user', text: 'What is the Vehicle Health Card exactly?' });
      newMsgs.push({ role: 'bot', text: 'The <strong>Vehicle Health Card</strong> is a comprehensive vehicle inspection...', options: [{ label: 'Back to Menu', action: 'menu' }] });
    } else if (action === 'proceed_estimate') {
      setTimeout(() => setMsgStep(5), 800);
    } else if (action === 'menu') {
      newMsgs.push({ role: 'user', text: 'Back to Menu' });
      newMsgs.push({ role: 'bot', text: 'Select an option:', options: [
        { label: 'ℹ️ What is VHC?', action: 'view_vhc_info' },
        { label: '🛑 Issue with Brakes', action: 'view_brakes' },
        { label: '⚠️ Issue with Exterior', action: 'view_exterior' }
      ]});
    }

    setVhcChat(prev => [...prev, ...newMsgs]);
  };

  const handleWaChatSubmit = () => {
    if (!waInputText.trim()) return;
    const text = waInputText.trim().toLowerCase();
    setWaInputText('');

    let newMsgs = [{ role: 'user', text: waInputText }];

    if (text.includes('safe') || text.includes('drive')) {
      setAskedSafety(true);
      newMsgs.push({ role: 'bot', text: 'Your front brake pads are worn beyond the safe limit...', options: askedTime ? [{ label: '➡️ Proceed to Repair Estimate', action: 'proceed_estimate' }] : [] });
    } else if (text.includes('time') || text.includes('hour')) {
      setAskedTime(true);
      newMsgs.push({ role: 'bot', text: 'Below is the estimated repair Time...', options: askedSafety ? [{ label: '➡️ Proceed to Repair Estimate', action: 'proceed_estimate' }] : [] });
    } else {
      newMsgs.push({ role: 'bot', text: 'I am here to assist you...', options: [{ label: 'Back to Menu', action: 'menu' }] });
    }

    setVhcChat(prev => [...prev, ...newMsgs]);
  };

  const handleApprovalDecision = (choice) => {
    setVhcApproval(choice);
    const timer = setTimeout(() => setShowRevertMsg(true), 1500);
    msgTimersRef.current.push(timer);
  };

  const handleManualJobcardClose = () => {
    setIsJobcardClosed(true);
    setMsgStep(6);
    const timer = setTimeout(() => setMsgStep(7), 2500);
    msgTimersRef.current.push(timer);
  };

  const handlePayNow = () => {
    setPaymentPhase('processing');
    setTimeout(() => {
      setPaymentPhase('success');
      setTimeout(() => setMsgStep(8), 1000);
      setTimeout(() => setMsgStep(9), 4500);
      setTimeout(() => setMsgStep(10), 8000);
      setTimeout(() => setMsgStep(11), 11500);
      setTimeout(() => setMsgStep(12), 14500);
      setTimeout(() => setMsgStep(13), 17500);
      setTimeout(() => setMsgStep(14), 19000);
    }, 1500);
  };

  const handleManualMsgNav = (newMsgStep) => {
    msgTimersRef.current.forEach(clearTimeout);
    setMsgStep(newMsgStep);
  };

  const reset = () => {
    msgTimersRef.current.forEach(clearTimeout);
    setMsgStep(0);
    setVhcApproval(null);
    setShowRevertMsg(false);
    setIsJobcardClosed(false);
    setPaymentPhase('pending');
    setCrossSellChat([]);
    setPackages([]);
    setPaymentOption(null);
    setShowInitialMenu(true);
    setVhcChat([]);
    setShowVhcMenu(true);
    setWaInputText('');
    setIsWaTyping(false);
    setAskedSafety(false);
    setAskedTime(false);
  };

  return {
    msgStep, setMsgStep,
    vhcApproval,
    showRevertMsg,
    isJobcardClosed,
    paymentPhase,
    crossSellChat,
    packages,
    paymentOption,
    showInitialMenu,
    vhcChat,
    showVhcMenu,
    waInputText,
    isWaTyping,
    totalAmount,
    getRevisedDeliveryTime,
    getRepairTimeHours,
    getRepairCompleteTime,
    handleCrossSellAction,
    handleVhcAction,
    handleWaChatSubmit,
    handleApprovalDecision,
    handleManualJobcardClose,
    handlePayNow,
    handleManualMsgNav,
    reset
  };
};