import React from 'react';
import { X, Smartphone, Download, QrCode, ShieldCheck, Star, Heart, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadAppModal: React.FC<DownloadAppModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useApp();

  if (!isOpen) return null;

  const handleDownloadClick = (storeName: string) => {
    showToast(`Downloading Dil Ka Rishta App for ${storeName}...`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-[#F1BBD3] overflow-hidden relative animate-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="bg-linear-to-r from-[#9A0E4C] via-[#C61162] to-[#303746] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold uppercase tracking-wider mb-2 border border-white/30">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Official Dil Ka Rishta Mobile App</span>
          </div>
          
          <h3 className="text-2xl font-bold font-serif text-white">
            Ab Hogi Apki Shaadi
          </h3>
          <p className="text-xs text-[#FAE6EF] mt-1">
            Over 2,000,000+ verified Pakistani brides & grooms on iOS & Android
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Key Advantages */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-[#FAE6EF]/40 border border-[#F1BBD3]/50 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#C61162] shrink-0" />
              <span className="font-semibold text-[#303746]">100% In-Person Verified</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAE6EF]/40 border border-[#F1BBD3]/50 flex items-center gap-2.5">
              <Heart className="w-4 h-4 text-[#C61162] shrink-0" />
              <span className="font-semibold text-[#303746]">Photo Blur Security</span>
            </div>
          </div>

          {/* QR Code & Store Links */}
          <div className="p-5 rounded-2xl bg-[#F6F9FC] border border-[#F2F2F2] flex flex-col sm:flex-row items-center gap-5">
            <div className="w-32 h-32 bg-white rounded-2xl p-2.5 shadow-sm border border-[#F2F2F2] flex flex-col items-center justify-center shrink-0">
              <div className="w-full h-full bg-linear-to-br from-[#303746] to-[#C61162] rounded-xl flex flex-col items-center justify-center text-white p-2">
                <QrCode className="w-12 h-12 text-white" />
                <span className="text-[9px] font-bold mt-1 text-center">Scan with Camera</span>
              </div>
            </div>

            <div className="space-y-3 flex-1 text-center sm:text-left w-full">
              <h4 className="text-sm font-bold text-[#303746]">Get the Free App Now</h4>
              <p className="text-xs text-[#8F9BB3]">
                Instant install on your smartphone to receive live proposal alerts and chat directly with verified families.
              </p>
              
              <div className="flex flex-col gap-2">
                {/* Google Play */}
                <button
                  onClick={() => handleDownloadClick('Google Play Store')}
                  className="w-full px-4 py-2.5 bg-[#303746] hover:bg-[#1E293B] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:scale-[1.02]"
                >
                  <Download className="w-3.5 h-3.5 text-[#EAA552]" />
                  <span>Download on Google Play</span>
                </button>

                {/* App Store */}
                <button
                  onClick={() => handleDownloadClick('Apple App Store')}
                  className="w-full px-4 py-2.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:scale-[1.02]"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Download on App Store</span>
                </button>
              </div>
            </div>
          </div>

          {/* Rating Proof */}
          <div className="flex items-center justify-between text-xs text-[#8F9BB3] border-t border-[#F2F2F2] pt-3">
            <div className="flex items-center gap-1">
              <div className="flex text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <Star className="w-3.5 h-3.5 fill-amber-500" />
              </div>
              <span className="font-bold text-[#303746] ml-1">4.9 / 5.0 Rating</span>
            </div>
            <div className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Safe & Secure APK</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
