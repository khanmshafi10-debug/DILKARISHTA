import React, { useState } from 'react';
import { UserProfile } from '../types';
import { useApp } from '../context/AppContext';
import { AnimatedDropdown } from './AnimatedDropdown';
import { 
  X, 
  Heart, 
  ShieldCheck, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Phone, 
  Mail, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  BookOpen, 
  Compass, 
  Lock, 
  Crown, 
  Share2, 
  Flag,
  MessageCircle,
  EyeOff
} from 'lucide-react';

interface ProfileDetailModalProps {
  profile: UserProfile | null;
  onClose: () => void;
  onInitiateChat: (profile: UserProfile) => void;
}

export const ProfileDetailModal: React.FC<ProfileDetailModalProps> = ({
  profile,
  onClose,
  onInitiateChat
}) => {
  const { 
    currentUser, 
    favorites, 
    toggleFavorite, 
    proposals, 
    sendProposal,
    unlockedContacts,
    unlockContact,
    setIsUpgradeModalOpen,
    showToast,
    unlockedPhotos,
    requestPhotoAccess
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'education' | 'family' | 'lifestyle' | 'preferences' | 'verification'>('overview');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [customProposalMsg, setCustomProposalMsg] = useState('');
  const [isSendingProposal, setIsSendingProposal] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('fake_profile');
  const [reportDescription, setReportDescription] = useState('');

  if (!profile) return null;

  const isFavorited = favorites.includes(profile.id);
  const isContactUnlocked = unlockedContacts.includes(profile.id) || currentUser.subscriptionTier === 'diamond' || currentUser.subscriptionTier === 'vip';
  
  const existingProposal = proposals.find(
    p => (p.senderId === currentUser.id && p.receiverId === profile.id) ||
         (p.senderId === profile.id && p.receiverId === currentUser.id)
  );

  const isPhotoBlurred = 
    profile.photoPrivacy === 'blurred' && 
    currentUser.subscriptionTier === 'free' &&
    !unlockedPhotos.includes(profile.id);

  const handleSendRishta = () => {
    sendProposal(profile.id, customProposalMsg);
    setIsSendingProposal(false);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Report submitted. Dil Ka Rishta Trust & Safety team will review within 2 hours.', 'info');
    setIsReportOpen(false);
  };

  const tabs = [
    { id: 'overview', label: 'Overview & Bio', icon: BookOpen },
    { id: 'education', label: 'Education & Career', icon: GraduationCap },
    { id: 'family', label: 'Family Background', icon: Users },
    { id: 'lifestyle', label: 'Lifestyle & Deen', icon: Compass },
    { id: 'preferences', label: 'Partner Preferences', icon: Sparkles },
    { id: 'verification', label: '100% Verification', icon: ShieldCheck }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="bg-linear-to-r from-[#9A0E4C] via-[#C61162] to-[#303746] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
              <Heart className="w-4 h-4 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold font-serif">{profile.name}</h2>
                {profile.verifiedBadge && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-[#FAE6EF]">
                {profile.age} Yrs • {profile.city}, {profile.country} • ID: {profile.id}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(profile.id)}
              className={`p-2 rounded-full border transition-all cursor-pointer group/fav hover:scale-110 active:scale-95 ${
                isFavorited 
                  ? 'bg-white text-[#C61162] border-white shadow-md' 
                  : 'bg-black/20 border-white/20 text-white hover:bg-white/20'
              }`}
              title={isFavorited ? 'Remove from favorites' : 'Save and like candidate'}
            >
              <Heart className={`w-4 h-4 transition-transform ${
                isFavorited 
                  ? 'fill-[#C61162] animate-heart-throb' 
                  : 'group-hover/fav:animate-heart-throb group-hover/fav:fill-white/40'
              }`} />
            </button>

            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                showToast('Biodata link copied to clipboard!', 'info');
              }}
              className="p-2 rounded-full bg-black/20 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
              title="Share profile"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsReportOpen(true)}
              className="p-2 rounded-full bg-black/20 border border-white/20 text-white hover:text-rose-300 transition-colors cursor-pointer"
              title="Report suspicious profile"
            >
              <Flag className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body with Scroll */}
        <div className="flex-1 overflow-y-auto">
          {/* Romantic Universe Special Spotlight Banner */}
          {profile.movieInspiration && (
            <div className="px-6 pt-4 pb-2">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FAF7F9] via-[#FFF5EB] to-[#FAF7F9] border border-[#EAA552]/40 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#EAA552] to-[#E58D25] text-white flex items-center justify-center shadow-xs shrink-0">
                    <Sparkles className="w-5 h-5 fill-white" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-extrabold bg-[#EAA552] text-[#303746] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Romantic Universe Profile Spotlight
                      </span>
                      <span className="text-xs font-bold text-[#C61162]">{profile.movieInspiration}</span>
                    </div>
                    <p className="text-xs text-[#303746]/80 mt-0.5 font-medium">
                      Character Role: <span className="font-bold text-[#303746]">{profile.characterRole || 'Featured Lead'}</span>
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 bg-white border border-[#EAA552]/40 text-[#C61162] text-xs font-bold rounded-xl shadow-2xs">
                  Exclusive Verified Cast
                </span>
              </div>
            </div>
          )}

          {/* Top Hero Section with Gallery & Quick Summary */}
          <div className="p-6 bg-slate-50/70 border-b border-slate-200/80">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Photo Showcase */}
              <div className="md:col-span-5 space-y-3">
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm">
                  <img
                    src={profile.photos[activePhotoIdx]?.url || profile.photos[0]?.url}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                    }}
                    className={`w-full h-full object-cover ${
                      isPhotoBlurred ? 'blur-md filter scale-110' : ''
                    }`}
                  />
                  {isPhotoBlurred && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
                      <EyeOff className="w-8 h-8 text-rose-300 mb-2" />
                      <p className="text-white text-xs font-semibold">Photo Blur Protected</p>
                      <button
                        onClick={() => requestPhotoAccess(profile.id)}
                        className="mt-2 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg"
                      >
                        Request Photo Access
                      </button>
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[10px] rounded-md font-medium">
                    Photo {activePhotoIdx + 1} of {profile.photos.length}
                  </div>
                </div>

                {/* Thumbnails */}
                {profile.photos.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {profile.photos.map((ph, idx) => (
                      <button
                        key={ph.id}
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          activePhotoIdx === idx ? 'border-rose-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={ph.url} 
                          alt="" 
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                          }}
                          className="w-full h-full object-cover" 
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Info & Verification Badge Banner */}
              <div className="md:col-span-7 space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-2xl font-bold font-serif text-slate-900">{profile.name}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
                      {profile.compatibilityScore || 95}% Match
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-600">
                    {profile.occupation} • {profile.highestEducation}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-600" />
                    <span>Living in {profile.city}, {profile.country} ({profile.residencyStatus})</span>
                  </p>
                </div>

                {/* Micro Attribute Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 py-2">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Age & Height</span>
                    <span className="text-xs font-bold text-slate-800">{profile.age} Yrs • {profile.height}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Sect & Caste</span>
                    <span className="text-xs font-bold text-slate-800">{profile.sect} • {profile.caste}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Marital Status</span>
                    <span className="text-xs font-bold text-slate-800">{profile.maritalStatus === 'never_married' ? 'Never Married' : profile.maritalStatus}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Annual Package</span>
                    <span className="text-xs font-bold text-slate-800">{profile.annualIncome}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Family Setup</span>
                    <span className="text-xs font-bold text-slate-800 capitalize">{profile.familyDetails.familyType} Family</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">Profile Managed By</span>
                    <span className="text-xs font-bold text-slate-800 capitalize">{profile.createdFor}</span>
                  </div>
                </div>

                {/* Direct Phone / Contact Unlock Banner */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-950">Verified Phone & WhatsApp</p>
                      {isContactUnlocked ? (
                        <p className="text-sm font-mono font-bold text-emerald-800 mt-0.5 tracking-wider">
                          {profile.phone}
                        </p>
                      ) : (
                        <p className="text-xs text-emerald-700 mt-0.5">
                          +92 3XX-XXXXXXX (Protected)
                        </p>
                      )}
                    </div>
                  </div>

                  {!isContactUnlocked && (
                    <button
                      onClick={() => unlockContact(profile.id)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Unlock Contact Number</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-[#F2F2F2] px-6 bg-white sticky top-0 z-10 flex gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-3.5 px-3.5 text-xs font-semibold border-b-2 flex items-center gap-2 shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#C61162] text-[#C61162] bg-[#FAE6EF]/60 font-bold'
                      : 'border-transparent text-[#666666] hover:text-[#303746] hover:bg-[#F2F2F2]/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#C61162]' : 'text-[#666666]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Contents */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#C61162] font-bold mb-2">About The Candidate</h4>
                  <div className="p-4 rounded-2xl bg-[#FAE6EF]/40 border border-[#F1BBD3]/60 text-sm text-[#303746] leading-relaxed font-sans">
                    {profile.aboutMe}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#303746] font-bold mb-2">Family Summary</h4>
                  <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] text-sm text-[#303746] leading-relaxed font-sans">
                    {profile.aboutFamily}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider text-[#666666] font-bold mb-2">Hobbies & Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.hobbies.map((h, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-[#FAE6EF] text-[#C61162] text-xs font-medium border border-[#F1BBD3]/50">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white border border-[#F2F2F2] space-y-3 shadow-xs">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-[#FAE6EF] text-[#C61162]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#303746]">{profile.highestEducation}</h4>
                      <p className="text-xs text-[#666666] mt-0.5">{profile.educationInstitute}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#F2F2F2] space-y-3 shadow-xs">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-50 text-[#EAA552]">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#303746]">{profile.occupation}</h4>
                      <p className="text-xs text-[#666666] mt-0.5">{profile.companyName} • Employed in {profile.employedIn.replace('_', ' ')}</p>
                      <p className="text-xs font-semibold text-emerald-700 mt-1">Annual Compensation: {profile.annualIncome}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'family' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Father's Profession</span>
                  <p className="text-sm font-semibold text-[#303746]">{profile.familyDetails.fatherOccupation}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Mother's Profession</span>
                  <p className="text-sm font-semibold text-[#303746]">{profile.familyDetails.motherOccupation}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Brothers</span>
                  <p className="text-sm font-semibold text-[#303746]">
                    {profile.familyDetails.brothers} Brother(s) ({profile.familyDetails.marriedBrothers} Married)
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Sisters</span>
                  <p className="text-sm font-semibold text-[#303746]">
                    {profile.familyDetails.sisters} Sister(s) ({profile.familyDetails.marriedSisters} Married)
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Family Origin & Values</span>
                  <p className="text-sm font-semibold text-[#303746]">
                    From {profile.familyDetails.familyOriginCity} • {profile.familyDetails.familyValues} Values
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F2F2F2]/40 border border-[#F2F2F2] space-y-2">
                  <span className="text-xs font-bold text-[#666666] uppercase">Financial Status</span>
                  <p className="text-sm font-semibold text-[#303746] capitalize">
                    {profile.familyDetails.financialStatus.replace('_', ' ')}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'lifestyle' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Religious Practice</span>
                  <span className="font-bold text-[#303746] capitalize mt-1 block">{profile.religiousPractice.replace('_', ' ')}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Dietary Habit</span>
                  <span className="font-bold text-[#303746] capitalize mt-1 block">{profile.diet.replace('_', ' ')}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Smoking</span>
                  <span className="font-bold text-[#303746] capitalize mt-1 block">{profile.smoking}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Mother Tongue</span>
                  <span className="font-bold text-[#303746] block mt-1">{profile.motherTongue}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Body Type</span>
                  <span className="font-bold text-[#303746] capitalize block mt-1">{profile.bodyType}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-[#F2F2F2] shadow-xs">
                  <span className="text-[#666666] block">Complexion</span>
                  <span className="font-bold text-[#303746] block mt-1">{profile.complexion || 'Fair'}</span>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#FAE6EF]/40 border border-[#F1BBD3]/60">
                  <h4 className="text-xs font-bold text-[#C61162] uppercase tracking-wider mb-3">Partner Expectations</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#666666] font-medium">Desired Age:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.ageRange[0]} to {profile.partnerPreferences.ageRange[1]} Years</p>
                    </div>
                    <div>
                      <span className="text-[#666666] font-medium">Height Range:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.heightRange[0]} - {profile.partnerPreferences.heightRange[1]}</p>
                    </div>
                    <div>
                      <span className="text-[#666666] font-medium">Acceptable Sects:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.sects.join(', ')}</p>
                    </div>
                    <div>
                      <span className="text-[#666666] font-medium">Preferred Professions:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.professions.join(', ')}</p>
                    </div>
                    <div>
                      <span className="text-[#666666] font-medium">Preferred Cities / Countries:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.countries.join(', ')} ({profile.partnerPreferences.cities.join(', ')})</p>
                    </div>
                    <div>
                      <span className="text-[#666666] font-medium">Willing to Relocate:</span>
                      <p className="font-bold text-[#303746]">{profile.partnerPreferences.willingToRelocate ? 'Yes, Open to relocate' : 'Prefers Current City'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'verification' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-start gap-4">
                  <div className="p-3 bg-emerald-600 text-white rounded-2xl shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-950">100% Dil Ka Rishta Biometric & ID Verification</h4>
                    <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                      This member's identity has been verified through official government identity (CNIC/Passport) and in-person contact verification by our Trust & Safety field agents.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-emerald-100 flex items-center gap-2 shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-[#303746]">CNIC / Passport Validated</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-emerald-100 flex items-center gap-2 shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-[#303746]">Phone & OTP Verified</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-emerald-100 flex items-center gap-2 shadow-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-[#303746]">Photos Face-Matched</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Footer Bar */}
        <div className="p-4 sm:p-5 bg-white border-t border-[#F2F2F2] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onInitiateChat(profile)}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-[#F2F2F2] hover:border-[#F1BBD3] hover:bg-[#FAE6EF]/50 text-[#303746] hover:text-[#C61162] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#C61162]" />
              <span>Encrypted Chat</span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {existingProposal ? (
              <div className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-[#FAE6EF] border border-[#F1BBD3] text-[#C61162] text-xs font-bold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C61162]" />
                <span>Proposal Status: {existingProposal.status.toUpperCase()}</span>
              </div>
            ) : isSendingProposal ? (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Optional proposal note..."
                  value={customProposalMsg}
                  onChange={(e) => setCustomProposalMsg(e.target.value)}
                  className="px-3 py-2 text-xs border border-[#F2F2F2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C61162]/20 w-full sm:w-64 text-[#303746]"
                />
                <button
                  onClick={handleSendRishta}
                  className="px-4 py-2 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer shadow-md"
                >
                  Send Now
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSendingProposal(true)}
                className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group/send"
              >
                <Heart className="w-4 h-4 fill-white group-hover/send:animate-heart-throb transition-transform" />
                <span>Send Official Rishta</span>
              </button>
            )}
          </div>
        </div>

        {/* Report Modal Sub-Overlay */}
        {isReportOpen && (
          <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Flag className="w-4 h-4 text-rose-600" />
                  <span>Report Suspicious Profile</span>
                </h3>
                <button onClick={() => setIsReportOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleReportSubmit} className="space-y-3">
                <div>
                  <AnimatedDropdown
                    label="Reason for Report *"
                    value={reportReason}
                    onChange={(val) => setReportReason(val)}
                    options={[
                      { value: 'fake_profile', label: 'Fake Profile or Impersonation', badge: 'High Priority' },
                      { value: 'inappropriate_photo', label: 'Inappropriate / Copyrighted Photo' },
                      { value: 'scam_solicitation', label: 'Financial Scam or Solicitation', badge: 'Fraud' },
                      { value: 'harassment', label: 'Offensive Behavior' },
                      { value: 'misleading_info', label: 'Inaccurate Marital / Education Information' }
                    ]}
                    size="sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Additional Details</label>
                  <textarea
                    rows={3}
                    value={reportDescription}
                    onChange={(e) => setReportDescription(e.target.value)}
                    placeholder="Provide specific details to assist moderation team..."
                    className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    required
                  ></textarea>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsReportOpen(false)}
                    className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg shadow-sm"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
