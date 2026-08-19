import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Heart, 
  Lock, 
  Users, 
  CheckCircle2, 
  Award, 
  PhoneCall, 
  Mail, 
  MapPin, 
  FileText,
  Sparkles,
  UserCheck
} from 'lucide-react';

interface AboutViewProps {
  onOpenProfileWizard: () => void;
  onOpenGdprModal: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onOpenProfileWizard,
  onOpenGdprModal
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16"
    >
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Pakistan's #1 Most Trusted Matrimonial Network</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold font-serif text-slate-900 leading-tight">
          Restoring Trust & Modesty to <span className="text-rose-600">Matrimonial Connections</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
          Dil Ka Rishta was founded with a singular purpose: to remove fraudulent accounts, frivolous dating behaviors, and commercial exploitation from matrimonial matchmaking by enforcing strict in-person verification, family transparency, and cryptographic privacy.
        </p>
      </div>

      {/* 3 Core Ethical Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
            <Heart className="w-6 h-6 fill-rose-100 text-rose-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Islamic Ethos & Modesty</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We honor traditional Islamic values (Nikah) where family consent, modesty (Haya), and genuine intentions form the bedrock of lasting marriages.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">100% In-Person Verification</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Every candidate is verified via government CNIC/Passport databases and physically contacted by our field representatives to guarantee authentic biodatas.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-rose-400 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Zero-Knowledge Data Vault</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Photos are protected with user-controlled blur privacy, communications are 256-bit E2E encrypted, and full GDPR compliance safeguards candidate sovereignty.
          </p>
        </div>
      </div>

      {/* Detailed Verification Protocol */}
      <div className="bg-rose-50/70 rounded-3xl p-8 sm:p-12 border border-rose-100 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Verification Standard</span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
            The 4-Tier Dil Ka Rishta Audit Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-2xs space-y-2">
            <span className="text-rose-600 font-bold text-xs uppercase tracking-wider">Step 01</span>
            <h4 className="text-sm font-bold text-slate-900">CNIC / Passport OCR</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automated document validation verifies legal age, full name, and national identity status against government records.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-2xs space-y-2">
            <span className="text-rose-600 font-bold text-xs uppercase tracking-wider">Step 02</span>
            <h4 className="text-sm font-bold text-slate-900">Biometric Face Match</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              AI-assisted liveness detection ensures uploaded candidate portraits match official identity credentials.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-2xs space-y-2">
            <span className="text-rose-600 font-bold text-xs uppercase tracking-wider">Step 03</span>
            <h4 className="text-sm font-bold text-slate-900">Consultant Field Call</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our verified matrimonial representative speaks directly with the candidate or their guardian to confirm family background.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-2xs space-y-2">
            <span className="text-rose-600 font-bold text-xs uppercase tracking-wider">Step 04</span>
            <h4 className="text-sm font-bold text-slate-900">Blue Shield Badge</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Only upon 100% compliance is the official Dil Ka Rishta Verified Blue Shield awarded to the candidate.
            </p>
          </div>
        </div>
      </div>

      {/* Security & GDPR Compliance section */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>Strict Privacy Standards</span>
          </div>
          <h3 className="text-2xl font-bold font-serif text-slate-900">
            GDPR & ISO-27001 Security Guaranteed
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We adhere strictly to international data privacy mandates including GDPR Right to Access, Right to Erasure, and zero data monetization policies. You retain 100% ownership over your photos and biodata.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={onOpenGdprModal}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer text-center"
          >
            Open GDPR Privacy Center
          </button>
          <button
            onClick={onOpenProfileWizard}
            className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer text-center"
          >
            Register Verified Profile
          </button>
        </div>
      </div>

      {/* Contact & Office Locations */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-200 text-xs">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h5 className="font-bold text-slate-900">Headquarters</h5>
            <p className="text-slate-500 mt-0.5">Dil Ka Rishta Tower, Gulberg III, Lahore, Pakistan</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <PhoneCall className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h5 className="font-bold text-slate-900">Helpline & Matchmaker Support</h5>
            <p className="text-slate-500 mt-0.5">+92 (42) 111-RISHTA (747-482) • Mon - Sat 9am to 9pm PKT</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <h5 className="font-bold text-slate-900">Official Inquiries</h5>
            <p className="text-slate-500 mt-0.5">support@dilkarishta.com • trust@dilkarishta.com</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
