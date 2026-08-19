import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShieldCheck, 
  Download, 
  Trash2, 
  Lock, 
  Eye, 
  Check, 
  FileText, 
  AlertTriangle
} from 'lucide-react';

interface GdprCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GdprCenterModal: React.FC<GdprCenterModalProps> = ({ isOpen, onClose }) => {
  const { 
    currentUser, 
    exportUserData, 
    requestAccountDeletion, 
    gdprConsent, 
    updateGdprConsent,
    showToast
  } = useApp();

  const [analytics, setAnalytics] = useState(gdprConsent.analytics);
  const [marketing, setMarketing] = useState(gdprConsent.marketing);

  if (!isOpen) return null;

  const handleSavePreferences = () => {
    updateGdprConsent({ accepted: true, analytics, marketing });
    showToast('GDPR cookie & privacy preferences updated!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-600/30 border border-emerald-500/40 text-emerald-400">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold">GDPR Privacy & Data Protection Center</h2>
              <p className="text-xs text-slate-300">
                EU GDPR, UK Data Protection Act 2018 & Dil Ka Rishta Matrimonial Privacy Shield
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Security & Encryption Certification */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1 text-emerald-950">
              <h4 className="font-bold text-sm">Strict Matrimonial Data Protection Guaranteed</h4>
              <p className="leading-relaxed text-emerald-900">
                At Dil Ka Rishta, candidate safety is our highest priority. All photos, phone numbers, family financial disclosures, and chat communications are secured using 256-bit AES encryption at rest and in transit.
              </p>
            </div>
          </div>

          {/* Right to Access & Portability */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Download className="w-4 h-4 text-rose-600" />
                  <span>Right to Data Portability (Article 20)</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Download a machine-readable JSON archive containing all your personal biodata, family history, proposals, and preferences.
                </p>
              </div>
              <button
                onClick={exportUserData}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export My Data</span>
              </button>
            </div>
          </div>

          {/* Cookie & Consent Preferences */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-2xs">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Consent & Tracking Preferences</span>
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">Strictly Necessary Cookies & Tokens</span>
                  <span className="text-slate-500 text-[11px]">Required for login, secure matchmaking authentication, and anti-fraud ID checks.</span>
                </div>
                <span className="px-2.5 py-1 bg-slate-200 text-slate-700 rounded-lg text-[10px] font-bold">Always Active</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">Analytical & Match Optimization Cookies</span>
                  <span className="text-slate-500 text-[11px]">Helps refine match recommendations and filter response times.</span>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="w-4 h-4 accent-rose-600 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">Notification & Match Digest Alerts</span>
                  <span className="text-slate-500 text-[11px]">Receive periodic matching candidate recommendations via email.</span>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="w-4 h-4 accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleSavePreferences}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Save Cookie Choices
              </button>
            </div>
          </div>

          {/* Right to Erasure / Account Deletion */}
          <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-rose-950 flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-rose-600" />
                  <span>Right to Erasure / Right to be Forgotten (Article 17)</span>
                </h4>
                <p className="text-xs text-rose-900/80 mt-1 leading-relaxed">
                  Upon request, your biodata, photos, chat transcripts, and verification records will be permanently erased from all Dil Ka Rishta database servers.
                </p>
              </div>
              <button
                onClick={requestAccountDeletion}
                className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold rounded-xl shadow-xs shrink-0 cursor-pointer"
              >
                Erase My Account
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl cursor-pointer"
          >
            Close Center
          </button>
        </div>
      </div>
    </div>
  );
};
