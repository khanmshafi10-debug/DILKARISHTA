import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, Check } from 'lucide-react';

interface GdprCookieBannerProps {
  onOpenPreferences: () => void;
}

export const GdprCookieBanner: React.FC<GdprCookieBannerProps> = ({ onOpenPreferences }) => {
  const { gdprConsent, updateGdprConsent } = useApp();

  if (gdprConsent.accepted) return null;

  const handleAcceptAll = () => {
    updateGdprConsent({ accepted: true, analytics: true, marketing: true });
  };

  const handleAcceptEssential = () => {
    updateGdprConsent({ accepted: true, analytics: false, marketing: false });
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl animate-in slide-in-from-bottom-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-rose-600/30 text-rose-400 shrink-0 mt-0.5">
            <Lock className="w-5 h-5" />
          </div>
          <div className="text-xs space-y-1">
            <p className="font-bold text-sm text-slate-100">
              Dil Ka Rishta Privacy & GDPR Compliance Notice
            </p>
            <p className="text-slate-300 leading-relaxed max-w-3xl">
              We use encrypted cookies to authenticate verified profiles, protect sensitive matrimonial photos, and ensure biometric trust standards. We never sell your personal biodata to third parties.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-end md:self-center shrink-0">
          <button
            onClick={onOpenPreferences}
            className="px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Customize
          </button>
          <button
            onClick={handleAcceptEssential}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept All</span>
          </button>
        </div>
      </div>
    </div>
  );
};
