import React from 'react';
import { motion } from 'motion/react';
import { UserProfile } from '../types';
import { useApp } from '../context/AppContext';
import { 
  Heart, 
  ShieldCheck, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Lock, 
  Eye, 
  Sparkles, 
  CheckCircle2, 
  EyeOff
} from 'lucide-react';

interface ProfileCardProps {
  profile: UserProfile;
  onViewDetails: (profile: UserProfile) => void;
  onInitiateChat: (profile: UserProfile) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  onViewDetails,
  onInitiateChat
}) => {
  const { 
    currentUser, 
    favorites, 
    toggleFavorite, 
    proposals, 
    sendProposal,
    unlockedPhotos,
    requestPhotoAccess
  } = useApp();

  const isFavorited = favorites.includes(profile.id);
  const existingProposal = proposals.find(
    p => (p.senderId === currentUser.id && p.receiverId === profile.id) ||
         (p.senderId === profile.id && p.receiverId === currentUser.id)
  );

  const isPhotoBlurred = 
    profile.photoPrivacy === 'blurred' && 
    currentUser.subscriptionTier === 'free' &&
    !unlockedPhotos.includes(profile.id);

  const primaryPhoto = profile.photos.find(p => p.isPrimary)?.url || profile.photos[0]?.url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';

  const compatibility = profile.compatibilityScore || 90;

  return (
    <motion.div 
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-white border border-[#F2F2F2] rounded-2xl overflow-hidden shadow-sm group hover:border-[#F1BBD3] hover:shadow-xl transition-all flex flex-col"
    >
      {/* Top Image Container */}
      <div className="h-52 bg-[#F6F9FC] relative overflow-hidden flex items-center justify-center">
        <img
          src={primaryPhoto}
          alt={profile.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
          }}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isPhotoBlurred ? 'blur-md filter scale-110' : ''
          }`}
        />

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none z-10">
          {profile.movieInspiration && (
            <span className="bg-gradient-to-r from-[#EAA552] via-[#F4B400] to-[#E58D25] text-[#303746] text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md border border-white/40 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#303746] fill-[#303746]" />
              <span>Movie & Book Cast Special</span>
            </span>
          )}

          {profile.isOnline && (
            <span className="bg-emerald-500/90 text-white px-2 py-0.5 rounded text-[10px] font-bold shadow-xs flex items-center gap-1 backdrop-blur-xs w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              <span>ONLINE</span>
            </span>
          )}
        </div>

        {/* 100% In-Person Verified Badge on Bottom-Left of Photo */}
        {profile.inPersonVerified && (
          <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
            <span className="bg-black/65 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md border border-white/20 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% IN-PERSON VERIFIED</span>
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <span className="bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-[#C61162] shadow-sm flex items-center gap-1 border border-[#F1BBD3]">
            <Heart className="w-2.5 h-2.5 fill-[#C61162] animate-heart-beat-subtle" />
            <span>{compatibility}% MATCH</span>
          </span>
        </div>

        {/* Blurred Photo Shield Overlay */}
        {isPhotoBlurred && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-black/45 backdrop-blur-xs">
            <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-1 text-white">
              <EyeOff className="w-4 h-4" />
            </div>
            <p className="text-white text-xs font-semibold drop-shadow-sm">Photo Protected by Candidate</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                requestPhotoAccess(profile.id);
              }}
              className="mt-2 px-3 py-1 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-[10px] font-bold uppercase rounded-md shadow-sm transition-colors cursor-pointer"
            >
              Request Access
            </button>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-[#303746] text-sm flex items-center gap-1.5">
                <span>{profile.name}, {profile.age}</span>
              </h4>
              <p className="text-xs text-[#8F9BB3] mt-0.5">
                {profile.occupation} • {profile.city}
              </p>
            </div>
            {profile.isOnline && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" title="Active Now"></span>
            )}
          </div>

          {/* Key tags pill group */}
          <div className="flex flex-wrap gap-1 text-[11px] pt-1">
            <span className="px-2 py-0.5 rounded bg-[#FAE6EF] text-[#C61162] font-semibold border border-[#F1BBD3]">
              {profile.sect}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#F6F9FC] text-[#303746] font-medium border border-[#F2F2F2]">
              {profile.highestEducation}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#F6F9FC] text-[#303746] font-medium border border-[#F2F2F2]">
              {profile.maritalStatus === 'never_married' ? 'Never Married' : profile.maritalStatus}
            </span>
          </div>

          <p className="text-xs text-[#8F9BB3] line-clamp-2 italic leading-relaxed pt-1">
            "{profile.aboutMe}"
          </p>
        </div>

        {/* Action Controls */}
        <div className="space-y-2 pt-2 border-t border-[#F2F2F2]">
          <div className="flex gap-2">
            {existingProposal ? (
              <button
                onClick={() => onInitiateChat(profile)}
                className={`flex-1 text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  existingProposal.status === 'accepted'
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-[#FAE6EF] text-[#C61162] border border-[#F1BBD3]'
                }`}
              >
                {existingProposal.status === 'accepted' ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Chat Directly</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#C61162]" />
                    <span>Proposal Sent</span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => sendProposal(profile.id)}
                className="flex-1 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-all shadow-2xs cursor-pointer flex items-center justify-center gap-1.5 group/btn"
              >
                <Heart className="w-3 h-3 fill-white group-hover/btn:animate-heart-throb transition-transform" />
                <span>Send Interest</span>
              </button>
            )}

            <button
              onClick={() => toggleFavorite(profile.id)}
              className={`w-10 bg-[#F6F9FC] border border-[#F2F2F2] flex items-center justify-center rounded-lg transition-all cursor-pointer group/fav hover:scale-105 active:scale-95 ${
                isFavorited ? 'text-[#C61162] border-[#F1BBD3] bg-[#FAE6EF]' : 'text-[#8F9BB3] hover:text-[#C61162] hover:border-[#F1BBD3]'
              }`}
              title={isFavorited ? 'Remove from favorites' : 'Like and bookmark candidate'}
            >
              <Heart className={`w-4 h-4 transition-transform ${
                isFavorited 
                  ? 'fill-[#C61162] animate-heart-throb' 
                  : 'group-hover/fav:animate-heart-throb group-hover/fav:fill-[#FAE6EF]'
              }`} />
            </button>
          </div>

          <button
            onClick={() => onViewDetails(profile)}
            className="w-full py-1.5 rounded-lg border border-[#F2F2F2] hover:bg-[#F6F9FC] text-[#303746] hover:text-[#C61162] text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Full Biodata</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
