import React from 'react';
import CrossSellMessage from './CrossSellMessage';
import VhcInteractive from './VhcInteractive';
import RepairEstimate from './RepairEstimate';
import JobcardBilling from './JobcardBilling';
import RepairComplete from './RepairComplete';
import FinalDocuments from './FinalDocuments';
import ThankYouMessage from './ThankYouMessage';
import PostServiceFollowUp from './PostServiceFollowUp';

export default function WhatsAppChatArea({
  msgStep, crossSellChat, vhcChat, vhcApproval, showRevertMsg, isJobcardClosed,
  paymentPhase, packages, paymentOption, showInitialMenu, showVhcMenu,
  waInputText, isWaTyping, totalAmount,
  getRevisedDeliveryTime, getRepairTimeHours, getRepairCompleteTime,
  handleCrossSellAction, handleVhcAction, handleWaChatSubmit,
  handleApprovalDecision, handleManualJobcardClose, handlePayNow,
  chatEndRef
}) {
  return (
    <div className="flex-1 p-4 overflow-y-auto bg-[url('https://i.ibb.co/3Yx3q0X/wa-bg.png')] bg-cover bg-center relative no-scrollbar">
      <div className="absolute inset-0 bg-[#0b141a]/95 z-0 pointer-events-none" />

      <div className="flex justify-center mb-4 relative z-10">
        <span className="bg-[#182229] text-neutral-400 text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">04-May-26</span>
      </div>

      {/* Welcome Message */}
      <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4">
        <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">WELCOME MESSAGE</div>
        <p>Dear Arjun, To ensure smooth communication...</p>
        <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">12:30 PM</div>
      </div>

      {msgStep >= 1 && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4">
          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">APPOINTMENT CONFIRMATION</div>
          <p>Your service appointment for vehicle HR26XX2675 is confirmed...</p>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">12:36 PM</div>
        </div>
      )}

      {msgStep >= 2 && (
        <CrossSellMessage 
          showInitialMenu={showInitialMenu}
          crossSellChat={crossSellChat}
          handleCrossSellAction={handleCrossSellAction}
        />
      )}

      {msgStep >= 3 && (
        <div className="bg-[#202c33] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-[14.5px] w-[88%] shadow-sm relative z-10 mb-4">
          <div className="font-bold text-white text-[15px] mb-2 pb-1 border-b border-neutral-700/50">JOBCARD OPENING</div>
          <p>Your Job Card for vehicle HR26XX2675 has been opened.</p>
          <div className="text-right text-[10px] text-neutral-400 absolute bottom-1.5 right-2.5">10:00 AM</div>
        </div>
      )}

      {msgStep >= 4 && (
        <VhcInteractive 
          showVhcMenu={showVhcMenu}
          vhcChat={vhcChat}
          handleVhcAction={handleVhcAction}
          handleWaChatSubmit={handleWaChatSubmit}
          waInputText={waInputText}
          isWaTyping={isWaTyping}
        />
      )}

      {msgStep >= 5 && (
        <RepairEstimate 
          vhcApproval={vhcApproval}
          showRevertMsg={showRevertMsg}
          getRevisedDeliveryTime={getRevisedDeliveryTime}
          getRepairTimeHours={getRepairTimeHours}
          handleApprovalDecision={handleApprovalDecision}
          handleManualJobcardClose={handleManualJobcardClose}
        />
      )}

      {msgStep >= 6 && <RepairComplete vhcApproval={vhcApproval} getRepairCompleteTime={getRepairCompleteTime} />}

      {msgStep >= 7 && (
        <JobcardBilling 
          vhcApproval={vhcApproval}
          packages={packages}
          paymentOption={paymentOption}
          paymentPhase={paymentPhase}
          totalAmount={totalAmount}
          handlePayNow={handlePayNow}
        />
      )}

      {msgStep >= 9 && <FinalDocuments packages={packages} />}

      {msgStep >= 10 && <ThankYouMessage />}

      {msgStep >= 11 && <PostServiceFollowUp />}

      <div ref={chatEndRef} className="h-1" />
    </div>
  );
}