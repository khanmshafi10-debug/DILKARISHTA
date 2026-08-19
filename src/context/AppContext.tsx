import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  RishtaProposal, 
  Conversation, 
  ChatMessage, 
  AdminReport, 
  AppNotification, 
  EmailSimulation,
  SubscriptionTier,
  SearchFilterState
} from '../types';
import { 
  INITIAL_PROFILES, 
  CURRENT_LOGGED_IN_USER, 
  INITIAL_PROPOSALS, 
  INITIAL_CONVERSATIONS, 
  INITIAL_MESSAGES_MAP,
  INITIAL_ADMIN_REPORTS,
  INITIAL_EMAILS_SIMULATION 
} from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  profiles: UserProfile[];
  setProfiles: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  proposals: RishtaProposal[];
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  messages: Record<string, ChatMessage[]>;
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationsAsRead: () => void;
  favorites: string[];
  toggleFavorite: (profileId: string) => void;
  sendProposal: (receiverId: string, message?: string) => boolean;
  respondToProposal: (proposalId: string, action: 'accepted' | 'declined') => void;
  sendMessage: (receiverId: string, text: string, attachmentType?: 'text' | 'photo' | 'voice' | 'contact_card', voiceDuration?: number) => void;
  unlockedContacts: string[];
  unlockContact: (profileId: string) => boolean;
  unlockedPhotos: string[];
  requestPhotoAccess: (profileId: string) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  adminReports: AdminReport[];
  resolveReport: (reportId: string, action: 'action_taken' | 'dismissed', notes?: string) => void;
  banUser: (userId: string, reason: string) => void;
  unbanUser: (userId: string) => void;
  verifyUserProfile: (userId: string, approve: boolean, notes?: string) => void;
  upgradeSubscription: (tier: SubscriptionTier) => void;
  emailSimulations: EmailSimulation[];
  sendSimulatedEmail: (email: Omit<EmailSimulation, 'id' | 'sentAt'>) => void;
  gdprConsent: { accepted: boolean; analytics: boolean; marketing: boolean };
  updateGdprConsent: (consent: { accepted: boolean; analytics: boolean; marketing: boolean }) => void;
  exportUserData: () => void;
  requestAccountDeletion: () => void;
  selectedProfileForModal: UserProfile | null;
  setSelectedProfileForModal: (profile: UserProfile | null) => void;
  isUpgradeModalOpen: boolean;
  setIsUpgradeModalOpen: (open: boolean) => void;
  upgradePreselectedTier: SubscriptionTier | null;
  setUpgradePreselectedTier: (tier: SubscriptionTier | null) => void;
  searchFilters: SearchFilterState;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilterState>>;
  resetSearchFilters: () => void;
  toastMessage: { text: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

const DEFAULT_FILTERS: SearchFilterState = {
  keyword: '',
  gender: 'all',
  ageMin: 20,
  ageMax: 45,
  maritalStatus: 'all',
  religion: 'all',
  sect: 'all',
  caste: 'all',
  country: 'all',
  city: 'all',
  education: 'all',
  profession: 'all',
  minIncome: 'all',
  heightMin: 'all',
  photoOnly: false,
  verifiedOnly: false,
  sortBy: 'relevance'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

function safeLoadStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    return JSON.parse(saved);
  } catch (e) {
    console.warn(`Error loading localStorage key "${key}":`, e);
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load saved state or default
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    return safeLoadStorage('dkr_current_user_v5', CURRENT_LOGGED_IN_USER);
  });

  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const saved = safeLoadStorage<UserProfile[] | null>('dkr_profiles_v5', null);
    if (!saved) {
      localStorage.setItem('dkr_profiles_v5', JSON.stringify(INITIAL_PROFILES));
      return INITIAL_PROFILES;
    }
    // Merge latest INITIAL_PROFILES with any user-created custom profiles
    const initialMap = new Map(INITIAL_PROFILES.map(p => [p.id, p]));
    const userCreated = saved.filter(p => !initialMap.has(p.id));
    return [...INITIAL_PROFILES, ...userCreated];
  });

  const [proposals, setProposals] = useState<RishtaProposal[]>(() => {
    return safeLoadStorage('dkr_proposals', INITIAL_PROPOSALS);
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    return safeLoadStorage('dkr_conversations', INITIAL_CONVERSATIONS);
  });

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(() => {
    return safeLoadStorage('dkr_messages', INITIAL_MESSAGES_MAP);
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      userId: 'user-my-profile',
      type: 'rishta_request',
      title: 'New Rishta Proposal Received',
      description: 'Dr. Ayesha Malik (26, Resident Doctor) sent you an official proposal.',
      timestamp: '10 mins ago',
      read: false,
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'notif-2',
      userId: 'user-my-profile',
      type: 'verification_update',
      title: 'Profile 100% Verified',
      description: 'Your ID documents and contact credentials have been approved with the Blue Shield badge.',
      timestamp: '2 hours ago',
      read: true
    },
    {
      id: 'notif-3',
      userId: 'user-my-profile',
      type: 'profile_view',
      title: 'Profile Viewed',
      description: 'Hina Qureshi (Brand Manager, Dubai) viewed your profile.',
      timestamp: '5 hours ago',
      read: true,
      avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=150&q=80'
    }
  ]);

  const [favorites, setFavorites] = useState<string[]>(['user-101', 'user-105']);
  const [unlockedContacts, setUnlockedContacts] = useState<string[]>(['user-105']);
  const [unlockedPhotos, setUnlockedPhotos] = useState<string[]>(['user-103']);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminReports, setAdminReports] = useState<AdminReport[]>(INITIAL_ADMIN_REPORTS);
  const [emailSimulations, setEmailSimulations] = useState<EmailSimulation[]>(INITIAL_EMAILS_SIMULATION);

  const [gdprConsent, setGdprConsent] = useState<{ accepted: boolean; analytics: boolean; marketing: boolean }>(() => {
    return safeLoadStorage('dkr_gdpr', { accepted: false, analytics: true, marketing: false });
  });

  const [selectedProfileForModal, setSelectedProfileForModal] = useState<UserProfile | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState<boolean>(false);
  const [upgradePreselectedTier, setUpgradePreselectedTier] = useState<SubscriptionTier | null>(null);
  const [searchFilters, setSearchFilters] = useState<SearchFilterState>(DEFAULT_FILTERS);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('dkr_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('dkr_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('dkr_proposals', JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem('dkr_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('dkr_messages', JSON.stringify(messages));
  }, [messages]);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleFavorite = (profileId: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(profileId);
      const target = profiles.find(p => p.id === profileId);
      if (isFav) {
        showToast(`Removed ${target?.name || 'profile'} from saved list`, 'info');
        return prev.filter(id => id !== profileId);
      } else {
        showToast(`Saved ${target?.name || 'profile'} to your favorites!`, 'success');
        return [...prev, profileId];
      }
    });
  };

  const sendProposal = (receiverId: string, messageText?: string): boolean => {
    const existing = proposals.find(p => p.senderId === currentUser.id && p.receiverId === receiverId);
    if (existing) {
      showToast('You have already sent a proposal to this profile.', 'info');
      return false;
    }

    const receiver = profiles.find(p => p.id === receiverId);
    const newProposal: RishtaProposal = {
      id: `prop-${Date.now()}`,
      senderId: currentUser.id,
      receiverId,
      status: 'pending',
      sentAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      message: messageText || `Assalam-o-Alaikum ${receiver?.name || ''}, my family and I are pleased to express our matrimonial interest in your profile.`,
      canViewContact: currentUser.subscriptionTier !== 'free'
    };

    setProposals(prev => [newProposal, ...prev]);

    // Celebrate proposal send
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }

    showToast(`✨ Rishta proposal sent to ${receiver?.name || 'match'} successfully!`, 'success');

    // Simulate sending email to receiver
    sendSimulatedEmail({
      toEmail: receiver?.email || 'match@example.com',
      toName: receiver?.name || 'Valued Member',
      subject: `✨ New Rishta Proposal from ${currentUser.name}`,
      templateType: 'rishta_received',
      previewSnippet: `${currentUser.name} (${currentUser.age} yrs, ${currentUser.highestEducation}) sent you a proposal.`,
      htmlContent: `<p>Assalam-o-Alaikum ${receiver?.name},</p><p>You have received a new Rishta proposal from ${currentUser.name}. Log into Dil Ka Rishta to review their verified details.</p>`
    });

    return true;
  };

  const respondToProposal = (proposalId: string, action: 'accepted' | 'declined') => {
    const targetProp = proposals.find(p => p.id === proposalId);
    if (!targetProp) return;

    setProposals(prev => prev.map(p => {
      if (p.id === proposalId) {
        return {
          ...p,
          status: action,
          updatedAt: new Date().toISOString(),
          canViewContact: action === 'accepted'
        };
      }
      return p;
    }));

    const otherUserId = targetProp.senderId === currentUser.id ? targetProp.receiverId : targetProp.senderId;
    const otherUser = profiles.find(p => p.id === otherUserId) || CURRENT_LOGGED_IN_USER;

    if (action === 'accepted') {
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }

      showToast(`🎉 Rishta proposal accepted! You can now chat securely with ${otherUser.name}.`, 'success');

      // Create or unlock conversation
      const convId = `conv-${otherUserId}`;
      const existingConv = conversations.find(c => c.participantIds.includes(otherUserId));

      if (!existingConv) {
        const newConv: Conversation = {
          id: convId,
          participantIds: [currentUser.id, otherUserId],
          otherUser,
          unreadCount: 0,
          updatedAt: new Date().toISOString(),
          isLocked: false,
          encryptionKeyFingerprint: `E2E-SHA256: ${Math.random().toString(36).substring(2, 6).toUpperCase()}:${Math.random().toString(36).substring(2, 6).toUpperCase()}`
        };
        setConversations(prev => [newConv, ...prev]);
        setMessages(prev => ({
          ...prev,
          [convId]: [
            {
              id: `msg-init-${Date.now()}`,
              conversationId: convId,
              senderId: otherUserId,
              receiverId: currentUser.id,
              text: 'Assalam-o-Alaikum! Thank you for accepting our rishta invitation. Looking forward to our meaningful conversations.',
              timestamp: new Date().toISOString(),
              isEncrypted: true,
              status: 'read'
            }
          ]
        }));
      }

      // Add to notifications
      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          userId: currentUser.id,
          type: 'rishta_accepted',
          title: 'Proposal Connected!',
          description: `You are now connected with ${otherUser.name}. Direct encrypted chat is active.`,
          timestamp: 'Just now',
          read: false,
          avatarUrl: otherUser.photos[0]?.url
        },
        ...prev
      ]);
    } else {
      showToast(`Proposal politely declined.`, 'info');
    }
  };

  const sendMessage = (
    receiverId: string, 
    text: string, 
    attachmentType: 'text' | 'photo' | 'voice' | 'contact_card' = 'text',
    voiceDuration?: number
  ) => {
    let conv = conversations.find(c => c.participantIds.includes(receiverId));
    let convId = conv ? conv.id : `conv-${receiverId}`;
    const otherUser = profiles.find(p => p.id === receiverId) || INITIAL_PROFILES[0];

    if (!conv) {
      conv = {
        id: convId,
        participantIds: [currentUser.id, receiverId],
        otherUser,
        unreadCount: 0,
        updatedAt: new Date().toISOString(),
        isLocked: false,
        encryptionKeyFingerprint: `E2E-SHA256: ${Math.random().toString(36).substring(2, 6).toUpperCase()}`
      };
      setConversations(prev => [conv!, ...prev]);
    }

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId: convId,
      senderId: currentUser.id,
      receiverId,
      text,
      timestamp: new Date().toISOString(),
      isEncrypted: true,
      status: 'sent',
      attachmentType,
      voiceDuration
    };

    setMessages(prev => ({
      ...prev,
      [convId]: [...(prev[convId] || []), newMessage]
    }));

    setConversations(prev => prev.map(c => {
      if (c.id === convId) {
        return {
          ...c,
          lastMessage: newMessage,
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));

    // Simulate smart friendly auto-reply after 2.5 seconds
    setTimeout(() => {
      const autoReplies = [
        `Walaikum Assalam ${currentUser.name}! Thank you for your message. We appreciate your transparency. Let me discuss this with my parents and get back to you shortly.`,
        `Assalam-o-Alaikum! It's very reassuring to hear this. Could you share a bit more about your daily routine and lifestyle preferences?`,
        `Walaikum Assalam! That aligns very well with what we are looking for in a partner. May Allah SWT put barakah in this process.`
      ];
      const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];

      const replyMsg: ChatMessage = {
        id: `msg-reply-${Date.now()}`,
        conversationId: convId,
        senderId: receiverId,
        receiverId: currentUser.id,
        text: randomReply,
        timestamp: new Date().toISOString(),
        isEncrypted: true,
        status: 'delivered'
      };

      setMessages(prev => ({
        ...prev,
        [convId]: [...(prev[convId] || []), replyMsg]
      }));

      setConversations(prev => prev.map(c => {
        if (c.id === convId) {
          return {
            ...c,
            lastMessage: replyMsg,
            unreadCount: c.unreadCount + 1,
            updatedAt: new Date().toISOString()
          };
        }
        return c;
      }));

      setNotifications(prev => [
        {
          id: `notif-${Date.now()}`,
          userId: currentUser.id,
          type: 'message',
          title: `New Encrypted Message from ${otherUser.name}`,
          description: randomReply.substring(0, 75) + '...',
          timestamp: 'Just now',
          read: false,
          avatarUrl: otherUser.photos[0]?.url
        },
        ...prev
      ]);
    }, 2200);
  };

  const unlockContact = (profileId: string): boolean => {
    if (currentUser.subscriptionTier === 'free') {
      setUpgradePreselectedTier('gold');
      setIsUpgradeModalOpen(true);
      showToast('Unlock direct phone numbers with Gold or Diamond plan', 'info');
      return false;
    }

    if (!unlockedContacts.includes(profileId)) {
      setUnlockedContacts(prev => [...prev, profileId]);
      showToast('📞 Direct phone number unlocked with your Premium quota!', 'success');
    }
    return true;
  };

  const requestPhotoAccess = (profileId: string) => {
    if (!unlockedPhotos.includes(profileId)) {
      setUnlockedPhotos(prev => [...prev, profileId]);
      showToast('📸 Photo access permission granted!', 'success');
    }
  };

  const resolveReport = (reportId: string, action: 'action_taken' | 'dismissed', notes?: string) => {
    setAdminReports(prev => prev.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: action,
          actionNotes: notes || (action === 'action_taken' ? 'User disciplined/warned.' : 'Report dismissed after audit.')
        };
      }
      return r;
    }));
    showToast(`Report #${reportId} status marked as ${action.replace('_', ' ')}`, 'success');
  };

  const banUser = (userId: string, reason: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === userId) {
        return { ...p, isBanned: true, bannedReason: reason };
      }
      return p;
    }));
    showToast(`User ${userId} has been suspended/banned.`, 'error');
  };

  const unbanUser = (userId: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === userId) {
        return { ...p, isBanned: false, bannedReason: undefined };
      }
      return p;
    }));
    showToast(`User ${userId} reinstated.`, 'success');
  };

  const verifyUserProfile = (userId: string, approve: boolean, notes?: string) => {
    setProfiles(prev => prev.map(p => {
      if (p.id === userId) {
        return {
          ...p,
          verificationStatus: approve ? 'verified' : 'rejected',
          verifiedBadge: approve,
          phoneVerified: approve,
          cnicOrPassportProvided: approve
        };
      }
      return p;
    }));
    showToast(
      approve ? `✅ Profile verified with Official Blue Shield!` : `❌ Verification rejected. Reason: ${notes || 'Incomplete documents'}`,
      approve ? 'success' : 'error'
    );
  };

  const upgradeSubscription = (tier: SubscriptionTier) => {
    setCurrentUser(prev => ({
      ...prev,
      subscriptionTier: tier,
      subscriptionExpiresAt: '2027-08-18'
    }));
    setIsUpgradeModalOpen(false);

    try {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 }
      });
    } catch {
      // ignore
    }

    showToast(`🌟 Welcome to Dil Ka Rishta ${tier.toUpperCase()} Membership! Enjoy unlimited contacts & verified matching.`, 'success');
  };

  const sendSimulatedEmail = (emailData: Omit<EmailSimulation, 'id' | 'sentAt'>) => {
    const newEmail: EmailSimulation = {
      ...emailData,
      id: `em-${Date.now()}`,
      sentAt: new Date().toISOString()
    };
    setEmailSimulations(prev => [newEmail, ...prev]);
  };

  const updateGdprConsent = (consent: { accepted: boolean; analytics: boolean; marketing: boolean }) => {
    setGdprConsent(consent);
    localStorage.setItem('dkr_gdpr', JSON.stringify(consent));
    showToast('GDPR privacy preferences saved.', 'info');
  };

  const exportUserData = () => {
    const exportBundle = {
      platform: 'Dil Ka Rishta Matrimonial',
      exportTimestamp: new Date().toISOString(),
      gdprCompliance: 'EU GDPR / Data Protection Act 2018',
      userProfile: currentUser,
      proposalsSentAndReceived: proposals,
      activeConversationsCount: conversations.length,
      savedFavoritesCount: favorites.length,
      securityCertifications: {
        dataEncryption: 'AES-256 at Rest & In Transit',
        idVerificationType: 'NADRA CNIC / Passport Biometric Check',
        dataRetentionPolicy: 'Self-governed with 1-click erasure'
      }
    };

    const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dil_ka_rishta_my_data_${currentUser.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📁 Your GDPR personal data archive has been generated and downloaded.', 'success');
  };

  const requestAccountDeletion = () => {
    if (window.confirm('Are you sure you want to permanently erase your profile and all encrypted matrimonial records? This action is irreversible according to GDPR Right to be Forgotten.')) {
      localStorage.clear();
      showToast('Your account and personal data have been scheduled for immediate permanent deletion.', 'error');
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  const resetSearchFilters = () => {
    setSearchFilters(DEFAULT_FILTERS);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        profiles,
        setProfiles,
        proposals,
        conversations,
        activeConversationId,
        setActiveConversationId,
        messages,
        notifications,
        unreadNotificationCount,
        markNotificationsAsRead,
        favorites,
        toggleFavorite,
        sendProposal,
        respondToProposal,
        sendMessage,
        unlockedContacts,
        unlockContact,
        unlockedPhotos,
        requestPhotoAccess,
        isAdmin,
        setIsAdmin,
        adminReports,
        resolveReport,
        banUser,
        unbanUser,
        verifyUserProfile,
        upgradeSubscription,
        emailSimulations,
        sendSimulatedEmail,
        gdprConsent,
        updateGdprConsent,
        exportUserData,
        requestAccountDeletion,
        selectedProfileForModal,
        setSelectedProfileForModal,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        upgradePreselectedTier,
        setUpgradePreselectedTier,
        searchFilters,
        setSearchFilters,
        resetSearchFilters,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
