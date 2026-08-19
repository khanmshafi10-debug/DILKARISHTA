import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { EncryptedChatModal } from '../components/EncryptedChatModal';
import { 
  MessageSquare, 
  Search, 
  Lock, 
  ShieldCheck, 
  Phone, 
  CheckCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface MessagesViewProps {
  onViewBiodata: (profile: UserProfile) => void;
  onNavigateToMatches: () => void;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  onViewBiodata,
  onNavigateToMatches
}) => {
  const { conversations, profiles, currentUser, messages } = useApp();
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Map conversations to participant profile objects
  const activeChats = conversations.map(c => {
    const otherId = c.participantIds.find(id => id !== currentUser.id);
    const otherUser = profiles.find(p => p.id === otherId);
    return {
      conv: c,
      otherUser
    };
  }).filter(item => Boolean(item.otherUser));

  const filteredChats = activeChats.filter(item => {
    if (!item.otherUser) return false;
    if (!searchQuery.trim()) return true;
    return item.otherUser.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           item.otherUser.city.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold font-serif text-slate-900">Encrypted Matrimonial Messages</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-600" />
              <span>256-Bit E2E Encrypted</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Private, family-safe communications with prospective candidates and their guardians
          </p>
        </div>

        <button
          onClick={onNavigateToMatches}
          className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>Find New Rishtas</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden min-h-[500px]">
        {/* Search Contact Bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/50 flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations by candidate name or city..."
            className="w-full text-xs bg-transparent focus:outline-none"
          />
        </div>

        {filteredChats.length === 0 ? (
          <div className="p-16 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900">No Active Conversations</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              When a candidate accepts your proposal or you accept theirs, an end-to-end encrypted room opens here.
            </p>
            <button
              onClick={onNavigateToMatches}
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore Verified Matches</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredChats.map(({ conv, otherUser }) => {
              if (!otherUser) return null;
              const chatList = messages[conv.id] || [];
              const lastMsg = chatList[chatList.length - 1]?.text || conv.lastMessage;

              return (
                <div
                  key={conv.id}
                  onClick={() => setSelectedProfile(otherUser)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-rose-50/40 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={otherUser.photos[0]?.url}
                        alt={otherUser.name}
                        className="w-12 h-12 rounded-2xl object-cover ring-1 ring-rose-200"
                      />
                      {otherUser.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white"></span>
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                          {otherUser.name}
                        </h4>
                        {otherUser.verifiedBadge && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 max-w-md">
                        {lastMsg}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[11px] text-slate-400 font-mono">
                      {new Date(conv.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {conv.unreadCount > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                        {conv.unreadCount} New
                      </span>
                    ) : (
                      <CheckCheck className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Encrypted Chat Modal Triggered */}
      {selectedProfile && (
        <EncryptedChatModal
          otherUser={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onViewBiodata={onViewBiodata}
        />
      )}
    </div>
  );
};
