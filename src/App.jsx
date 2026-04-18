
import React, { useState, useEffect, useRef } from 'react';
import {
  Bot, Briefcase, Wrench, Headphones, Map,
  ClipboardList, User, Users, Check, ChevronLeft, ChevronRight,
  Signal, Battery, Wifi, MoreVertical, Phone, Video, Sparkles, FileText, Lock
} from 'lucide-react';



export default function App() {
  const [step, setStep] = useState(-1); // NEW
  const [theme, setTheme] = useState(null); // NEW
  const [phase, setPhase] = useState('initial');
  const [msgStep, setMsgStep] = useState(0);

  // State for Cross Sell Flow
  const [crossSellChat, setCrossSellChat] = useState([]);
  const [packages, setPackages] = useState([]);
  const [paymentOption, setPaymentOption] = useState(null);
  const [showInitialMenu, setShowInitialMenu] = useState(true);

  // State for VHC Interactive Flow
  const [vhcChat, setVhcChat] = useState([]);
  const [showVhcMenu, setShowVhcMenu] = useState(true);

  // State for VHC Approval Flow & Payment
  const [vhcApproval, setVhcApproval] = useState(null);
  const [showRevertMsg, setShowRevertMsg] = useState(false);
  const [isJobcardClosed, setIsJobcardClosed] = useState(false);
  const [paymentPhase, setPaymentPhase] = useState('pending'); // pending -> processing -> success

  // State for WhatsApp Typing Simulation & Free Text Logic
  const [waInputText, setWaInputText] = useState('');
  const [isWaTyping, setIsWaTyping] = useState(false);
  const [askedSafety, setAskedSafety] = useState(false);
  const [askedTime, setAskedTime] = useState(false);

  const simulateWaTyping = (text, callback) => {
    setIsWaTyping(true);
    setWaInputText("");
    let i = 0;
    const typeNext = () => {
      if (i < text.length) {
        setWaInputText(text.substring(0, i + 1));
        i++;
        setTimeout(typeNext, 30 + Math.random() * 40);
      } else {
        setTimeout(() => {
          setWaInputText("");
          setIsWaTyping(false);
          callback();
        }, 600);
      }
    };
    typeNext();
  };

  const msgTimersRef = useRef([]);
  const chatEndRef = useRef(null);
  const aiChatEndRef = useRef(null);

  const roles = [
    { name: "AI Agent", icon: Bot, colorStyle: "text-purple-400 border-purple-500/50 bg-purple-500/10" },
    { name: "General Manager", icon: Briefcase, colorStyle: "text-sky-400 border-sky-500/50 bg-sky-500/10" },
    { name: "Workshop Manager", icon: Wrench, colorStyle: "text-sky-400 border-sky-500/50 bg-sky-500/10" },
    { name: "Customer Care", icon: Headphones, colorStyle: "text-sky-400 border-sky-500/50 bg-sky-500/10" },
    { name: "Territory Manager", icon: Map, colorStyle: "text-sky-400 border-sky-500/50 bg-sky-500/10" },
    { name: "Service Advisor", icon: ClipboardList, colorStyle: "text-sky-400 border-sky-500/50 bg-sky-500/10" },
    { name: "Customer", icon: User, colorStyle: "text-amber-400 border-amber-500/50 bg-amber-500/10" },
  ];

  // Total Invoice Calculation
  let approvedVhcCost = 0;
  if (vhcApproval === 'both') approvedVhcCost = 4129; // 2166 + 1963
  else if (vhcApproval === 'brakes_only') approvedVhcCost = 2166;
  else if (vhcApproval === 'bonnet_only') approvedVhcCost = 1963;

  const discountAmount = 1000;
  const totalAmount = 5475 +
    approvedVhcCost +
    (paymentOption === 'Workshop' ? packages.reduce((sum, p) => sum + p.price, 0) : 0) - discountAmount;

  // Dynamic Time Calculations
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

  // Animation Timeline Control
  useEffect(() => {
    if (step === 1) {
      const timers = [
        setTimeout(() => setPhase('enter'), 100),
        setTimeout(() => setPhase('merging'), 2500),
        setTimeout(() => setPhase('merged'), 3500),
        setTimeout(() => {
          setStep(2);
          setPhase('initial');
        }, 5000)
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [step]);

  // Timer for sequential messages on Screen 4
  useEffect(() => {
    if (step === 3) {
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

      const timer1 = setTimeout(() => setMsgStep(prev => Math.max(prev, 1)), 2000); // Appointment Confirm
      const timer2 = setTimeout(() => setMsgStep(prev => Math.max(prev, 2)), 4000); // Cross Sell Opportunity Trigger

      msgTimersRef.current = [timer1, timer2];

      return () => {
        msgTimersRef.current.forEach(clearTimeout);
      };
    } else {
      setMsgStep(0);
      msgTimersRef.current.forEach(clearTimeout);
    }
  }, [step]);

  // Interactive Cross Sell Action Handler
  const handleCrossSellAction = (payload) => {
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
        options: [
          { label: 'Add CCP (₹590)', action: 'add_pkg', category: 'CCP', name: 'with Periodic Service', price: 590 }
        ]
      });
    } else if (action === 'add_pkg') {
      if (!currentPackages.some(p => p.category === payload.category)) {
        currentPackages.push({ category: payload.category, name: payload.name, price: payload.price });
        setPackages(currentPackages);
      }

      let userText = `Select ${payload.category} ${payload.name}`;
      let botText = `✅ <strong>${payload.category} - ${payload.name}</strong> added to your selection.<br /><br />What would you like to do next?`;

      if (payload.category === 'CCP') {
        userText = 'Select CCP with Periodic Service';
        botText = `✅ <strong>CCP with Periodic Service - 1 Year/12,000KM Validity</strong> added to your selection.<br /><br />What would you like to do next?`;
      }

      newMsgs.push({ role: 'user', text: userText });
      newMsgs.push({
        role: 'bot',
        text: botText,
        options: getExploreMenu(currentPackages)
      });
    } else if (action === 'menu') {
      newMsgs.push({ role: 'user', text: 'Back to Menu' });
      newMsgs.push({
        role: 'bot',
        text: 'Select an option to explore:',
        options: getExploreMenu(currentPackages)
      });
    } else if (action === 'skip') {
      newMsgs.push({ role: 'user', text: 'Skip Packages' });
      newMsgs.push({ role: 'bot', text: 'No problem!' });
      resumeFlowFromJobcard();
    } else if (action === 'checkout') {
      const pkgSummary = currentPackages.map(p => `${p.category} ${p.name}`).join(', ');
      const totalCost = currentPackages.reduce((sum, p) => sum + p.price, 0);
      newMsgs.push({ role: 'user', text: 'Proceed to Checkout' });
      newMsgs.push({
        role: 'bot',
        text: `You have selected: <strong>${pkgSummary}</strong><br />Total Packages Cost: <strong>₹${totalCost.toLocaleString()}</strong><br /><br />How would you like to pay?`,
        options: [
          { label: 'Online Payment', action: 'pay_online' },
          { label: 'Pay at Workshop', action: 'pay_workshop' }
        ]
      });
    } else if (action === 'pay_online') {
      const pkgSummary = currentPackages.map(p => `${p.category} ${p.name}`).join(', ');
      setPaymentOption('Online');
      newMsgs.push({ role: 'user', text: 'Online Payment' });
      newMsgs.push({
        role: 'bot',
        text: `Here is your secure payment link: <a href="#" style="color:#42a5f5; text-decoration:underline;">https://msuti.co/pay/1a2b3c</a><br /><br />✅ <strong>Payment Successful!</strong><br />Please visit the workshop for Periodic Service. The CCP Certificate will be shared along with Invoice of Periodic Service.`
      });
      resumeFlowFromJobcard();
    } else if (action === 'pay_workshop') {
      const pkgSummary = currentPackages.map(p => `${p.category} ${p.name}`).join(', ');
      setPaymentOption('Workshop');
      newMsgs.push({ role: 'user', text: 'Pay at Workshop' });
      newMsgs.push({
        role: 'bot',
        text: `Noted. The estimates for your selected package (${pkgSummary}) will be added to your final workshop bill.`
      });
      resumeFlowFromJobcard();
    }

    setCrossSellChat(prev => [...prev, ...newMsgs]);
  };

  const resumeFlowFromJobcard = () => {
    const t1 = setTimeout(() => setMsgStep(prev => Math.max(prev, 3)), 2500); // Jobcard Opening
    const t2 = setTimeout(() => setMsgStep(prev => Math.max(prev, 4)), 5500); // VHC Interactive Setup
    msgTimersRef.current.push(t1, t2);
  };

  // Interactive VHC Action Handler
  const handleVhcAction = (action) => {
    setShowVhcMenu(false);
    setVhcChat(prev => prev.map(msg => ({ ...msg, hideOptions: true })));
    let newMsgs = [];

    const getVhcMenu = () => {
      const menu = [
        { label: 'ℹ️ What is VHC?', action: 'view_vhc_info' },
        { label: '🛑 Issue with Brakes', action: 'view_brakes' },
        { label: '⚠️ Issue with Exterior', action: 'view_exterior' }
      ];
      if (askedSafety && askedTime) {
        menu.push({ label: '➡️ Proceed to Repair Estimate', action: 'proceed_estimate' });
      }
      return menu;
    };

    if (action === 'view_brakes') {
      newMsgs.push({ role: 'user', text: 'What exactly is the issue with the brakes?' });
      newMsgs.push({
        role: 'bot',
        text: 'Your front brake pads are at <b>1.0mm thickness</b>.<br />• Minimum safe limit: <b>1.5mm</b><br />• Replacement recommended immediately for safety.',
        options: [{ label: 'Back to Menu', action: 'menu' }]
      });
    } else if (action === 'view_exterior') {
      newMsgs.push({ role: 'user', text: 'What about the exterior dent?' });
      newMsgs.push({
        role: 'bot',
        text: 'There is a <b>minor dent on the bonnet</b>. It is a cosmetic issue and does not affect the safety or performance of the vehicle.<br/><br/>However, with our Compact Paint Booth, we can easily fix the dent in 2 hours.',
        options: [{ label: 'Back to Menu', action: 'menu' }]
      });
    } else if (action === 'view_vhc_info') {
      newMsgs.push({ role: 'user', text: 'What is the Vehicle Health Card exactly?' });
      newMsgs.push({
        role: 'bot',
        text: 'The <strong>Vehicle Health Card</strong> is a comprehensive vehicle inspection done by the workshop.<br/><br/>It covers:<br/>💻 <strong>Critical Vehicle Systems:</strong> Control Modules (ECM, BCM, Power Steering, etc.) via Diagnostic Tool.<br/>⚙️ <strong>Critical Components:</strong> Engine, Brakes, Electricals, AC, Suspension, Clutch, Steering & Wheels.<br/>🔍 <strong>Exterior Assessment</strong><br/><br/>Overall, more than <strong style="color:#4ade80">60 detailed checkpoints</strong> are summarized in one easy-to-understand report, showing what\'s working well ✅ and what needs to be repaired soon ⚠️.<br/><br/><i>The Vehicle Health Card helps you stay informed & be confident about your vehicle\'s performance!</i> 🚗✨',
        options: [{ label: 'Back to Menu', action: 'menu' }]
      });
    } else if (action === 'menu') {
      newMsgs.push({ role: 'user', text: 'Back to Menu' });
      newMsgs.push({
        role: 'bot',
        text: 'Select an option to explore your report:',
        options: getVhcMenu()
      });
    } else if (action === 'proceed_estimate') {
      newMsgs.push({ role: 'user', text: 'Okay, let\'s fix the brakes and dent for now. Show the estimate.' });

      const t = setTimeout(() => setMsgStep(5), 1000); // Proceed to Repair Estimate
      msgTimersRef.current.push(t);
    }

    setVhcChat(prev => [...prev, ...newMsgs]);
  };

  // Handler for WhatsApp Free Text Input during VHC
  const handleWaChatSubmit = () => {
    if (!waInputText.trim()) return;
    const text = waInputText.trim();
    const lower = text.toLowerCase();
    setWaInputText('');

    let newMsgs = [{ role: 'user', text }];
    let isSafetyNow = lower.includes('safe') || lower.includes('drive') || lower.includes('condition');
    let isTimeNow = lower.includes('time') || lower.includes('long') || lower.includes('hour');

    setVhcChat(prev => prev.map(msg => ({ ...msg, hideOptions: true })));

    if (isSafetyNow) {
      setAskedSafety(true);
      const showProceed = askedTime;
      newMsgs.push({
        role: 'bot',
        text: 'Your front brake Pads are worn beyond the safe limit of 1.5mm and the current Brake pad thickness is 1 mm.<br/><br/>It will impact:<br/>1. Braking effectiveness and may impact your safety during driving.<br/>2. Worn out Brake pads will also impact the Brake Discs and may lead to further consequential damages.<br/><br/>Hence it is highly recommended to get the Front Pad set replaced for safe driving of your car.',
        options: showProceed ? [{ label: '➡️ Proceed to Repair Estimate', action: 'proceed_estimate' }] : []
      });
    } else if (isTimeNow) {
      setAskedTime(true);
      const showProceed = askedSafety;
      newMsgs.push({
        role: 'bot',
        text: 'Below is the estimated repair Time:<br/>• Front Brake Pad Set: <strong>0.5 Hours</strong><br/>• Bonnet Dent Repair: <strong>2.0 Hours</strong><br/>• Both Repairs: <strong>2.5 Hours</strong><br/><br/>Your estimated delivery time will be updated accordingly once approved.',
        options: showProceed ? [{ label: '➡️ Proceed to Repair Estimate', action: 'proceed_estimate' }] : []
      });
    } else {
      newMsgs.push({
        role: 'bot',
        text: 'I am here to assist you. You can ask about vehicle safety, repair time, or use the menu options above.',
        options: [{ label: 'Back to Menu', action: 'menu' }]
      });
    }

    setVhcChat(prev => [...prev, ...newMsgs]);
  };

  const handleApprovalDecision = (choice) => {
    setVhcApproval(choice);
    const revertTimer = setTimeout(() => setShowRevertMsg(true), 1500);
    msgTimersRef.current.push(revertTimer);
  };

  const handleManualJobcardClose = () => {
    setIsJobcardClosed(true);
    setMsgStep(6); // System Repair Complete Message
    const billingTimer = setTimeout(() => setMsgStep(7), 2500); // Trigger Interactive Invoice
    msgTimersRef.current.push(billingTimer);
  };

  const handlePayNow = () => {
    setPaymentPhase('processing');
    setTimeout(() => {
      setPaymentPhase('success');
      setTimeout(() => {
        setMsgStep(8); // Show Payment Success System Messages
        setTimeout(() => {
          setMsgStep(9); // Final Docs
          setTimeout(() => {
            setMsgStep(10); // Thank you
            setTimeout(() => {
              setMsgStep(11); // Follow Up Header & Kara
              setTimeout(() => {
                setMsgStep(12); // Customer Reply
                setTimeout(() => {
                  setMsgStep(13); // Thank You for Experience
                  setTimeout(() => {
                    setMsgStep(14); // Archived
                  }, 1500);
                }, 1500);
              }, 3000);
            }, 2500);
          }, 3500);
        }, 3500);
      }, 1000);
    }, 1500);
  };

  const handleManualMsgNav = (newMsgStep) => {
    msgTimersRef.current.forEach(clearTimeout);
    setMsgStep(newMsgStep);
  };

  // Auto-scroll when new messages appear
  useEffect(() => {
    if (step === 3) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [msgStep, step, vhcApproval, showRevertMsg, isJobcardClosed, crossSellChat, vhcChat, paymentPhase]);

  // AI Chatbot State & Logic
  const initialAiMsg = {
    role: 'bot',
    text: `👋 Hi! I'm your <strong>Vehicle Health Assistant</strong>.<br /><br />I've analyzed your <strong>NEW BALENO</strong> (HR26XX2675) report from Prem Motors Pvt. Ltd. Here's a quick summary:<br /><br />⚠️ <strong style="color:#ef4444">Brake system needs immediate attention!</strong> Pads and discs are below safe limits. (₹2,166 est.)<br />⚠️ <strong style="color:#d97706">1 exterior damage area</strong> (Bonnet) noted (₹1,963 est.)<br />✅ <strong style="color:#16a34a">Engine, Electricals & Tyres</strong> are in great shape.<br /><br />What would you like to know more about?`,
    quickActions: [
      { label: '💎 Packages Info', response: `I see you are interested in our packages! The <strong>Customer Convenience Package (CCP)</strong> is highly recommended for Gurgaon monsoons, protecting against water, rodent, and adulterated fuel damage. Validity : 1 Years / 12,000KM (Whichever is earlier) at just ₹590.<br /><br />Your Service Advisor can give you exact details for your vehicle model.` },
      { label: '🛑 Brake status', response: `⚠️ <strong style="color:#ef4444">CRITICAL: Your brake system requires immediate action!</strong><br /><br /><strong>Front Brakes:</strong><br />• Pads: 1.0 mm (Min safe is 1.5mm)<br />• Discs: 17.0 mm (Min safe is 18.0mm)<br /><br /><strong>Rear Brakes:</strong><br />• Shoes: 1.0 mm (Min safe is 1.0mm - critically low)<br /><br />🛑 It is highly recommended to replace front pads, front discs, and rear shoes immediately for your safety.<br /><br />💰 <strong>Estimated brake repair: ₹2,166</strong>` },
      { label: '💥 Damage details', response: `Your car has <strong style="color:#d97706">1 exterior damage area</strong>:<br /><br />💥 <strong>Bonnet</strong> — 1 Minor Dent<br /><br />💰 <strong>Estimated repair: ₹1,963</strong> (taxes extra)<br /><br />This is a cosmetic damage and doesn't affect driving safety.` },
      { label: '🛞 Tyre health', response: `Your tyre health is <strong style="color:#16a34a">great</strong>! 🎉<br /><br />🛞 Front Left: <strong>7.0 mm</strong> (range: 1.6-8 mm)<br />🛞 Front Right: <strong>7.0 mm</strong><br />🛞 Rear Right: <strong>7.0 mm</strong><br />🛞 Rear Left: <strong>7.0 mm</strong><br />🛞 Spare: <strong>7.0 mm</strong><br /><br />All tyres have even wear and plenty of life left.` },
      { label: '📅 Next service?', response: `Your car just had its <strong>Periodic Service</strong> at 10,000 km.<br /><br />📅 <strong>Next service due:</strong> 20,000 km or in 12 months.<br /><br />💡 Ensure you get your brakes fixed immediately, independent of your next scheduled service!` },
      { label: '📋 Overall summary', response: `<strong>Overall Health Score: 70% 🟠</strong><br /><br />⚠️ <strong>Safety Alert:</strong> Brakes require immediate replacement (₹2,166 est.)<br />⚠️ <strong>Cosmetic:</strong> Bonnet dent (₹1,963 est.)<br />✅ <strong>Engine, Tyres, Suspension:</strong> All passed inspection.<br /><br />Please prioritize the brake repairs!` }
    ]
  };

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
    if (isAiTyping) return;
    const text = chatInput.trim();
    if (!text) return;

    setChatInput('');
    setAiMsgs(prev => [...prev, { role: 'user', text }]);
    setIsAiTyping(true);

    const lower = text.toLowerCase();
    let responseText = '';

    if (lower.includes('damage') || lower.includes('dent') || lower.includes('scratch')) {
      responseText = initialAiMsg.quickActions[2].response;
    } else if (lower.includes('tyre') || lower.includes('tire') || lower.includes('tread')) {
      responseText = initialAiMsg.quickActions[3].response;
    } else if (lower.includes('brake') || lower.includes('pad') || lower.includes('disc')) {
      responseText = initialAiMsg.quickActions[1].response;
    } else if (lower.includes('service') || lower.includes('next') || lower.includes('maintenance')) {
      responseText = initialAiMsg.quickActions[4].response;
    } else if (lower.includes('battery') || lower.includes('volt')) {
      responseText = `🔋 <strong>Battery Voltage: 12V</strong><br /><br />Your 12V reading is perfectly normal. No action required.`;
    } else if (lower.includes('warranty') || lower.includes('ew') || lower.includes('ccp') || lower.includes('smp') || lower.includes('package')) {
      responseText = initialAiMsg.quickActions[0].response;
    } else if (lower.includes('engine') || lower.includes('oil')) {
      responseText = `Your engine passed all checks! ✅<br /><br />• Water pump belt: No wear<br />• Coolant: Normal<br />• Engine oil: Replaced<br />• Cooling system: Intact<br />• Engine Mounting: Good<br /><br />Engine running great at 10,000 km.`;
    } else if (lower.includes('cost') || lower.includes('price') || lower.includes('repair')) {
      responseText = `Total estimated repair: <strong style="color:#d97706">₹4,129</strong> (taxes additional).<br /><br />• Front Brake Pad Set: ₹2,166<br />• Bonnet Dent Repair: ₹1,963<br /><br />💡 Your Service Advisor (SACHIN KUMAR) can provide the final exact quote.`;
    } else if (lower.includes('overall') || lower.includes('summary') || lower.includes('health')) {
      responseText = initialAiMsg.quickActions[5].response;
    } else {
      responseText = `I can help you understand your VHC report or available packages! Try asking about:<br /><br />• 🛑 Brake health (Important!)<br />• 💎 Warranty & CCP Upgrades<br />• 💥 Exterior damages & costs<br />• 🛞 Tyre condition<br />• 📅 Next service schedule<br />• 📋 Overall summary`;
    }

    setTimeout(() => {
      setIsAiTyping(false);
      setAiMsgs(prev => [...prev, { role: 'bot', text: responseText }]);
    }, 1200);
  };

  useEffect(() => {
    if (step === 4) {
      aiChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMsgs, isAiTyping, step]);

  const getTransform = (i, currentPhase) => {
    const radius = 125;
    const angle = (i * 2 * Math.PI) / roles.length - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    switch (currentPhase) {
      case 'initial': return `translate(${x}px, ${y}px) scale(0)`;
      case 'enter': return `translate(${x}px, ${y}px) scale(1)`;
      case 'merging': return `translate(0px, 0px) scale(0.5)`;
      case 'merged': return `translate(0px, 0px) scale(0)`;
      default: return '';
    }
  };

  const restartSimulation = () => {
    setStep(0);
    setPhase('initial');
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
    setAiMsgs([initialAiMsg]);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-start font-sans
        ${theme === 'light'
          ? 'bg-gray-100 text-black'
          : theme === 'fullLight'
            ? 'bg-gray-200 text-black'
            : 'bg-neutral-950 text-white'
        }`}
    >

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes zoomIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-in { animation-fill-mode: both; }
        .fade-in { animation-name: fadeIn; }
        .slide-in-from-bottom-full { animation-name: slideUp; }
        .slide-in-from-bottom-2 { animation-name: slideUp; }
        .zoom-in-95 { animation-name: zoomIn; }
      `}</style>

      <div className="relative group w-full">
        <div
          className={`w-full mx-auto landscape:max-w-[360px] min-h-screen overflow-hidden 
            ${theme === 'light'
              ? 'bg-white text-black'
              : theme === 'fullLight'
                ? 'bg-gray-200 text-black'
                : 'bg-[#0b141a] text-white'
            }
            `}
        >
          {/* <div className="h-7 w-full flex items-center justify-between px-5 text-[11px] text-white font-medium z-50 pt-1 bg-transparent absolute top-0 left-0 right-0 pointer-events-none">
            <span>6:06</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div> */}

          <div className="flex-1 relative flex flex-col  min-h-screen ">
            <div className="bg-[#1f2c34] flex items-center px-3 py-2.5 text-white shadow-sm z-10 border-b border-neutral-800">
              <button className="text-neutral-300 mr-2"><ChevronLeft className="w-6 h-6" /></button>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 relative shrink-0">
                <span className="text-blue-900 text-[7px] font-black leading-tight text-center tracking-tighter">MARUTI<br />SUZUKI</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-[15px] flex items-center gap-1.5 leading-tight">
                  Maruti Suzuki
                  <div className="w-3.5 h-3.5 bg-[#25D366] rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </div>
                </div>
                <div className="text-[12px] text-neutral-400 leading-tight mt-0.5">Business Account</div>
              </div>
              <MoreVertical className="w-5 h-5 text-neutral-300" />
            </div>

            {step === -1 && (
              <div className="flex-1 flex flex-col items-center justify-center px-6">

                <h1 className="text-2xl font-bold mb-8">Choose Theme</h1>

                <div className="flex gap-6">

                  <button
                    onClick={() => {
                      setTheme('light');
                      setStep(0);
                    }}
                    className="bg-white text-black px-6 py-3 rounded-xl font-semibold shadow-lg"
                  >
                    ☀️ Light Mode
                  </button>

                  <button
                    onClick={() => {
                      setTheme('dark');
                      setStep(0);
                    }}
                    className="bg-black text-white px-6 py-3 rounded-xl border border-white font-semibold shadow-lg"
                  >
                    🌙 Dark Mode
                  </button>

                  <button
                    onClick={() => {
                      setTheme('fullLight');
                      setStep(0);
                    }}
                    className="bg-gray-200 text-black px-6 py-3 rounded-xl font-semibold shadow-lg"
                  >
                    📱 Full Light (WhatsApp)
                  </button>

                </div>
              </div>
            )}

            {/* SCREEN 0: Initial Booking Flow */}
            {step === 0 && (
              <div className="flex-1 flex flex-col relative animate-in fade-in duration-300">


                <div className="flex-1 p-4 overflow-y-auto bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center relative pb-[300px]">
                  <div
                    className={`absolute inset-0 z-0 pointer-events-none ${theme === 'light' ? 'bg-white/95' : 'bg-[#0b141a]/95'
                      }`}
                  ></div>

                  <div className="bg-[#202c33] text-[#e9edef] p-2.5 rounded-lg rounded-tl-none text-[14.5px] w-[85%] shadow-sm relative z-10 mb-4 leading-snug">
                    <div className="text-blue-400 font-medium text-[12px] mb-1">Maruti Suzuki</div>
                    <p>Please select your car for servicing.</p>
                    <p>1. HR26XX2675 (NEW BALENO)</p>
                    <div className="text-right text-[10px] text-neutral-400 mt-1 absolute bottom-1.5 right-2.5">6:19 PM</div>
                  </div>

                  <div className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px]">
                    <p>Option 1</p>
                    <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">6:20 PM <Check className="w-3 h-3" /></div>
                  </div>

                  <div className="bg-[#202c33] text-[#e9edef] p-2.5 rounded-lg rounded-tl-none text-[14.5px] w-[85%] shadow-sm relative z-10 mb-4 leading-snug">
                    <div className="text-blue-400 font-medium text-[12px] mb-1">Maruti Suzuki</div>
                    <p className="mb-4">Would you like to continue with PREM MOTORS PVT. LTD., GURGAON for car servicing?</p>
                    <div className="flex gap-2 border-t border-neutral-700/50 pt-2 -mx-1 px-1">
                      <div className="flex-1 bg-transparent border border-[#25D366] text-[#25D366] text-center py-1.5 rounded text-sm font-medium">Yes</div>
                      <div className="flex-1 bg-transparent border border-neutral-600 text-neutral-300 text-center py-1.5 rounded text-sm font-medium">No</div>
                    </div>
                    <div className="text-right text-[10px] text-neutral-400 mt-1 absolute bottom-11 right-2.5 bg-[#202c33] pl-1">6:20 PM</div>
                  </div>

                  <div className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px]">
                    <p>Yes</p>
                    <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">6:20 PM <Check className="w-3 h-3" /></div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-[#1f2c34] rounded-t-[24px] shadow-[0_-10px_40px_rgba(0,0,0,0.6)] z-20 flex flex-col px-5 pt-5 pb-6 border-t border-neutral-700/50 animate-in slide-in-from-bottom-full duration-500 delay-300 fill-mode-both">
                  <div className="flex justify-between items-center mb-6">
                    <button className="text-neutral-400 hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                    <span className="text-white text-[17px] font-medium tracking-wide">Book an Appointment</span>
                    <MoreVertical className="w-5 h-5 text-neutral-400" />
                  </div>

                  <div className="mb-5 relative">
                    <label className="text-neutral-400 text-xs font-medium mb-1 block">Date</label>
                    <div className="border-b-[1.5px] border-neutral-500 pb-1.5 text-white text-[15px] tracking-wide">05-May-26</div>
                  </div>

                  <div className="mb-6 relative">
                    <label className="text-neutral-400 text-xs font-medium mb-1 block">Time</label>
                    <div className="border-b-[1.5px] border-[#25D366] pb-1.5 text-white text-[15px] tracking-wide">10:00 AM</div>
                    <div className="absolute right-0 bottom-2 w-5 h-5 rounded-full border-[3px] border-[#f5a623] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-[#f5a623] rounded-full"></div>
                    </div>
                  </div>

                  <button onClick={() => setStep(1)} className="w-full bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-3.5 rounded-full transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
                    Send
                  </button>
                </div>
              </div>
            )}

            {/* SCREENS 1 & 2: The Animation (Entrance & Merging) */}
            {step === 1 && (
              <div className="flex-1 flex flex-col items-center justify-center relative bg-[#0b141a]">
                <div className="absolute top-10 text-center text-emerald-400 font-medium tracking-wide animate-pulse text-sm">
                  {phase === 'enter' ? 'Assembling Stakeholders...' : phase === 'merging' ? 'Creating Group...' : ''}
                </div>

                <div className="relative w-full h-full flex items-center justify-center">
                  <div className={`absolute transition-all duration-700 ease-out z-20 ${phase === 'merged' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                    <div className="w-24 h-24 bg-[#25D366] rounded-full flex flex-col items-center justify-center shadow-[0_0_40px_rgba(37,211,102,0.3)]">
                      <Users className="text-white w-10 h-10 mb-1" />
                    </div>
                    <div className="text-white text-center mt-4 font-semibold text-sm animate-in slide-in-from-bottom-2 duration-500 delay-300">
                      Group Created
                    </div>
                  </div>

                  {roles.map((role, i) => (
                    <div key={role.name}
                      className="absolute flex flex-col items-center w-24 transition-all duration-1000 ease-in-out"
                      style={{
                        transform: getTransform(i, phase),
                        opacity: phase === 'initial' || phase === 'merged' ? 0 : 1,
                      }}>
                      <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center shadow-lg z-10 relative ${role.colorStyle}`}>
                        <role.icon className="w-7 h-7" />
                      </div>
                      <span className="text-[10px] text-center mt-2 font-medium text-neutral-300 leading-tight">
                        {role.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SCREEN 3: Confirmation & Proceed */}
            {step === 2 && (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center bg-[#0b141a] animate-in fade-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-[#25D366]/20 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-10 h-10 text-[#25D366]" />
                </div>
                <h2 className="text-white text-xl font-semibold mb-10 leading-snug">
                  7 Stakeholders joined the Whatsapp Group
                </h2>
                <button
                  onClick={() => setStep(3)}
                  className="w-[200px] bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-3 rounded-3xl transition-all shadow-lg text-md uppercase tracking-wider"
                >
                  Proceed
                </button>
              </div>
            )}

            {/* SCREEN 4: WhatsApp Group UI */}
            {step === 3 && (
              <div className="flex-1 flex flex-col bg-[#0b141a] animate-in slide-in-from-right duration-300">

                {/* WhatsApp Header */}
                {/* <div className="bg-[#1f2c34] flex items-center px-2 py-3 text-white shadow-sm z-10">
                  <button className="flex items-center gap-0.5 text-neutral-300 mr-2 rounded-full hover:bg-white/10 pr-1 transition-colors" onClick={() => setStep(2)}>
                    <ChevronLeft className="w-6 h-6" />
                    <div className="bg-[#2a3942] rounded-full px-2 py-0.5 text-sm font-medium">78</div>
                  </button>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 relative shrink-0">
                    <span className="text-blue-900 text-[7px] font-black leading-tight text-center tracking-tighter">MARUTI<br />SUZUKI</span>
                    <div className="absolute -bottom-0.5 -right-0.5 bg-neutral-600 rounded-full p-[2px] border-[1.5px] border-[#1f2c34]">
                      <ChevronLeft className="w-2.5 h-2.5 text-white transform -rotate-90" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[15px] truncate">Maruti Suzuki Service</div>
                    <div className="text-[11px] text-neutral-400 truncate">AI Agent, Arjun, GM, +4 more</div>
                  </div>
                  <div className="flex items-center gap-4 text-neutral-300 ml-2">
                    <Video className="w-5 h-5" />
                    <Phone className="w-4 h-4" />
                    <MoreVertical className="w-5 h-5" />
                  </div>
                </div> */}

                {/* WhatsApp Chat Area */}
                <div className="flex-1 p-4 overflow-y-auto bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center relative">
                  <div
                    className={`absolute inset-0 z-0 pointer-events-none ${theme === 'light' ? 'bg-white/95' : 'bg-[#0b141a]/95'
                      }`}
                  ></div>

                  <div className="flex justify-center mb-4 relative z-10">
                    <span className="bg-[#182229] text-neutral-400 text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">
                      04-May-26
                    </span>
                  </div>

                  {/* 1. Welcome Message */}
                  <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug">
                    <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">WELCOME MESSAGE</div>
                    <p className="mb-3 mt-1">Dear Arjun,</p>
                    <p className="mb-3">
                      To ensure smooth communication and real-time updates, we have created a dedicated WhatsApp group for your vehicle HR26XX2675. Please feel free to share your queries here for instant support.
                    </p>
                    <p className="pb-3 font-medium text-[#e9edef]">
                      Team Maruti Suzuki
                    </p>
                    <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">
                      12:30 PM
                    </div>
                  </div>

                  {/* 2. Appointment Confirmed */}
                  {msgStep >= 1 && (
                    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">APPOINTMENT CONFIRMATION</div>
                      <p className="mb-3 mt-1">Dear Arjun,</p>
                      <p className="mb-3">
                        Your service appointment for vehicle HR26XX2675 is confirmed for 05-May-26 10:00 AM.
                      </p>
                      <ul className="list-disc pl-5 mb-4 space-y-1 text-[#e9edef]">
                        <li>Service Type: Periodic Service</li>
                        <li>Service Advisor: SACHIN KUMAR</li>
                        <li>Workshop Name: PREM MOTORS PVT. LTD.</li>
                        <li>Workshop Location: GURGAON</li>
                      </ul>
                      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">
                        12:36 PM
                      </div>
                    </div>
                  )}

                  {/* 3. Cross Sell Opportunity */}
                  {msgStep >= 2 && (
                    <>
                      {showInitialMenu && (
                        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                          <div className="font-bold text-[#4ade80] text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4" /> ASSURANCE PACKAGES
                          </div>
                          <p className="mb-2 mt-1 text-[#e9edef]">Dear Arjun,</p>
                          <p className="mb-3 text-[13.5px]">Don't let Gurgaon’s monsoon rains stall your plans. Secure your drive with the <strong>Customer Convenience Package (CCP)</strong>—a shield against hydrostatic lock, adulterated fuel, and wiring damage, available now at an attractive price of Rs.590.</p>

                          <div className="flex flex-col gap-2 mt-3 pt-2 border-t border-neutral-700/50 mb-4">
                            <button onClick={() => handleCrossSellAction('view_ccp')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10 transition-colors">ℹ️ Know more about CCP</button>
                            <button onClick={() => handleCrossSellAction({ action: 'add_pkg', category: 'CCP', name: 'with Periodic Service', price: 590 })} className="w-full bg-[#4ade80] text-neutral-900 text-center px-3 py-2 rounded-lg text-[13.5px] font-bold hover:bg-[#3bca6b] transition-colors shadow-sm">➕ Add CCP (₹590)</button>
                            {/* <button onClick={() => handleCrossSellAction('skip')} className="w-full bg-transparent border border-neutral-500 text-neutral-300 text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-neutral-600/20 transition-colors mt-1">Skip Packages</button> */}
                          </div>
                          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">12:45 PM</div>
                        </div>
                      )}

                      {/* Interactive Segmented Cross Sell Chat Rendering */}
                      {crossSellChat.map((msg, i) => (
                        msg.role === 'user' ? (
                          <div key={i} className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px] animate-in fade-in duration-300">
                            <p>{msg.text}</p>
                            <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">12:46 PM <Check className="w-3 h-3" /></div>
                          </div>
                        ) : (
                          <div key={i} className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                            {/* <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">
                              <Bot className="w-4 h-4 text-blue-400" /> SYSTEM RESPONSE
                            </div> */}
                            <div dangerouslySetInnerHTML={{ __html: msg.text }} className="mb-2 text-[13.5px]" />
                            {msg.options && !msg.hideOptions && (
                              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-neutral-700/50">
                                {msg.options.map(opt => (
                                  <button key={opt.label} onClick={() => handleCrossSellAction(opt)} className={`flex-1 bg-transparent border text-center py-2 px-2 rounded-lg text-[13px] font-semibold transition-colors ${opt.action === 'skip' || opt.action === 'menu' ? 'border-neutral-500 text-neutral-300 hover:bg-neutral-600/20' : 'border-[#42a5f5] text-[#42a5f5] hover:bg-[#42a5f5]/10'}`}>{opt.label}</button>
                                ))}
                              </div>
                            )}
                            <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">12:47 PM</div>
                          </div>
                        )
                      ))}
                    </>
                  )}

                  {/* 4. Jobcard Opening Setup & Headers */}
                  {msgStep >= 3 && (
                    <>
                      <div className="flex justify-center mb-4 relative z-10 animate-in fade-in duration-500 mt-2">
                        <span className="bg-[#182229] text-[#4ade80] text-[11px] px-3 py-1.5 rounded-lg shadow-sm font-bold uppercase tracking-wider border border-[#4ade80]/30 flex items-center gap-1.5">
                          📍 VEHICLE ARRIVAL AT WORKSHOP
                        </span>
                      </div>
                      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">JOBCARD OPENING</div>
                        <p className="mb-3 mt-1">Dear Arjun,</p>
                        <p className="mb-3">
                          Your Job Card for vehicle HR26XX2675 has been opened.
                        </p>
                        <ul className="list-disc pl-5 mb-4 space-y-1 text-[#e9edef]">
                          <li>Job Card No.: JC25003579</li>
                          <li>Service Type: Periodic Service</li>
                          <li className="font-medium text-white">Estimated Service Cost: ₹5,475</li>
                          <li>Estimated Delivery: 05-May-26 02:00 PM</li>
                          <li>Service Advisor: SACHIN KUMAR</li>
                          {packages.length > 0 && (
                            <li className="text-[#4ade80] font-medium mt-1 pt-1 border-t border-neutral-700/50">
                              CCP Assurance Package Estimate: ₹{packages.reduce((sum, p) => sum + p.price, 0).toLocaleString()}
                            </li>
                          )}
                        </ul>
                        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">
                          10:00 AM
                        </div>
                      </div>
                    </>
                  )}

                  {/* 5. VHC Interactive Segmented Chat */}
                  {msgStep >= 4 && (
                    <>
                      {showVhcMenu && (
                        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">VEHICLE HEALTH CARD</div>
                          <p className="mb-3 mt-1">Dear Arjun,<br />A Quick Update!!<br />Know more about your Vehicle Health observed during the Vehicle inspection.</p>

                          <p className="mb-2">Here's a quick summary:</p>
                          <div className="text-[13.5px] space-y-2 mb-4 bg-[#182229] p-2.5 rounded border border-neutral-700/50">
                            <div className="leading-tight">✅ <b>Engine, Electrical, Air Conditioner, Suspension, Clutch & Transmission, Steering, Wheel & Tyres</b> — <span className="text-[#4ade80]">Checked & Found Ok</span></div>
                            <div className="leading-tight">⚠️ <b>Exterior Damage</b> — <span className="text-[#f5a623]">Requires Future Attention</span></div>
                            <div className="leading-tight">🛑 <b>Brakes</b> — <span className="text-[#ef4444]">Needs Immediate Attention</span></div>
                          </div>

                          <p className="mb-3 text-[13.5px]">Would you like details on any of these before proceeding?</p>

                          <div className="flex flex-col gap-2 pt-2 border-t border-neutral-700/50">
                            <button onClick={() => handleVhcAction('view_vhc_info')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10 transition-colors">ℹ️ What is VHC?</button>
                            <button onClick={() => handleVhcAction('view_brakes')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10 transition-colors">🛑 Issue with Brakes</button>
                            <button onClick={() => handleVhcAction('view_exterior')} className="w-full bg-transparent border border-[#42a5f5] text-[#42a5f5] text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold hover:bg-[#42a5f5]/10 transition-colors">⚠️ Issue with Exterior</button>
                          </div>
                          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:00 PM</div>
                        </div>
                      )}

                      {/* Interactive VHC Chat Rendering */}
                      {vhcChat.map((msg, i) => (
                        msg.role === 'user' ? (
                          <div key={i} className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px] animate-in fade-in duration-300">
                            <p>{msg.text}</p>
                            <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">02:01 PM <Check className="w-3 h-3" /></div>
                          </div>
                        ) : (
                          <div key={i} className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                            {/* <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">
                              <Bot className="w-4 h-4 text-blue-400" /> SYSTEM RESPONSE
                            </div> */}
                            <div dangerouslySetInnerHTML={{ __html: msg.text }} className="mb-2 text-[13.5px]" />
                            {msg.options && !msg.hideOptions && (
                              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-neutral-700/50">
                                {msg.options.map(opt => (
                                  <button key={opt.label} onClick={() => handleVhcAction(opt.action)} className={`flex-1 bg-transparent border text-center py-2 px-2 rounded-lg text-[13px] font-semibold transition-colors ${opt.action === 'menu' ? 'border-neutral-500 text-neutral-300 hover:bg-neutral-600/20' : 'border-[#42a5f5] text-[#42a5f5] hover:bg-[#42a5f5]/10'}`}>{opt.label}</button>
                                ))}
                              </div>
                            )}
                            <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:02 PM</div>
                          </div>
                        )
                      ))}
                    </>
                  )}

                  {/* 6. Repair Estimate & Approval Request */}
                  {msgStep >= 5 && (
                    <>
                      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[90%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">REPAIR ESTIMATE & APPROVAL</div>
                        <p className="mb-3 mt-1">Dear Arjun,</p>
                        <p className="mb-3">Based on the VHC inspection, the following issues require your attention:</p>
                        <ul className="mb-4 space-y-2 text-[14px]">
                          <li className="flex justify-between items-start">
                            <span><strong className="text-[#ef4444]">🛑 Front Brake Pad Set (CRITICAL):</strong><br /><span className="text-neutral-400 text-xs">Pads severely worn out</span></span>
                            <span className="font-medium">₹2,166</span>
                          </li>
                          <li className="flex justify-between items-start border-t border-neutral-700/50 pt-2">
                            <span><strong>💥 Bonnet Repair:</strong><br /><span className="text-neutral-400 text-xs">Minor dent removal & paint</span><br /><i className="text-blue-300 text-[11px] leading-tight block mt-1">Quick Repair of Dent/Damage/Scratch in Bodyshop using Compact Paint Booth</i></span>
                            <span className="font-medium">₹1,963</span>
                          </li>
                          <li className="flex justify-between items-center border-t border-neutral-600 pt-2 font-bold text-white">
                            <span>Total Recommended:</span>
                            <span className="text-[#f5a623]">₹4,129</span>
                          </li>
                        </ul>
                        <div className="pt-3 border-t border-neutral-700/50 pb-2">
                          <p className="mb-3 text-neutral-300 text-[13px] leading-tight">Do you approve proceeding with these repairs?</p>
                          {vhcApproval === null ? (
                            <div className="flex flex-col gap-2">
                              <button onClick={() => handleApprovalDecision('both')} className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center py-2 rounded-lg text-sm font-semibold hover:bg-[#25D366]/10 transition-colors">Approve Both (₹4,129)</button>
                              <div className="flex gap-2">
                                <button onClick={() => handleApprovalDecision('brakes_only')} className="flex-1 bg-transparent border border-blue-400 text-blue-400 text-center py-2 rounded-lg text-[13px] font-semibold hover:bg-blue-400/10 transition-colors">Brakes Only (₹2,166)</button>
                                <button onClick={() => handleApprovalDecision('bonnet_only')} className="flex-1 bg-transparent border border-blue-400 text-blue-400 text-center py-2 rounded-lg text-[13px] font-semibold hover:bg-blue-400/10 transition-colors">Bonnet Only (₹1,963)</button>
                              </div>
                              <button onClick={() => handleApprovalDecision('none')} className="w-full bg-transparent border border-neutral-500 text-neutral-300 text-center py-2 rounded-lg text-sm font-semibold hover:bg-neutral-600/20 transition-colors">Skip All</button>
                            </div>
                          ) : (
                            <div className="bg-[#182229] p-2 rounded text-center text-[13px] border border-neutral-700/50">
                              {vhcApproval === 'both' && '✅ You approved both repairs.'}
                              {vhcApproval === 'brakes_only' && '✅ You approved Brakes only.'}
                              {vhcApproval === 'bonnet_only' && '✅ You approved Bonnet only.'}
                              {vhcApproval === 'none' && '❌ You skipped all repairs.'}
                            </div>
                          )}
                        </div>
                        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">02:16 PM</div>
                      </div>

                      {vhcApproval !== null && (
                        <div className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px] animate-in fade-in duration-300">
                          <p>
                            {vhcApproval === 'both' && 'Yes, please proceed with both repairs.'}
                            {vhcApproval === 'brakes_only' && 'Please proceed with the Brakes repair only.'}
                            {vhcApproval === 'bonnet_only' && 'Please proceed with the Bonnet repair only.'}
                            {vhcApproval === 'none' && 'No, skip these for now.'}
                          </p>
                          <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">02:18 PM <Check className="w-3 h-3" /></div>
                        </div>
                      )}

                      {showRevertMsg && vhcApproval !== 'none' && (
                        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">APPROVAL RECEIVED</div>
                          <p className="mb-3 mt-1">Dear Arjun, we have received your approval for {vhcApproval === 'both' ? 'both repairs' : vhcApproval === 'brakes_only' ? 'the Brakes repair' : 'the Bonnet repair'}. Our team has initiated the work.</p>

                          {/* Revised Time Estimate Box */}
                          <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-2.5 mb-2 text-[13px]">
                            <div className="flex justify-between border-b border-neutral-700/50 pb-1.5 mb-1.5">
                              <span className="text-neutral-400">⏱️ Estimated Repair Time:</span>
                              <span className="text-white font-medium">{getRepairTimeHours()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-400">🕒 Revised Delivery:</span>
                              <span className="text-[#4ade80] font-medium">05-May-26 {getRevisedDeliveryTime()}</span>
                            </div>
                          </div>

                          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">02:19 PM</div>
                        </div>
                      )}

                      {showRevertMsg && (vhcApproval === 'none') && (
                        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                          <div className="font-bold text-[#ef4444] text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-1">⚠️ SAFETY ADVISORY</div>
                          <p className="mb-3 mt-1">Dear Arjun, we have noted your preference. Please be advised that driving with worn brakes is dangerous. We recommend replacement soon.</p>
                          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">02:19 PM</div>
                        </div>
                      )}

                      {/* Manual "JOBCARD CLOSE" Button UI (Internal Tool) */}
                      {showRevertMsg && !isJobcardClosed && (
                        <div className="mx-auto my-6 px-4 animate-in fade-in zoom-in-95 duration-500">
                          <div className="bg-neutral-800/80 border border-neutral-700 rounded-xl p-4 text-center">
                            <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold mb-3 block">System Action</span>
                            <button
                              onClick={handleManualJobcardClose}
                              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-black py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                            >
                              <ClipboardList className="w-5 h-5" />
                              JOBCARD CLOSE
                            </button>
                            <p className="text-[10px] text-neutral-500 mt-2 italic">Triggers Delivery and Billing messages to Customer</p>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* 7. Repair Complete */}
                  {msgStep >= 6 && (
                    <>
                      <div className="flex justify-center mb-4 relative z-10 animate-in fade-in duration-500 mt-6">
                        <span className="bg-[#182229] text-[#4ade80] text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium uppercase tracking-wider border border-[#4ade80]/30 flex items-center gap-1">
                          05-May-26
                        </span>
                      </div>
                      <div className="flex justify-center mb-4 relative z-10 animate-in fade-in duration-500">
                        <span className="bg-[#182229] text-neutral-400 text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">
                          🔧 Repair Complete · {getRepairCompleteTime()}
                        </span>
                      </div>
                      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <p className="mb-1">✅ <b>Repair completed successfully!</b></p>
                        <p>Your vehicle's {
                          vhcApproval === 'both' ? 'brakes and bonnet dent have been fixed along with Periodic Service' :
                            vhcApproval === 'brakes_only' ? 'brakes have been fixed along with Periodic Service' :
                              vhcApproval === 'bonnet_only' ? 'bonnet dent has been fixed along with Periodic Service' :
                                'Periodic Service has been completed'
                        }. Vehicle cleaned and ready for delivery 🚗</p>
                        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">{getRepairCompleteTime()}</div>
                      </div>
                    </>
                  )}

                  {/* 8. Detailed Jobcard Billing & Interactive Payment */}
                  {msgStep >= 7 && (
                    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">JOBCARD BILLING</div>
                      <p className="mb-3 mt-1">Here's your Proforma Invoice 👇</p>

                      <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-3 mb-3">
                        <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                          <span>Periodic Service</span>
                          <span>₹5,475</span>
                        </div>
                        {vhcApproval === 'both' && (
                          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                            <span>Front Brake Pad Set & Dent Repair</span>
                            <span>₹4,129</span>
                          </div>
                        )}
                        {vhcApproval === 'brakes_only' && (
                          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                            <span>Front Brake Pad Set</span>
                            <span>₹2,166</span>
                          </div>
                        )}
                        {vhcApproval === 'bonnet_only' && (
                          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                            <span>Bonnet Dent Repair</span>
                            <span>₹1,963</span>
                          </div>
                        )}
                        {paymentOption === 'Workshop' && packages.length > 0 && (
                          <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                            <span>CCP Package</span>
                            <span>₹{packages.reduce((sum, p) => sum + p.price, 0).toLocaleString()}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-[13px] text-[#e9edef] mb-1.5">
                          <span>Discount</span>
                          <span className="text-[#4ade80]">-₹{discountAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-neutral-400 mb-1.5">
                          <span>GST (18%)</span>
                          <span>Included</span>
                        </div>
                        <div className="flex justify-between font-bold text-white border-t border-neutral-700/50 pt-2 mt-1 text-[14px]">
                          <span>Total Amount Due</span>
                          <span>₹{totalAmount.toLocaleString()}</span>
                        </div>
                      </div>

                      {paymentPhase === 'pending' ? (
                        <>
                          <button onClick={handlePayNow} className="w-full bg-[#25D366] hover:bg-[#1fae54] text-neutral-900 font-bold py-2.5 rounded-lg transition-all mb-2 flex items-center justify-center gap-2 active:scale-95 shadow-sm">
                            <Lock className="w-4 h-4" /> Pay Now ₹{totalAmount.toLocaleString()}
                          </button>
                        </>
                      ) : paymentPhase === 'processing' ? (
                        <div className="bg-[#182229] border border-neutral-700/50 rounded-lg p-2.5 text-center text-[13px] text-neutral-300 flex flex-col items-center gap-2">
                          <div className="w-4 h-4 border-2 border-[#25D366] border-t-transparent rounded-full animate-spin"></div>
                          Payment Processing...
                        </div>
                      ) : (
                        <div className="bg-[#182229] border border-[#25D366]/50 rounded-lg p-2.5 text-center text-[13px] text-[#4ade80] flex items-center justify-center gap-1.5">
                          <Check className="w-4 h-4" /> Payment Successful
                        </div>
                      )}

                      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">01:15 PM</div>
                    </div>
                  )}

                  {/* 9. Payment Success Context */}
                  {msgStep >= 8 && (
                    <>
                      <div className="flex justify-center mb-4 relative z-10 animate-in fade-in duration-500">
                        <span className="bg-[#182229] text-neutral-400 text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">
                          Payment of ₹{totalAmount.toLocaleString()} received · 01:20 PM
                        </span>
                      </div>
                      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <p className="mb-1">✅ <b>Payment successful!</b></p>
                        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">01:20 PM</div>
                      </div>
                    </>
                  )}

                  {/* 10. Final Documents */}
                  {msgStep >= 9 && (
                    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">FINAL DOCUMENTS & SUMMARY</div>
                      <p className="mb-3 mt-1">Here are your final digital certificates and invoices for your records.</p>

                      <div className="space-y-2 mt-2 mb-4">
                        {/* Invoice PDF */}
                        <div className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 shadow-sm cursor-pointer hover:bg-[#1f2c34] transition-colors">
                          <div className="w-10 h-10 bg-[#e53935] rounded-md flex items-center justify-center shrink-0 shadow-sm">
                            <span className="text-white text-[11px] font-black tracking-wider">PDF</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-[13px] font-semibold truncate leading-tight mb-0.5">Final_Invoice_JC25003579.pdf</div>
                            <div className="text-neutral-400 text-[11px] uppercase tracking-wide">125 KB • Tap to open</div>
                          </div>
                        </div>

                        {/* VHC PDF */}
                        <div className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 shadow-sm cursor-pointer hover:bg-[#1f2c34] transition-colors">
                          <div className="w-10 h-10 bg-[#e53935] rounded-md flex items-center justify-center shrink-0 shadow-sm">
                            <span className="text-white text-[11px] font-black tracking-wider">PDF</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white text-[13px] font-semibold truncate leading-tight mb-0.5">Vehicle_Health_Card.pdf</div>
                            <div className="text-neutral-400 text-[11px] uppercase tracking-wide">248 KB • Tap to open</div>
                          </div>
                        </div>

                        {/* Dynamic Package Certificates */}
                        {packages.map((pkg, idx) => (
                          <div key={`cert-${idx}`} className="bg-[#182229] rounded-lg p-2.5 flex items-center gap-3 border border-neutral-700/60 shadow-sm cursor-pointer hover:bg-[#1f2c34] transition-colors">
                            <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center shrink-0 shadow-sm">
                              <FileText className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-white text-[13px] font-semibold truncate leading-tight mb-0.5">{pkg.category}_Certificate.pdf</div>
                              <div className="text-neutral-400 text-[11px] uppercase tracking-wide">Plan: {pkg.name} • Tap to view</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-2 pt-2 border-t border-neutral-700/50">
                        <button onClick={() => setStep(4)} className="w-full bg-[#1565c0] hover:bg-[#0d47a1] text-white text-[13.5px] font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm">
                          <span className="text-lg leading-none mb-0.5">💬</span> Ask AI About Your Service
                        </button>
                      </div>
                      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1 right-2.5">01:30 PM</div>
                    </div>
                  )}

                  {/* 10. Thank You Text */}
                  {msgStep >= 10 && (
                    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <p className="mb-2">Thank you for choosing Maruti Suzuki.</p>
                      <p className="mb-2">Your vehicle is ready for delivery.</p>
                      <p className="italic text-neutral-400 text-[13px]">We look forward to serving you again!</p>
                      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">01:30 PM</div>
                    </div>
                  )}

                  {/* 11. Post Service Follow Up */}
                  {msgStep >= 11 && (
                    <>
                      <div className="flex justify-center mb-4 relative z-10 animate-in fade-in duration-500 mt-6">
                        <span className="bg-[#182229] text-[#4ade80] text-[11px] px-3 py-1.5 rounded-lg shadow-sm font-bold uppercase tracking-wider border border-[#4ade80]/30 flex items-center gap-1.5">
                          📝 POST SERVICE FOLLOW UP
                        </span>
                      </div>
                      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[92%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50 flex items-center gap-2">
                          <span className="text-xl">📝</span> POST SERVICE FOLLOW UP
                        </div>
                        <p className="mb-2">Namaste 🙏,</p>
                        <p className="mb-2">How would you rate the overall experience in getting your NEW BALENO, HR26XX2675 serviced from PREM MOTORS PVT. LTD. [Location - GURGAON, Service Type - Periodic Service] on 05-05-2026?</p>
                        <p className="mb-3 text-neutral-300 text-[13.5px]">आप PREM MOTORS PVT. LTD. [Location - GURGAON, Service Type - Periodic Service] द्वारा दिनांक 05-05-2026 को प्रदान किये गए अपनी NEW BALENO, HR26XX2675 के कुल सर्विस अनुभव को कैसे रेट करेंगे?</p>

                        <div className="flex flex-col gap-2 pt-2 border-t border-neutral-700/50">
                          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">↩ Excellent / बढ़िया</button>
                          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">↩ Very Good / अच्छा</button>
                          <button className="w-full bg-transparent border border-[#25D366] text-[#25D366] text-center px-3 py-2 rounded-lg text-[13.5px] font-semibold">🔠 See all options</button>
                        </div>
                        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">04:30 PM</div>
                      </div>
                    </>
                  )}

                  {/* 12. Customer Reply Excellent */}
                  {msgStep >= 12 && (
                    <div className="bg-[#005c4b] text-[#e9edef] p-2.5 py-1.5 rounded-lg rounded-tr-none text-[14.5px] shadow-sm relative z-10 mb-4 ml-auto w-fit max-w-[80%] pr-16 min-h-[36px] animate-in fade-in duration-300">
                      <p>Excellent / बढ़िया</p>
                      <div className="text-right text-[10px] text-[#85bca5] absolute bottom-1 right-2 flex items-center gap-1">04:35 PM <Check className="w-3 h-3" /></div>
                    </div>
                  )}

                  {/* 13. Bot Follow up Thank you */}
                  {msgStep >= 13 && (
                    <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4 leading-snug animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <p className="mb-1">Thank you for sharing your service Experience with us 🙏</p>
                      <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">04:35 PM</div>
                    </div>
                  )}

                  {/* 14. Service Group Archived */}
                  {msgStep >= 14 && (
                    <div className="flex justify-center mb-8 relative z-10 animate-in fade-in duration-500">
                      <span className="bg-[#182229] text-[#ef4444] text-[11px] px-3 py-1.5 rounded-lg shadow-sm font-medium flex items-center gap-1.5 border border-[#ef4444]/30">
                        <Lock className="w-3 h-3" /> Service Group Archived · Thread Closed
                      </span>
                    </div>
                  )}

                  <div ref={chatEndRef} className="h-1" />
                </div>

                {/* <div className={`bg-[#1f2c34] p-2 flex items-center gap-2 transition-opacity duration-300 ${msgStep === 4 || isWaTyping ? 'opacity-100' : 'pointer-events-none opacity-50'}`}>
                  <input
                    type="text"
                    placeholder={msgStep >= 14 ? "Group is closed..." : msgStep === 4 ? "Type a message (e.g., 'Is it safe to drive?')" : "Use buttons above to interact..."}
                    className="flex-1 bg-[#2a3942] rounded-full px-4 py-2.5 text-[14px] text-[#e9edef] outline-none"
                    readOnly={msgStep !== 4}
                    value={waInputText}
                    onChange={(e) => setWaInputText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && msgStep === 4) handleWaChatSubmit(); }}
                  />
                  <button
                    onClick={() => { if (msgStep === 4) handleWaChatSubmit(); }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${waInputText.length > 0 ? 'bg-[#25D366] text-neutral-900' : 'bg-[#25D366]'}`}
                  >
                    {waInputText.length > 0 ? (
                      <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
                    ) : (
                      <div className="w-3.5 h-3.5 border-l-2 border-b-2 border-neutral-900 transform -rotate-45 ml-1"></div>
                    )}
                  </button>
                </div> */}

                <div
                  className={`bg-[#202c33] px-2 py-1.5 flex items-center gap-2 transition-opacity duration-300 ${msgStep === 4 || isWaTyping ? 'opacity-100' : 'pointer-events-none opacity-50'
                    }`}
                >
                  <button className="w-8 h-8 flex items-center justify-center text-gray-300 shrink-0">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>

                  <div className="flex-1 flex items-center bg-[#2a3942] rounded-full px-2 py-2">
                    <input
                      type="text"
                      placeholder={
                        msgStep >= 14
                          ? "Group is closed..."
                          : msgStep === 4
                            ? "Type a message"
                            : "Use buttons above to interact..."
                      }
                      className="flex-1 bg-transparent text-[#e9edef] text-sm outline-none placeholder:text-gray-400"
                      readOnly={msgStep !== 4}
                      value={waInputText}
                      onChange={(e) => setWaInputText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && msgStep === 4) handleWaChatSubmit();
                      }}
                    />

                    <div className="w-5 h-5 border border-gray-400 rounded-md ml-2 shrink-0"></div>
                  </div>

                  <button
                    onClick={() => {
                      if (msgStep === 4) handleWaChatSubmit();
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#25D366] transition-all"
                  >
                    {waInputText.length > 0 ? (
                      // ✅ Proper send (paper plane)
                      <svg
                        className="w-5 h-5 text-white translate-x-[1px]"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M1.5 12L21 3l-5.25 18-3.75-7.5L1.5 12z" />
                      </svg>
                    ) : (
                      // ✅ Mic icon
                      <svg
                        className="w-5 h-5 text-white"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 15a3 3 0 003-3V5a3 3 0 10-6 0v7a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 0014 0h-2zm-5 7a7.001 7.001 0 006.93-6H17a5 5 0 01-10 0H5.07A7.001 7.001 0 0012 19z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 5 (Step 4): AI Chatbot Web View */}
            {step === 4 && (
              <div className="flex-1 flex flex-col bg-[#0b141a] animate-in slide-in-from-right duration-300 rounded-b-[33px] overflow-hidden">
                <div className="bg-[#1565c0] flex items-center px-4 py-3.5 text-white shadow-md z-10 relative">
                  <button className="text-white/80 mr-3 hover:text-white transition-colors" onClick={() => setStep(3)}>
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 text-2xl shadow-sm shrink-0 pb-0.5">🤖</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-[15px] leading-tight truncate">Vehicle Health Assistant</div>
                    <div className="text-[11px] text-white/80 flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-pulse"></span>
                      Online — powered by AI
                    </div>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 relative bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center">
                  <div
                    className={`absolute inset-0 z-0 pointer-events-none ${theme === 'light' ? 'bg-white/95' : 'bg-[#0b141a]/95'
                      }`}
                  ></div>
                  {aiMsgs.map((msg, idx) => (
                    <div key={idx} className={`max-w-[85%] p-3.5 rounded-2xl text-[13.5px] leading-relaxed shadow-sm animate-in slide-in-from-bottom-2 duration-300 relative z-10 ${msg.role === 'bot' ? 'bg-[#202c33] text-[#e9edef] self-start rounded-tl-sm' : 'bg-[#1565c0] text-white self-end rounded-tr-sm'}`}>
                      <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                      {msg.quickActions && msg.role === 'bot' && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-neutral-700/50">
                          {msg.quickActions.map(qa => (
                            <button key={`inline-${qa.label}`} onClick={() => handleQaClick(qa)} className="px-3 py-1.5 bg-transparent border border-[#42a5f5] text-[#42a5f5] text-[12px] font-medium rounded-full hover:bg-[#42a5f5] hover:text-white transition-colors active:scale-95 disabled:opacity-50" disabled={isAiTyping}>{qa.label}</button>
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

                <div className="bg-[#1f2c34] flex flex-col relative z-10 border-t border-neutral-800">
                  <div className="px-3 pt-3 flex gap-2 overflow-x-auto no-scrollbar">
                    {initialAiMsg.quickActions.map(qa => (
                      <button key={`menu-${qa.label}`} onClick={() => handleQaClick(qa)} disabled={isAiTyping} className="shrink-0 px-3 py-1.5 bg-[#2a3942] border border-[#42a5f5]/40 text-[#42a5f5] text-[12px] font-medium rounded-full hover:bg-[#42a5f5] hover:text-white transition-colors active:scale-95 disabled:opacity-50">{qa.label}</button>
                    ))}
                  </div>
                  <div className="p-3 flex gap-2 items-center">
                    <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask about your vehicle or packages..." className="flex-1 bg-[#2a3942] rounded-full px-4 py-3 text-[13.5px] text-[#e9edef] outline-none placeholder:text-neutral-400 transition-colors focus:ring-1 focus:ring-[#1565c0]" />
                    <button onClick={handleSendMessage} className="w-11 h-11 bg-[#1565c0] rounded-full flex items-center justify-center text-white shrink-0 shadow-md hover:bg-[#0d47a1] transition-colors active:scale-95">➤</button>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* <div className="h-1 w-24 bg-neutral-600 rounded-full absolute bottom-2 left-1/2 transform -translate-x-1/2 z-50"></div> */}
        </div>
      </div>

      <div className="fixed hidden top-0 flex flex-col items-center gap-5 z-10 bg-gray-500">
        <div className="flex flex-col items-center gap-2">
          {/* <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Screen Navigation</span> */}
          <div className="flex items-center gap-6">
            <button onClick={() => { if (step > 0) { setStep(step - 1); setPhase('initial'); } }} disabled={step === 0} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
            <div className="flex gap-2.5">
              {[0, 1, 2, 3, 4].map((idx) => (
                <button key={idx} onClick={() => { setStep(idx); setPhase('initial'); }} className={`h-2.5 rounded-full transition-all duration-300 ${step === idx ? 'bg-[#25D366] w-6' : 'bg-neutral-700 w-2.5 hover:bg-neutral-500'}`} />
              ))}
            </div>
            <button onClick={() => { if (step < 4) { setStep(step + 1); setPhase('initial'); } }} disabled={step === 4} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </div>

        <div className={`flex flex-col items-center gap-2 transition-opacity duration-300 ${step === 3 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {/* <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Message Navigation</span> */}
          <div className="flex items-center gap-6">
            <button onClick={() => handleManualMsgNav(Math.max(0, msgStep - 1))} disabled={msgStep === 0} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
            <div className="flex gap-2.5 w-64 overflow-x-auto no-scrollbar justify-start px-2">
              {[...Array(14).keys()].map((idx) => (
                <button key={idx} onClick={() => handleManualMsgNav(idx)} className={`h-2.5 shrink-0 rounded-full transition-all duration-300 ${msgStep === idx ? 'bg-[#25D366] w-6' : 'bg-neutral-700 w-2.5 hover:bg-neutral-500'}`} />
              ))}
            </div>
            <button onClick={() => handleManualMsgNav(Math.min(13, msgStep + 1))} disabled={msgStep === 13} className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition-colors"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </div>

        {/* <button onClick={restartSimulation} className="text-neutral-500 hover:text-neutral-300 transition-colors text-[13px] font-medium flex items-center gap-1.5 mt-2">↻ Restart Auto-Flow</button> */}
      </div>

    </div>
  );
}