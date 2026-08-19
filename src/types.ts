export type Gender = 'male' | 'female';
export type MaritalStatus = 'never_married' | 'divorced' | 'widowed' | 'annulled' | 'awaiting_divorce';
export type ProfileCreatedFor = 'self' | 'son' | 'daughter' | 'brother' | 'sister' | 'friend' | 'relative';
export type PhotoPrivacy = 'public' | 'blurred' | 'request_only';
export type SubscriptionTier = 'free' | 'gold' | 'diamond' | 'vip';
export type VerificationStatus = 'verified' | 'pending' | 'unverified' | 'rejected';

export interface UserPhoto {
  id: string;
  url: string;
  isPrimary: boolean;
  isApproved: boolean;
  caption?: string;
}

export interface FamilyDetails {
  familyType: 'nuclear' | 'joint';
  familyValues: 'traditional' | 'moderate' | 'liberal' | 'religious';
  fatherOccupation: string;
  motherOccupation: string;
  brothers: number;
  marriedBrothers: number;
  sisters: number;
  marriedSisters: number;
  familyOriginCity: string;
  financialStatus: 'middle_class' | 'upper_middle' | 'affluent' | 'elite';
}

export interface PartnerPreferences {
  ageRange: [number, number];
  heightRange: [string, string];
  maritalStatus: MaritalStatus[];
  religions: string[];
  sects: string[];
  castes: string[];
  educationLevels: string[];
  professions: string[];
  cities: string[];
  countries: string[];
  dietaryPreferences: string[];
  willingToRelocate: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  phone: string;
  name: string;
  gender: Gender;
  age: number;
  dateOfBirth: string;
  createdFor: ProfileCreatedFor;
  maritalStatus: MaritalStatus;
  
  // Religion & Community
  religion: string;
  sect: string;
  caste: string;
  motherTongue: string;
  religiousPractice: 'very_practicing' | 'practicing' | 'moderate' | 'spiritual' | 'liberal';
  
  // Physical & Lifestyle
  height: string; // e.g. "5 ft 8 in / 173 cm"
  complexion?: string;
  diet: 'halal_only' | 'vegetarian' | 'non_vegetarian' | 'vegan';
  smoking: 'no' | 'occasionally' | 'yes';
  bodyType: 'slim' | 'average' | 'athletic' | 'heavy';
  
  // Location
  city: string;
  state: string;
  country: string;
  citizenship: string;
  residencyStatus: 'citizen' | 'permanent_resident' | 'work_visa' | 'student';
  
  // Education & Career
  highestEducation: string; // e.g. "MBBS / MD", "M.S. in Computer Science"
  educationInstitute: string; // e.g. "King Edward Medical University"
  occupation: string; // e.g. "Senior Consultant Cardiologist"
  employedIn: 'private_company' | 'government' | 'business_owner' | 'self_employed' | 'defense' | 'not_working';
  companyName: string;
  annualIncome: string; // e.g. "$120,000 / PKR 45-60 Lakhs"
  
  // Bio & Personality
  aboutMe: string;
  aboutFamily: string;
  hobbies: string[];
  
  // Photos & Privacy
  photos: UserPhoto[];
  photoPrivacy: PhotoPrivacy;
  blurPhotosForNonPremium: boolean;
  unlockedPhotosForUserIds?: string[];
  
  // Verification
  verificationStatus: VerificationStatus;
  verifiedBadge: boolean;
  cnicOrPassportProvided: boolean;
  phoneVerified: boolean;
  inPersonVerified: boolean;
  
  // Family Info
  familyDetails: FamilyDetails;
  
  // Expectations
  partnerPreferences: PartnerPreferences;
  
  // Account meta
  subscriptionTier: SubscriptionTier;
  subscriptionExpiresAt?: string;
  isOnline: boolean;
  lastActive: string;
  createdAt: string;
  isBanned?: boolean;
  bannedReason?: string;
  reportCount?: number;
  contactViewedUserIds?: string[];
  compatibilityScore?: number;
  
  // Movie / Romantic Cast Special
  castCategory?: 'off_campus' | 'my_fault' | 'maxton_hall' | 'through_my_window' | 'romantic_movies';
  movieInspiration?: string;
  characterRole?: string;
}

export interface RishtaProposal {
  id: string;
  senderId: string;
  receiverId: string;
  status: 'pending' | 'accepted' | 'declined' | 'cancelled';
  sentAt: string;
  updatedAt: string;
  message?: string;
  senderProfile?: UserProfile;
  receiverProfile?: UserProfile;
  canViewContact: boolean;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isEncrypted: boolean;
  status: 'sent' | 'delivered' | 'read';
  attachmentType?: 'text' | 'photo' | 'voice' | 'contact_card' | 'proposal_card';
  attachmentUrl?: string;
  voiceDuration?: number; // in seconds
}

export interface Conversation {
  id: string;
  participantIds: [string, string];
  otherUser: UserProfile;
  lastMessage?: ChatMessage;
  unreadCount: number;
  updatedAt: string;
  isLocked: boolean; // if requires subscription or mutual match
  encryptionKeyFingerprint: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'rishta_request' | 'rishta_accepted' | 'profile_view' | 'message' | 'admin_alert' | 'email_digest' | 'verification_update';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  avatarUrl?: string;
  data?: Record<string, any>;
}

export interface EmailSimulation {
  id: string;
  toEmail: string;
  toName: string;
  subject: string;
  templateType: 'match_alert' | 'rishta_received' | 'rishta_accepted' | 'weekly_digest' | 'verification_success' | 'security_alert';
  previewSnippet: string;
  sentAt: string;
  htmlContent: string;
}

export interface AdminReport {
  id: string;
  reporterId: string;
  reporterName: string;
  reportedUserId: string;
  reportedUserName: string;
  reason: 'fake_profile' | 'inappropriate_photo' | 'harassment' | 'scam_solicitation' | 'misleading_info' | 'other';
  description: string;
  status: 'pending' | 'reviewed' | 'action_taken' | 'dismissed';
  createdAt: string;
  actionNotes?: string;
}

export interface SearchFilterState {
  keyword: string;
  gender: 'all' | 'male' | 'female';
  ageMin: number;
  ageMax: number;
  maritalStatus: string;
  religion: string;
  sect: string;
  caste: string;
  country: string;
  city: string;
  education: string;
  profession: string;
  minIncome: string;
  heightMin: string;
  photoOnly: boolean;
  verifiedOnly: boolean;
  castFilter?: string;
  sortBy: 'relevance' | 'newest' | 'compatibility' | 'age_asc' | 'age_desc';
}
