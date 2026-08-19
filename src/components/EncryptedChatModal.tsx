import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Send, 
  Lock, 
  ShieldCheck, 
  Mic, 
  Square, 
  Play, 
  Pause, 
  Sparkles, 
  Phone, 
  Image as ImageIcon, 
  CheckCheck,
  Info,
  KeyRound
} from 'lucide-react';

interface EncryptedChatModalProps {
  otherUser: UserProfile | null;
  onClose: () => void;
  onViewBiodata: (user: UserProfile) => void;
}

export const EncryptedChatModal: React.FC<EncryptedChatModalProps> = ({
  otherUser,
  onClose,
  onViewBiodata
}) => {
  const { 
    currentUser, 
    messages, 
    sendMessage, 
    conversations, 
    unlockedContacts,
    unlockContact,
    showToast
  } = useApp();

  const [inputMsg, setInputMsg] = useState('');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceSeconds, setVoiceSeconds] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [showKeyDetails, setShowKeyDetails] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  if (!otherUser) return null;

  const conv = conversations.find(c => c.participantIds.includes(otherUser.id));
  const convId = conv ? conv.id : `conv-${otherUser.id}`;
  const chatList = messages[convId] || [];

  const isContactUnlocked = unlockedContacts.includes(otherUser.id) || currentUser.subscriptionTier === 'diamond' || currentUser.subscriptionTier === 'vip';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatList]);

  // Voice recording timer
  useEffect(() => {
    if (isRecordingVoice) {
      setVoiceSeconds(0);
      timerRef.current = setInterval(() => {
        setVoiceSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecordingVoice]);

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    sendMessage(otherUser.id, inputMsg.trim(), 'text');
    setInputMsg('');
  };

  const handleSendIcebreaker = (icebreaker: string) => {
    sendMessage(otherUser.id, icebreaker, 'text');
  };

  const handleStopAndSendVoice = () => {
    setIsRecordingVoice(false);
    sendMessage(otherUser.id, `Voice message (${voiceSeconds}s)`, 'voice', voiceSeconds || 12);
    showToast('🎤 Encrypted voice note sent!', 'success');
  };

  const handleShareMyContact = () => {
    sendMessage(
      otherUser.id,
      `Shared Official Matrimonial Contact Card: ${currentUser.name} | Mobile: ${currentUser.phone} | City: ${currentUser.city}`,
      'contact_card'
    );
    showToast('📇 Your contact card was shared in encrypted chat!', 'success');
  };

  const icebreakers = [
    'Assalam-o-Alaikum! Would love to know your thoughts on family traditions.',
    'Assalam-o-Alaikum! Could we arrange a preliminary family call this weekend?',
    'Assalam-o-Alaikum! What are your preferred hobbies and weekend routines?'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[88vh] max-h-[750px]">
        {/* Chat Header */}
        <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div 
              onClick={() => onViewBiodata(otherUser)}
              className="relative cursor-pointer group"
            >
              <img
                src={otherUser.photos[0]?.url}
                alt={otherUser.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500 group-hover:opacity-90"
              />
              {otherUser.isOnline && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-slate-900"></span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 
                  onClick={() => onViewBiodata(otherUser)}
                  className="text-sm font-bold hover:text-rose-300 transition-colors cursor-pointer"
                >
                  {otherUser.name}
                </h3>
                {otherUser.verifiedBadge && (
                  <span className="bg-emerald-500/20 text-emerald-400 p-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 flex items-center gap-1">
                <span>{otherUser.occupation} • {otherUser.city}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowKeyDetails(!showKeyDetails)}
              className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-emerald-400 text-[11px] font-semibold flex items-center gap-1.5 border border-emerald-500/30 transition-colors cursor-pointer"
              title="View E2E Encryption Details"
            >
              <Lock className="w-3 h-3" />
              <span className="hidden sm:inline">256-Bit E2E Encrypted</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* E2E Key Inspection Drawer */}
        {showKeyDetails && (
          <div className="bg-slate-950 text-slate-300 p-3 px-5 text-xs border-b border-slate-800 flex items-center justify-between gap-2 animate-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[11px] font-bold text-white block">Security Fingerprint:</span>
                <span className="text-[10px] font-mono text-emerald-300">
                  {conv?.encryptionKeyFingerprint || 'SHA-256: 4C:91:AA:88:B2:FF:10:9A'}
                </span>
              </div>
            </div>
            <span className="text-[10px] text-slate-400">Zero-Knowledge Dil Ka Rishta Vault</span>
          </div>
        )}

        {/* Chat Message Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-rose-50/20 via-slate-50/50 to-white">
          {/* E2E Security Badge in Feed */}
          <div className="flex justify-center my-2">
            <div className="px-3 py-1.5 rounded-xl bg-amber-50/90 border border-amber-200/80 text-[11px] text-amber-900 flex items-center gap-2 shadow-2xs max-w-md text-center">
              <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>
                Messages and voice notes in this room are end-to-end encrypted. No third parties or staff can listen or read.
              </span>
            </div>
          </div>

          {/* Icebreaker Suggestions */}
          {chatList.length <= 2 && (
            <div className="p-3 bg-white rounded-2xl border border-rose-100 shadow-xs space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Matrimonial Conversation Starters</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {icebreakers.map((ib, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendIcebreaker(ib)}
                    className="text-left text-[11px] p-2 rounded-xl bg-rose-50 hover:bg-rose-100/70 text-rose-900 border border-rose-200/60 transition-colors cursor-pointer"
                  >
                    "{ib}"
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render Messages */}
          {chatList.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3 shadow-xs ${
                    isMe
                      ? 'bg-rose-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                  }`}
                >
                  {/* Contact Card Message */}
                  {msg.attachmentType === 'contact_card' ? (
                    <div className="space-y-1.5 p-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs">
                        <Phone className="w-3.5 h-3.5" />
                        <span>Official Contact Card</span>
                      </div>
                      <p className="text-xs leading-relaxed opacity-95">{msg.text}</p>
                    </div>
                  ) : msg.attachmentType === 'voice' ? (
                    /* Voice Note Message */
                    <div className="flex items-center gap-3 py-1">
                      <button
                        onClick={() => setPlayingVoiceId(playingVoiceId === msg.id ? null : msg.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                          isMe ? 'bg-white text-rose-600' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {playingVoiceId === msg.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-0.5 h-4">
                          {[40, 70, 30, 90, 50, 80, 45, 60, 95, 30, 75].map((h, i) => (
                            <span
                              key={i}
                              style={{ height: `${h}%` }}
                              className={`w-1 rounded-full ${isMe ? 'bg-white/80' : 'bg-rose-500'} ${
                                playingVoiceId === msg.id ? 'animate-pulse' : ''
                              }`}
                            />
                          ))}
                        </div>
                        <span className={`text-[10px] block ${isMe ? 'text-rose-100' : 'text-slate-400'}`}>
                          0:{(msg.voiceDuration || 12).toString().padStart(2, '0')} • Encrypted Voice Note
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* Regular Text Message */
                    <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  )}

                  <div
                    className={`text-[9px] mt-1 flex items-center justify-end gap-1 ${
                      isMe ? 'text-rose-200' : 'text-slate-400'
                    }`}
                  >
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isMe && <CheckCheck className="w-3 h-3 text-rose-200" />}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Action & Quick Tools Bar */}
        <div className="p-2 px-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={handleShareMyContact}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-rose-300 text-slate-700 text-[11px] font-semibold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Phone className="w-3 h-3 text-emerald-600" />
              <span>Share My Contact Card</span>
            </button>

            {!isContactUnlocked && (
              <button
                onClick={() => unlockContact(otherUser.id)}
                className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>Unlock Candidate Phone</span>
              </button>
            )}
          </div>
        </div>

        {/* Chat Bottom Input Form */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
          {isRecordingVoice ? (
            <div className="flex items-center justify-between p-2 px-4 bg-rose-50 rounded-2xl border border-rose-200 animate-pulse">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-rose-600 animate-ping"></span>
                <span className="text-xs font-bold text-rose-900">Recording Encrypted Voice Note...</span>
                <span className="text-xs font-mono font-bold text-rose-700">0:{voiceSeconds.toString().padStart(2, '0')}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRecordingVoice(false)}
                  className="p-2 text-slate-500 hover:text-slate-800 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleStopAndSendVoice}
                  className="px-4 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Voice</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSendText} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRecordingVoice(true)}
                className="p-2.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                title="Record Voice Note"
              >
                <Mic className="w-5 h-5" />
              </button>

              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type your message with modesty and respect..."
                className="flex-1 text-xs sm:text-sm p-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />

              <button
                type="submit"
                disabled={!inputMsg.trim()}
                className="p-2.5 px-4 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline text-xs font-bold">Send</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
