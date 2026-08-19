import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { MatchesView } from './views/MatchesView';
import { DashboardView } from './views/DashboardView';
import { MessagesView } from './views/MessagesView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { AboutView } from './views/AboutView';
import { ProfileDetailModal } from './components/ProfileDetailModal';
import { ProfileWizard } from './components/ProfileWizard';
import { EncryptedChatModal } from './components/EncryptedChatModal';
import { UpgradePlanModal } from './components/UpgradePlanModal';
import { EmailSimulatorModal } from './components/EmailSimulatorModal';
import { GdprCenterModal } from './components/GdprCenterModal';
import { GdprCookieBanner } from './components/GdprCookieBanner';
import { MobileBottomNav } from './components/MobileBottomNav';
import { 
  Heart, 
  ShieldCheck, 
  Lock, 
  Phone, 
  Mail, 
  CheckCircle, 
  AlertCircle, 
  X, 
  Sparkles, 
  Award,
  Globe,
  ChevronUp
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    toastMessage, 
    isUpgradeModalOpen, 
    setIsUpgradeModalOpen,
    isEmailModalOpen,
    setIsEmailModalOpen,
    isGdprModalOpen,
    setIsGdprModalOpen
  } = useApp();

  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedBiodataProfile, setSelectedBiodataProfile] = useState<UserProfile | null>(null);
  const [isProfileWizardOpen, setIsProfileWizardOpen] = useState(false);
  const [activeChatProfile, setActiveChatProfile] = useState<UserProfile | null>(null);

  const handleOpenBiodata = (profile: UserProfile) => {
    setSelectedBiodataProfile(profile);
  };

  const handleInitiateChat = (profile: UserProfile) => {
    setActiveChatProfile(profile);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-top-4 fade-in duration-200 max-w-sm">
          <div className={`p-4 rounded-2xl shadow-xl border flex items-center gap-3 ${
            toastMessage.type === 'success' 
              ? 'bg-emerald-950 text-emerald-100 border-emerald-800' 
              : toastMessage.type === 'error'
              ? 'bg-rose-950 text-rose-100 border-rose-800'
              : 'bg-slate-900 text-slate-100 border-slate-800'
          }`}>
            {toastMessage.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <p className="text-xs font-medium leading-relaxed">
              {toastMessage.text || (toastMessage as any).message}
            </p>
          </div>
        </div>
      )}

      {/* Main Responsive Navigation Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
      />

      {/* View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigateToMatches={() => {
              setCurrentView('matches');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewDetails={handleOpenBiodata}
            onInitiateChat={handleInitiateChat}
            onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
            onOpenPlans={() => setIsUpgradeModalOpen(true)}
          />
        )}

        {currentView === 'matches' && (
          <MatchesView
            onViewDetails={handleOpenBiodata}
            onInitiateChat={handleInitiateChat}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            onViewDetails={handleOpenBiodata}
            onInitiateChat={handleInitiateChat}
            onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
            onOpenPlans={() => setIsUpgradeModalOpen(true)}
          />
        )}

        {currentView === 'messages' && (
          <MessagesView
            onViewBiodata={handleOpenBiodata}
            onNavigateToMatches={() => setCurrentView('matches')}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboardView
            onViewProfileDetails={handleOpenBiodata}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onOpenProfileWizard={() => setIsProfileWizardOpen(true)}
            onOpenGdprModal={() => setIsGdprModalOpen(true)}
          />
        )}
      </main>

      {/* Comprehensive Matrimonial Footer matching Dil Ka Rishta */}
      <footer className="bg-white text-[#303746] border-t border-[#F2F2F2] pt-16 pb-20 lg:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#C61162] via-[#C41459] to-[#EAA552] flex items-center justify-center text-white shadow-md shadow-[#C61162]/20">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <span className="text-xl font-bold font-serif tracking-tight text-[#303746] block">
                    Dil Ka <span className="text-[#C61162]">Rishta</span>
                  </span>
                  <span className="text-[10px] text-[#C61162] font-semibold uppercase tracking-widest block">
                    100% In-Person Verified
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#8F9BB3] leading-relaxed max-w-sm">
                Dil Ka Rishta is South Asia's premier matrimonial platform dedicated to halal, family-first matchmaking with in-person identity verification, photo privacy shields, and end-to-end encrypted communications.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <span className="px-3 py-1 bg-[#F6F9FC] border border-[#F2F2F2] rounded-xl text-emerald-600 text-xs font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>NADRA / CNIC Certified</span>
                </span>
                <span className="px-3 py-1 bg-[#FAE6EF] border border-[#F1BBD3] rounded-xl text-[#C61162] text-xs font-semibold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#C61162]" />
                  <span>GDPR Compliant</span>
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#303746] uppercase tracking-wider text-[11px]">Explore Rishtas</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => setCurrentView('matches')} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    Doctor Proposals
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('matches')} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    Engineers & Tech Rishtas
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('matches')} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    Overseas Pakistanis (UK / USA / UAE)
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('matches')} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    Lahore & Islamabad Candidates
                  </button>
                </li>
              </ul>
            </div>

            {/* Safety & Trust */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#303746] uppercase tracking-wider text-[11px]">Trust & Safety</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => setIsGdprModalOpen(true)} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    GDPR Privacy Vault & Export
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('about')} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    In-Person Verification Protocol
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsUpgradeModalOpen(true)} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    VIP Matchmaker Plans
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsEmailModalOpen(true)} className="text-[#8F9BB3] hover:text-[#C61162] transition-colors cursor-pointer">
                    Email Notification Dispatcher
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact / Help */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-[#303746] uppercase tracking-wider text-[11px]">Helpline & Support</h4>
              <p className="text-[#8F9BB3]">
                Call our family matchmaking consultants Mon–Sat 9am to 9pm PKT.
              </p>
              <div className="pt-1 space-y-1">
                <span className="font-bold text-[#303746] block">+92 (42) 111-747-482</span>
                <span className="text-[#8F9BB3] block">support@dilkarishta.com</span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#F2F2F2] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8F9BB3]">
            <p>© {new Date().getFullYear()} Dil Ka Rishta Matrimonial Platform. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setIsGdprModalOpen(true)} className="hover:text-[#C61162] transition-colors cursor-pointer">
                Privacy Policy (GDPR)
              </button>
              <span>•</span>
              <button onClick={() => setCurrentView('about')} className="hover:text-[#C61162] transition-colors cursor-pointer">
                Terms of Service
              </button>
              <span>•</span>
              <button onClick={() => setIsGdprModalOpen(true)} className="hover:text-[#C61162] transition-colors cursor-pointer">
                Cookie Settings
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Modals & Overlays */}
      {selectedBiodataProfile && (
        <ProfileDetailModal
          profile={selectedBiodataProfile}
          onClose={() => setSelectedBiodataProfile(null)}
          onInitiateChat={handleInitiateChat}
        />
      )}

      {isProfileWizardOpen && (
        <ProfileWizard
          isOpen={isProfileWizardOpen}
          onClose={() => setIsProfileWizardOpen(false)}
        />
      )}

      {activeChatProfile && (
        <EncryptedChatModal
          otherUser={activeChatProfile}
          onClose={() => setActiveChatProfile(null)}
          onViewBiodata={handleOpenBiodata}
        />
      )}

      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />

      <EmailSimulatorModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />

      <GdprCenterModal
        isOpen={isGdprModalOpen}
        onClose={() => setIsGdprModalOpen(false)}
      />

      <GdprCookieBanner
        onOpenPreferences={() => setIsGdprModalOpen(true)}
      />

      {/* Native App-Style Mobile Bottom Navigation Bar (1-Tap Thumb Access) */}
      <MobileBottomNav
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Floating Scroll To Top Button for Non-Home Views */}
      {currentView !== 'home' && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#C61162] hover:bg-[#9A0E4C] text-white shadow-xl hover:shadow-2xl shadow-[#C61162]/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer border border-white/20"
          title="Scroll to Top"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
        </button>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
