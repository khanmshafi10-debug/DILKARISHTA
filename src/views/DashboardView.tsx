import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { ProfileCard } from '../components/ProfileCard';
import { 
  UserCheck, 
  Heart, 
  Eye, 
  CheckCircle2, 
  Crown, 
  ShieldCheck, 
  Edit3, 
  MessageSquare, 
  Inbox, 
  Send, 
  Bookmark, 
  Activity, 
  Sparkles,
  Phone,
  Lock
} from 'lucide-react';

interface DashboardViewProps {
  onViewDetails: (profile: UserProfile) => void;
  onInitiateChat: (profile: UserProfile) => void;
  onOpenProfileWizard: () => void;
  onOpenPlans: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onViewDetails,
  onInitiateChat,
  onOpenProfileWizard,
  onOpenPlans
}) => {
  const { 
    currentUser, 
    proposals, 
    respondToProposal, 
    profiles, 
    favorites, 
    conversations
  } = useApp();

  const [activeTab, setActiveTab] = useState<'proposals' | 'favorites' | 'visitors' | 'recommended'>('proposals');
  const [proposalSubTab, setProposalSubTab] = useState<'received' | 'sent'>('received');

  // Received proposals
  const receivedProposals = proposals.filter(p => p.receiverId === currentUser.id);
  // Sent proposals
  const sentProposals = proposals.filter(p => p.senderId === currentUser.id);

  // Shortlisted profiles
  const favoritedProfiles = profiles.filter(p => favorites.includes(p.id));

  // Recommended matches
  const recommendedProfiles = profiles.slice(0, 4);

  // Visitors simulation
  const visitorsList = profiles.slice(1, 5);

  const totalUnread = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner with Professional Polish styling */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Profile & Navigation Card */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-rose-100 rounded-full border-2 border-rose-200 flex items-center justify-center overflow-hidden mb-3 relative group">
              <img
                src={currentUser.photos[0]?.url || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
              {currentUser.verifiedBadge && (
                <span className="absolute bottom-1 right-1 bg-emerald-500 text-white rounded-full p-1 shadow-sm">
                  <ShieldCheck className="w-3 h-3" />
                </span>
              )}
            </div>

            <h3 className="font-bold text-slate-900 text-base">{currentUser.name}</h3>
            <p className="text-xs text-slate-500 capitalize">{currentUser.subscriptionTier} Member</p>

            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-emerald-500 w-[85%] h-full"></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
              Profile Strength: 85%
            </p>

            <button
              onClick={onOpenProfileWizard}
              className="mt-4 w-full py-1.5 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-rose-600" />
              <span>Edit Biodata</span>
            </button>
          </div>

          {/* Navigation Links in Sidebar */}
          <nav className="p-4 space-y-1">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
              Dashboard Navigation
            </div>

            <button
              onClick={() => setActiveTab('proposals')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer group/prop ${
                activeTab === 'proposals'
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${
                activeTab === 'proposals' ? 'fill-rose-600 text-rose-600 animate-heart-beat-subtle' : 'text-slate-400 group-hover/prop:text-rose-600 group-hover/prop:animate-heart-throb'
              }`} />
              <span>Rishta Proposals</span>
              {receivedProposals.filter(p => p.status === 'pending').length > 0 && (
                <span className="ml-auto bg-rose-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {receivedProposals.filter(p => p.status === 'pending').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('recommended')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer group/rec ${
                activeTab === 'recommended'
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${
                activeTab === 'recommended' ? 'text-rose-600 animate-heart-beat-subtle' : 'text-slate-400 group-hover/rec:text-rose-600'
              }`} />
              <span>Perfect Matches</span>
              <span className="ml-auto text-[10px] text-emerald-600 font-bold">AI Matched</span>
            </button>

            <button
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer group/fav ${
                activeTab === 'favorites'
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${
                activeTab === 'favorites' ? 'fill-rose-600 text-rose-600 animate-heart-throb' : 'text-slate-400 group-hover/fav:text-rose-600 group-hover/fav:animate-heart-throb'
              }`} />
              <span>Shortlisted ({favorites.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('visitors')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'visitors'
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Eye className={`w-3.5 h-3.5 ${activeTab === 'visitors' ? 'text-rose-600' : 'text-slate-400'}`} />
              <span>Profile Visitors</span>
              <span className="ml-auto text-[10px] text-slate-400">48 Views</span>
            </button>
          </nav>

          {/* Upgrade Plan Callout Box */}
          <div className="p-4 bg-slate-900 m-4 rounded-xl text-white space-y-2">
            <p className="text-[10px] uppercase font-bold text-rose-400 tracking-wider">Upgrade Plan</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Unlock direct candidate phone numbers and 256-bit encrypted calling.
            </p>
            <button
              onClick={onOpenPlans}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white py-1.5 rounded text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
            >
              Go Premium
            </button>
          </div>
        </aside>

        {/* Right Main Body Content */}
        <main className="lg:col-span-8 space-y-6">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Received</span>
                <Inbox className="w-4 h-4 text-rose-600" />
              </div>
              <p className="text-xl font-bold text-slate-900">{receivedProposals.length}</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Sent</span>
                <Send className="w-4 h-4 text-amber-600" />
              </div>
              <p className="text-xl font-bold text-slate-900">{sentProposals.length}</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Saved</span>
                <Bookmark className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-xl font-bold text-slate-900">{favorites.length}</p>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Views</span>
                <Activity className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-xl font-bold text-slate-900">48</p>
            </div>
          </div>

          {/* TAB 1: Proposals View */}
          {activeTab === 'proposals' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Rishta Proposals</h2>
                  <p className="text-xs text-slate-500">Manage incoming and sent matrimonial marriage proposals</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setProposalSubTab('received')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      proposalSubTab === 'received'
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Received ({receivedProposals.length})
                  </button>
                  <button
                    onClick={() => setProposalSubTab('sent')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      proposalSubTab === 'sent'
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Sent ({sentProposals.length})
                  </button>
                </div>
              </div>

              {proposalSubTab === 'received' ? (
                <div className="space-y-4">
                  {receivedProposals.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-400">
                      No incoming proposals pending. Explore matches to receive interests.
                    </div>
                  ) : (
                    receivedProposals.map((prop) => {
                      const sender = profiles.find(p => p.id === prop.senderId) || profiles[0];
                      return (
                        <div
                          key={prop.id}
                          className="p-4 rounded-xl border border-slate-200 hover:border-rose-200 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={sender.photos[0]?.url}
                              alt={sender.name}
                              className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                            />
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">{sender.name}, {sender.age}</h4>
                              <p className="text-xs text-slate-500">{sender.occupation} • {sender.city}</p>
                              <p className="text-xs text-slate-600 italic bg-slate-50 p-2 rounded-lg mt-1 max-w-md">
                                "{prop.message}"
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                            {prop.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => respondToProposal(prop.id, 'declined')}
                                  className="px-3 py-1.5 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg"
                                >
                                  Decline
                                </button>
                                <button
                                  onClick={() => respondToProposal(prop.id, 'accepted')}
                                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1 cursor-pointer uppercase tracking-wider text-[10px]"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Accept</span>
                                </button>
                              </>
                            ) : prop.status === 'accepted' ? (
                              <button
                                onClick={() => onInitiateChat(sender)}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1 cursor-pointer"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Open Chat</span>
                              </button>
                            ) : (
                              <span className="text-xs text-slate-400 font-semibold">Declined</span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {sentProposals.map((prop) => {
                    const receiver = profiles.find(p => p.id === prop.receiverId) || profiles[0];
                    return (
                      <div
                        key={prop.id}
                        className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={receiver.photos[0]?.url}
                            alt={receiver.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">{receiver.name}</h4>
                            <p className="text-[11px] text-slate-500">{receiver.city}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            prop.status === 'accepted'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {prop.status}
                          </span>
                          {prop.status === 'accepted' && (
                            <button
                              onClick={() => onInitiateChat(receiver)}
                              className="px-2.5 py-1 bg-rose-600 text-white text-xs font-bold rounded-md"
                            >
                              Chat
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Recommended Matches */}
          {activeTab === 'recommended' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recommendedProfiles.map((p) => (
                <ProfileCard
                  key={p.id}
                  profile={p}
                  onViewDetails={onViewDetails}
                  onInitiateChat={onInitiateChat}
                />
              ))}
            </div>
          )}

          {/* TAB 3: Shortlisted */}
          {activeTab === 'favorites' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {favoritedProfiles.length === 0 ? (
                <div className="col-span-2 bg-white p-8 rounded-2xl border border-slate-200 text-center text-xs text-slate-400">
                  No profiles saved yet. Click the heart icon on any card to bookmark.
                </div>
              ) : (
                favoritedProfiles.map((p) => (
                  <ProfileCard
                    key={p.id}
                    profile={p}
                    onViewDetails={onViewDetails}
                    onInitiateChat={onInitiateChat}
                  />
                ))
              )}
            </div>
          )}

          {/* TAB 4: Visitors */}
          {activeTab === 'visitors' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm font-bold text-slate-900">Recent Profile Visitors</h3>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Past 7 Days</span>
              </div>
              <div className="divide-y divide-slate-100">
                {visitorsList.map((v) => (
                  <div key={v.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={v.photos[0]?.url} alt="" className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{v.name}, {v.age}</h4>
                        <p className="text-[11px] text-slate-500">{v.occupation} • {v.city}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onViewDetails(v)}
                      className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      View Biodata
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
