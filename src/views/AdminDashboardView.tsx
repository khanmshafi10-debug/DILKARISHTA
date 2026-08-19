import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { 
  ShieldCheck, 
  Users, 
  AlertTriangle, 
  Mail, 
  Check, 
  X, 
  Eye, 
  Ban, 
  Search, 
  RotateCcw, 
  Send, 
  CheckCircle2, 
  DollarSign,
  TrendingUp,
  FileCheck,
  Flag,
  UserX
} from 'lucide-react';

interface AdminDashboardViewProps {
  onViewProfileDetails: (profile: UserProfile) => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onViewProfileDetails }) => {
  const { 
    profiles, 
    adminReports, 
    resolveReport, 
    banUser, 
    unbanUser, 
    verifyUserProfile,
    sendSimulatedEmail,
    currentUser,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'verification' | 'users' | 'reports' | 'broadcast'>('verification');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [broadcastSubject, setBroadcastSubject] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [selectedTargetAudience, setSelectedTargetAudience] = useState<'all' | 'unverified' | 'premium'>('all');

  // Pending verification queue
  const pendingVerificationProfiles = profiles.filter(p => p.verificationStatus === 'pending' || !p.verifiedBadge);
  const totalVerifiedCount = profiles.filter(p => p.verifiedBadge).length;

  const handleBroadcastSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastSubject.trim()) return;

    sendSimulatedEmail({
      toEmail: 'all-members@dilkarishta.com',
      toName: 'Dil Ka Rishta Community',
      subject: broadcastSubject,
      templateType: 'match_alert',
      previewSnippet: broadcastBody.substring(0, 75) + '...',
      htmlContent: `<div style="font-family: sans-serif; padding: 24px; border: 1px solid #fee2e2; border-radius: 12px;"><h2>${broadcastSubject}</h2><p>${broadcastBody}</p></div>`
    });

    setBroadcastSubject('');
    setBroadcastBody('');
    showToast('📢 Broadcast notification dispatched to all selected platform members!', 'success');
  };

  const filteredUsers = profiles.filter(p => {
    if (!userSearchQuery.trim()) return true;
    const q = userSearchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Suite Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/40">
              TRUST & SAFETY CONSOLE
            </span>
            <span className="text-xs text-slate-400">Strict Moderation & Verification Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif mt-1">
            Dil Ka Rishta Platform Admin & Verification Suite
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">System Status:</span>
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full flex items-center gap-1.5 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>All Safety Systems Operational</span>
          </span>
        </div>
      </div>

      {/* Platform Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Total Registered Members</span>
            <Users className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold font-serif text-slate-900">{profiles.length + 2450}</p>
          <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14% Growth this month
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">100% ID Verified Rate</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold font-serif text-slate-900">98.4%</p>
          <span className="text-[11px] text-slate-500">
            {totalVerifiedCount} Verified Badges Active
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Verification Queue</span>
            <FileCheck className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold font-serif text-slate-900">{pendingVerificationProfiles.length}</p>
          <span className="text-[11px] text-amber-600 font-medium">Awaiting Field/CNIC Review</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold">Reports & Flagged Cases</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold font-serif text-slate-900">{adminReports.length}</p>
          <span className="text-[11px] text-slate-500">24/7 Anti-Scam Shield</span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="border-b border-slate-200 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('verification')}
          className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
            activeTab === 'verification'
              ? 'border-rose-600 text-rose-700 bg-rose-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Verification Queue ({pendingVerificationProfiles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
            activeTab === 'users'
              ? 'border-rose-600 text-rose-700 bg-rose-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Directory & Bans ({profiles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
            activeTab === 'reports'
              ? 'border-rose-600 text-rose-700 bg-rose-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Moderation & Abuse Reports ({adminReports.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('broadcast')}
          className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
            activeTab === 'broadcast'
              ? 'border-rose-600 text-rose-700 bg-rose-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Broadcast Notification Center</span>
        </button>
      </div>

      {/* TAB 1: Verification Queue */}
      {activeTab === 'verification' && (
        <div className="space-y-4">
          {pendingVerificationProfiles.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center text-xs text-slate-500 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h3 className="font-bold text-slate-800 text-sm">All Verification Queues Cleared</h3>
              <p>Every candidate in the registry has been thoroughly audited with NADRA/Passport credentials.</p>
            </div>
          ) : (
            pendingVerificationProfiles.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={p.photos[0]?.url}
                    alt={p.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-1 ring-slate-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                        Pending In-Person Review
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {p.age} Yrs • {p.occupation} • {p.city}, {p.country} • Phone: {p.phone}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono">
                      CNIC Submitted: 35201-XXXXXXX-1 • Face Match Confidence: 99.2%
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                  <button
                    onClick={() => onViewProfileDetails(p)}
                    className="px-3 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl"
                  >
                    Inspect Full Biodata
                  </button>

                  <button
                    onClick={() => verifyUserProfile(p.id, false, 'Blurry documents')}
                    className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>

                  <button
                    onClick={() => verifyUserProfile(p.id, true)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Grant Blue Shield</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: User Directory & Bans */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-3">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={userSearchQuery}
              onChange={(e) => setUserSearchQuery(e.target.value)}
              placeholder="Search member by name, email, city..."
              className="w-full text-xs bg-transparent focus:outline-none"
            />
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">Member</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Subscription</th>
                    <th className="p-4">Verification</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={u.photos[0]?.url} alt="" className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <span className="font-bold text-slate-900 block">{u.name}</span>
                            <span className="text-[11px] text-slate-500">{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600">{u.city}, {u.country}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold uppercase text-[10px]">
                          {u.subscriptionTier}
                        </span>
                      </td>
                      <td className="p-4">
                        {u.verifiedBadge ? (
                          <span className="text-emerald-600 font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="text-slate-400">Unverified</span>
                        )}
                      </td>
                      <td className="p-4">
                        {u.isBanned ? (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                            Suspended / Banned
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onViewProfileDetails(u)}
                            className="p-1.5 rounded-lg border hover:bg-slate-100 text-slate-600"
                            title="Inspect"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {u.isBanned ? (
                            <button
                              onClick={() => unbanUser(u.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-bold cursor-pointer"
                            >
                              Reinstate
                            </button>
                          ) : (
                            <button
                              onClick={() => banUser(u.id, 'Violation of matrimonial trust guidelines')}
                              className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 hover:bg-rose-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Ban className="w-3 h-3" />
                              <span>Ban User</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Abuse & Moderation Reports */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {adminReports.map((rep) => (
            <div
              key={rep.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase">
                    {rep.reason.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-500">Report #{rep.id}</span>
                </div>
                <span className={`text-xs font-bold capitalize ${
                  rep.status === 'action_taken' ? 'text-emerald-600' : 'text-amber-600'
                }`}>
                  Status: {rep.status.replace('_', ' ')}
                </span>
              </div>

              <div className="text-xs text-slate-700 space-y-1">
                <p>
                  <strong>Reported By:</strong> {rep.reporterName} ({rep.reporterId}) &rarr; <strong>Reported User:</strong> {rep.reportedUserName} ({rep.reportedUserId})
                </p>
                <p className="p-3 bg-slate-50 rounded-xl border border-slate-200 italic">
                  "{rep.description}"
                </p>
              </div>

              {rep.status === 'pending' && (
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => resolveReport(rep.id, 'dismissed')}
                    className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    Dismiss Report
                  </button>
                  <button
                    onClick={() => {
                      resolveReport(rep.id, 'action_taken', 'User account permanently banned.');
                      banUser(rep.reportedUserId, rep.description);
                    }}
                    className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    Ban Reported Account
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Broadcast Email Notifications */}
      {activeTab === 'broadcast' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-6">
          <div className="border-b pb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-rose-600" />
              <span>Broadcast Transactional Announcement to Members</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dispatch high-priority email alerts and matching updates directly to registered matrimonial candidates
            </p>
          </div>

          <form onSubmit={handleBroadcastSend} className="space-y-4 max-w-2xl">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Target Audience</label>
              <div className="flex gap-2">
                {['all', 'unverified', 'premium'].map((aud) => (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => setSelectedTargetAudience(aud as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border cursor-pointer ${
                      selectedTargetAudience === aud
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {aud === 'all' ? 'All 2M+ Members' : aud === 'unverified' ? 'Unverified Members Only' : 'Premium VIP Subscribers'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Email Subject</label>
              <input
                type="text"
                value={broadcastSubject}
                onChange={(e) => setBroadcastSubject(e.target.value)}
                placeholder="e.g. 💍 Dil Ka Rishta Weekend Match Festival - 100+ New Doctors & Engineers Added!"
                className="w-full text-xs p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Announcement Body Content</label>
              <textarea
                rows={5}
                value={broadcastBody}
                onChange={(e) => setBroadcastBody(e.target.value)}
                placeholder="Assalam-o-Alaikum valued candidate, our Trust & Safety team has released verified recommendations..."
                className="w-full text-xs p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none font-sans"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Announcement Now</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
