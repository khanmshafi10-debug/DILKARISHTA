import React, { useState } from 'react';
import { SubscriptionTier } from '../types';
import { useApp } from '../context/AppContext';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { 
  X, 
  Check, 
  Crown, 
  ShieldCheck, 
  Sparkles, 
  CreditCard, 
  Lock, 
  Gift,
  ArrowRight
} from 'lucide-react';

interface UpgradePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({ isOpen, onClose }) => {
  const { 
    currentUser, 
    upgradeSubscription, 
    upgradePreselectedTier, 
    showToast 
  } = useApp();

  const [selectedTier, setSelectedTier] = useState<SubscriptionTier>(
    upgradePreselectedTier || (currentUser.subscriptionTier === 'free' ? 'gold' : currentUser.subscriptionTier)
  );

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'easypaisa' | 'jazzcash' | 'paypal'>('card');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'RISHTA50' || promoCode.trim().toUpperCase() === 'NIKAH2026') {
      setAppliedDiscount(20);
      showToast('🎁 Promo Code Applied: 20% Discount Activated!', 'success');
    } else {
      showToast('Invalid promo code. Try "RISHTA50"', 'error');
    }
  };

  const handleCompleteUpgrade = () => {
    setIsProcessing(true);
    setTimeout(() => {
      upgradeSubscription(selectedTier);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-600 via-rose-700 to-rose-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md">
              <Crown className="w-6 h-6 text-amber-300 fill-amber-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif">Dil Ka Rishta Premium Membership</h2>
              <p className="text-xs text-rose-100 mt-0.5">
                Unlock direct phone numbers, unlimited chats, and personalized matchmaking assistance
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Plan Tiers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SUBSCRIPTION_PLANS.filter(p => p.id !== 'free').map((plan) => {
              const isSelected = selectedTier === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedTier(plan.id as SubscriptionTier)}
                  className={`rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                    isSelected
                      ? 'border-rose-600 bg-rose-50/40 shadow-lg scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-600 text-white text-[10px] font-bold shadow-xs">
                      {plan.badge}
                    </span>
                  )}

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl font-black text-rose-600">{plan.price}</span>
                        <span className="text-xs text-slate-500">{plan.period}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-3 space-y-2">
                      {plan.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-tight">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {isSelected ? 'Selected Plan' : 'Choose Plan'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Payment & Promo Code Box */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Select Secure Payment Method
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-rose-600 bg-white ring-1 ring-rose-500 text-slate-900'
                      : 'border-slate-200 bg-white/70 text-slate-600'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-rose-600" />
                  <span>Debit / Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('easypaisa')}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'easypaisa'
                      ? 'border-emerald-600 bg-white ring-1 ring-emerald-500 text-slate-900'
                      : 'border-slate-200 bg-white/70 text-slate-600'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span>EasyPaisa Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('jazzcash')}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'jazzcash'
                      ? 'border-amber-600 bg-white ring-1 ring-amber-500 text-slate-900'
                      : 'border-slate-200 bg-white/70 text-slate-600'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span>JazzCash Wallet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-blue-600 bg-white ring-1 ring-blue-500 text-slate-900'
                      : 'border-slate-200 bg-white/70 text-slate-600'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <span>International PayPal</span>
                </button>
              </div>
            </div>

            {/* Promo Code & Total */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Promo Code & Summary
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code (e.g. RISHTA50)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 text-xs p-2.5 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none uppercase"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {appliedDiscount > 0 && (
                <div className="p-2 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-medium flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 text-emerald-600" />
                  <span>20% Promotional Discount successfully applied!</span>
                </div>
              )}

              <div className="border-t border-slate-200 pt-2 flex items-center justify-between text-xs">
                <span className="text-slate-600">Selected Membership:</span>
                <span className="font-bold text-slate-900 uppercase">{selectedTier} Plan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>256-Bit SSL Encrypted & 100% Money-Back Guarantee</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCompleteUpgrade}
              disabled={isProcessing}
              className="flex-1 sm:flex-initial px-6 py-2.5 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isProcessing ? 'Activating Membership...' : `Activate ${selectedTier.toUpperCase()} Plan`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
