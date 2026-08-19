import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Mail, 
  Sparkles, 
  ShieldCheck, 
  Send, 
  Eye, 
  Inbox,
  Clock,
  CheckCircle2
} from 'lucide-react';

interface EmailSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmailSimulatorModal: React.FC<EmailSimulatorModalProps> = ({ isOpen, onClose }) => {
  const { emailSimulations, currentUser, sendSimulatedEmail, showToast } = useApp();
  const [selectedEmailId, setSelectedEmailId] = useState<string>(emailSimulations[0]?.id || '');
  const [isComposing, setIsComposing] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [newBody, setNewBody] = useState('');

  if (!isOpen) return null;

  const activeEmail = emailSimulations.find(e => e.id === selectedEmailId) || emailSimulations[0];

  const handleSendTestAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim()) return;

    sendSimulatedEmail({
      toEmail: currentUser.email,
      toName: currentUser.name,
      subject: newSubject,
      templateType: 'match_alert',
      previewSnippet: newBody.substring(0, 80) + '...',
      htmlContent: `<div style="font-family: sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;"><h3>${newSubject}</h3><p>${newBody}</p></div>`
    });

    setIsComposing(false);
    setNewSubject('');
    setNewBody('');
    showToast('📨 Instant match notification email dispatched to your inbox!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[85vh] max-h-[720px]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-rose-600">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">Dil Ka Rishta Automated Email & Notification Center</h2>
              <p className="text-xs text-slate-400">Live Transactional Dispatcher for Proposals, Verification, and Matches</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsComposing(!isComposing)}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {isComposing ? 'View Inbox' : '+ Trigger Test Email'}
            </button>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content area: Split Pane */}
        {isComposing ? (
          <div className="p-6 overflow-y-auto flex-1 bg-slate-50">
            <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Simulate Transactional Email Dispatch</span>
              </h3>
              <form onSubmit={handleSendTestAlert} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">To Member</label>
                  <input
                    type="text"
                    disabled
                    value={`${currentUser.name} (${currentUser.email})`}
                    className="w-full text-xs p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Subject</label>
                  <input
                    type="text"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    placeholder="e.g. 💍 3 New Highly Compatible Rishta Matches Found Near You!"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Message Body</label>
                  <textarea
                    rows={4}
                    value={newBody}
                    onChange={(e) => setNewBody(e.target.value)}
                    placeholder="Your weekly match digest with verified candidates from Lahore and Islamabad is ready..."
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    required
                  ></textarea>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsComposing(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Dispatch Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex overflow-hidden">
            {/* Left Email List */}
            <div className="w-1/3 border-r border-slate-200 overflow-y-auto bg-slate-50/70 divide-y divide-slate-100">
              <div className="p-3 bg-slate-100/70 text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Inbox className="w-4 h-4 text-rose-600" />
                <span>Dispatched Logs ({emailSimulations.length})</span>
              </div>
              {emailSimulations.map((em) => (
                <div
                  key={em.id}
                  onClick={() => setSelectedEmailId(em.id)}
                  className={`p-3 text-left transition-colors cursor-pointer ${
                    activeEmail?.id === em.id ? 'bg-white border-l-4 border-rose-600 shadow-2xs' : 'hover:bg-slate-100/60'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-800 line-clamp-1">{em.subject}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{em.previewSnippet}</p>
                  <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{new Date(em.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </span>
                </div>
              ))}
            </div>

            {/* Right Email Preview */}
            <div className="w-2/3 flex-1 overflow-y-auto p-6 bg-white space-y-4">
              {activeEmail ? (
                <div>
                  <div className="border-b border-slate-100 pb-4 space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold uppercase">
                      {activeEmail.templateType.replace('_', ' ')}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{activeEmail.subject}</h3>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>To: <strong>{activeEmail.toName}</strong> &lt;{activeEmail.toEmail}&gt;</span>
                      <span>{new Date(activeEmail.sentAt).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <div 
                      className="text-slate-800 text-sm leading-relaxed"
                      dangerouslySetToString={{ __html: activeEmail.htmlContent }}
                    >
                      <div dangerouslySetInnerHTML={{ __html: activeEmail.htmlContent }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs">No email selected.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
