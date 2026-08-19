import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { ProfileCard } from '../components/ProfileCard';
import { DownloadAppModal } from '../components/DownloadAppModal';
import { AnimatedDropdown } from '../components/AnimatedDropdown';
import { 
  Search, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Users, 
  ArrowRight, 
  Star, 
  Crown, 
  EyeOff, 
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUp,
  SlidersHorizontal,
  X,
  Smartphone,
  Calendar,
  MapPin,
  Flame,
  Shield,
  Eye,
  MessageCircle,
  Award,
  Download,
  PhoneCall,
  CheckCircle,
  UserCheck
} from 'lucide-react';

interface HomeViewProps {
  onNavigateToMatches: () => void;
  onViewDetails: (profile: UserProfile) => void;
  onInitiateChat: (profile: UserProfile) => void;
  onOpenProfileWizard: () => void;
  onOpenPlans: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToMatches,
  onViewDetails,
  onInitiateChat,
  onOpenProfileWizard,
  onOpenPlans
}) => {
  const { profiles, searchFilters, setSearchFilters } = useApp();

  // Quick Hero Search Form State
  const [heroGender, setHeroGender] = useState<'female' | 'male'>('female');
  const [heroAgeMin, setHeroAgeMin] = useState(22);
  const [heroAgeMax, setHeroAgeMax] = useState(32);
  const [heroSect, setHeroSect] = useState('all');
  const [heroCity, setHeroCity] = useState('all');

  // Privacy demo toggle state
  const [selectedPrivacyOption, setSelectedPrivacyOption] = useState<'blurred' | 'verified_only' | 'public'>('blurred');

  // Selected story for modal inspection
  const [selectedStory, setSelectedStory] = useState<any | null>(null);

  // Download App Modal state
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters(prev => ({
      ...prev,
      gender: heroGender,
      ageMin: heroAgeMin,
      ageMax: heroAgeMax,
      sect: heroSect,
      city: heroCity
    }));
    onNavigateToMatches();
  };

  const featuredProfiles = profiles.slice(0, 4);
  const romanticCastProfiles = profiles.filter(p => p.castCategory || p.movieInspiration).slice(0, 4);

  // Romantic Couples & Cast Spotlight Data
  const successStoryCards = [
    {
      id: 'story-1',
      names: 'Nick & Noah',
      movieTag: 'My Fault (Culpa Mía)',
      city: 'Madrid / Marbella, Spain',
      weddingDate: 'Nikah Ceremony 2025',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      story: 'From fierce passion and high-octane racing to steadfast devotion. Our families connected with mutual respect and built a relationship grounded in unconditional loyalty and protective love.'
    },
    {
      id: 'story-2',
      names: 'Garrett & Hannah',
      movieTag: 'Off-Campus (The Deal)',
      city: 'Boston / Hastings, USA',
      weddingDate: 'Autumn 2024',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      story: 'What started with study tutoring and witty banter turned into an unbreakable lifetime bond. Garrett\'s dedication and Hannah\'s musical spirit united our families seamlessly.'
    },
    {
      id: 'story-3',
      names: 'James & Ruby',
      movieTag: 'Maxton Hall: The World Between Us',
      city: 'Oxford & London, UK',
      weddingDate: 'Spring 2025',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      story: 'Bridging high-society heritage and Oxford academic honors through genuine sincerity, intellect, and steadfast commitment. A union blessed with profound mutual respect.'
    },
    {
      id: 'story-4',
      names: 'Ares & Raquel',
      movieTag: 'Through My Window (A Través de mi Ventana)',
      city: 'Barcelona, Spain',
      weddingDate: 'Nikah Verified 2025',
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80',
      isCenterPhone: true,
      story: 'Our match was made through verified matrimonial profiling! The Greek God heir and the creative author discovered each other’s genuine values and tied the knot in Barcelona.'
    },
    {
      id: 'story-5',
      names: 'Logan & Grace',
      movieTag: 'Off-Campus (The Mistake)',
      city: 'Boston, Massachusetts',
      weddingDate: 'Winter 2024',
      image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
      story: 'Patience, dedication, and true loyalty won the day. Finding someone with genuine athletic integrity and creative warmth made our family union effortless.'
    },
    {
      id: 'story-6',
      names: 'Conrad & Isabel',
      movieTag: 'The Summer I Turned Pretty',
      city: 'Cousins Beach / California',
      weddingDate: 'Summer 2025',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      story: 'A lifelong connection nurtured through the years. We found our forever sanctuary together with our families\' wholehearted blessings and deen orientation.'
    },
    {
      id: 'story-7',
      names: 'Dean & Allie',
      movieTag: 'Off-Campus (The Score)',
      city: 'Cambridge & New York',
      weddingDate: 'August 2024',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
      story: 'Sophistication, laughter, and an undeniable devotion that inspired everyone around us. Verified compatibility brought our dream wedding to life.'
    },
    {
      id: 'story-8',
      names: 'Hayes & Solène',
      movieTag: 'The Idea of You',
      city: 'London / Los Angeles',
      weddingDate: 'January 2025',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      story: 'Music, fine art, and quiet vulnerability bonded our souls despite the whirlwind of celebrity life. Dil Ka Rishta verified privacy made safe communication possible.'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-x-hidden bg-white relative">
      
      {/* 1. HERO & QUICK SEARCH SECTION WITH BRIDE & GROOM MATRIMONIAL ATMOSPHERE */}
      <section className="relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden">
        
        {/* Matrimonial Background Wallpaper with High-Contrast Soft Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center -z-20 opacity-15 scale-105 pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=80')`
          }}
        ></div>
        
        {/* Soft Multi-tone Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white -z-10 pointer-events-none"></div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FAE6EF]/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F3E2EA]/40 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            
            {/* Verified Badge Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAE6EF] border border-[#F1BBD3] text-[#C61162] text-xs font-bold shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#C61162]" />
              <span>Pakistan & South Asia's Premier 100% In-Person Verified Matrimony</span>
            </div>

            {/* Title with Gradient Text */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-[1.15] text-[#303746]">
              Where True Hearts Find <br className="hidden sm:inline" />
              <span className="gradient-primary-text">
                Blessed Rishtas
              </span>
            </h1>

            {/* Floating Speech Bubble */}
            <div className="inline-block mx-auto mt-1">
              <div className="bg-[#FAE6EF] border border-[#F1BBD3] px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-semibold text-[#303746] shadow-sm">
                <Heart className="w-4 h-4 fill-[#C61162] text-[#C61162] animate-heart-throb" />
                <span>Over 2,000,000+ verified Pakistani individuals & families united!</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#8F9BB3] leading-relaxed font-sans max-w-2xl mx-auto">
              Connect safely with genuine, in-person verified matrimonial candidates. Enjoy strict photo privacy, end-to-end encryption, and dedicated family matchmaking.
            </p>
          </div>

          {/* Quick Search Widget Card */}
          <div className="mt-8 max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-[#F2F2F2] text-[#303746]">
            <form onSubmit={handleHeroSearch} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#F2F2F2] pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C61162] uppercase tracking-wider">
                  <Search className="w-4 h-4 text-[#C61162]" />
                  <span>Instant Matrimonial Quick Search</span>
                </div>
                <span className="text-[11px] text-[#8F9BB3] font-medium hidden sm:inline">
                  2,000,000+ Active Profiles
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                {/* Looking For */}
                <div>
                  <label className="text-[#303746] font-semibold block mb-1">Looking For</label>
                  <AnimatedDropdown
                    value={heroGender}
                    onChange={(val) => setHeroGender(val as 'female' | 'male')}
                    options={[
                      { value: 'female', label: 'Bride (Female)', badge: 'Verified' },
                      { value: 'male', label: 'Groom (Male)', badge: 'Verified' }
                    ]}
                    size="sm"
                  />
                </div>

                {/* Age Range */}
                <div>
                  <label className="text-[#303746] font-semibold block mb-1">Age Range</label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      value={heroAgeMin}
                      onChange={(e) => setHeroAgeMin(parseInt(e.target.value) || 20)}
                      className="w-1/2 p-2 bg-[#F6F9FC] border border-[#F2F2F2] rounded-lg font-medium text-[#303746] focus:ring-2 focus:ring-[#C61162] focus:bg-white focus:outline-none text-xs"
                      placeholder="Min"
                    />
                    <span className="text-[#8F9BB3]">-</span>
                    <input
                      type="number"
                      value={heroAgeMax}
                      onChange={(e) => setHeroAgeMax(parseInt(e.target.value) || 35)}
                      className="w-1/2 p-2 bg-[#F6F9FC] border border-[#F2F2F2] rounded-lg font-medium text-[#303746] focus:ring-2 focus:ring-[#C61162] focus:bg-white focus:outline-none text-xs"
                      placeholder="Max"
                    />
                  </div>
                </div>

                {/* Sect / Religion */}
                <div>
                  <label className="text-[#303746] font-semibold block mb-1">Sect / Community</label>
                  <AnimatedDropdown
                    value={heroSect}
                    onChange={(val) => setHeroSect(val)}
                    options={[
                      { value: 'all', label: 'All Sects / Open' },
                      { value: 'Sunni / Hanafi', label: 'Sunni / Hanafi' },
                      { value: 'Sunni', label: 'Sunni' },
                      { value: 'Shia / Ithna Ashari', label: 'Shia / Ithna Ashari' },
                      { value: 'Shia', label: 'Shia' },
                      { value: 'Ahle Hadith', label: 'Ahle Hadith' }
                    ]}
                    size="sm"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="text-[#303746] font-semibold block mb-1">City / Region</label>
                  <AnimatedDropdown
                    value={heroCity}
                    onChange={(val) => setHeroCity(val)}
                    searchable={true}
                    options={[
                      { value: 'all', label: 'All Cities & Overseas' },
                      { value: 'Lahore', label: 'Lahore', badge: 'PK' },
                      { value: 'Islamabad', label: 'Islamabad / Rawalpindi', badge: 'PK' },
                      { value: 'Karachi', label: 'Karachi', badge: 'PK' },
                      { value: 'Dubai', label: 'Dubai / UAE', badge: 'UAE' },
                      { value: 'London', label: 'London / UK', badge: 'UK' },
                      { value: 'Dallas', label: 'Dallas / USA', badge: 'USA' }
                    ]}
                    size="sm"
                  />
                </div>
              </div>

              {/* Submit & Secondary CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs text-[#8F9BB3]">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>2M+ Verified Members</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#C61162]" />
                    <span>Photo Blur Security</span>
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group/search"
                >
                  <Heart className="w-4 h-4 fill-white group-hover/search:animate-heart-throb transition-transform" />
                  <span>Search Verified Rishtas</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (.stats - Gradient Background with Pure White Text) */}
      <section className="gradient-primary-bg py-12 px-4 sm:px-6 lg:px-8 text-white shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">2,000,000+</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Verified Candidates</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">240,000+</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Blessed Unions</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">100%</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">In-Person Verification</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">4.9 / 5.0</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Family Trust Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED & PREMIUM RISHTA PROFILES SECTION (Matching User Request & Mobile Showcase) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Description, Download Button */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#303746] tracking-tight leading-[1.12] font-sans">
              Verified & Premium <br />
              <span className="text-[#C61162]">Rishta</span> Profiles
            </h2>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans max-w-xl">
              Discover profiles for serious matchmaking across Lahore, Karachi, Islamabad, and 150+ countries. Every profile emphasizes genuine marriage intent. Prefer Verified profiles — Dil Ka Rishta uses phone, CNIC, and selfie verification so families can trust doctors, professionals, and educated life partners.
            </p>

            <div className="pt-2">
              <button
                onClick={() => setIsDownloadModalOpen(true)}
                className="px-7 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Download App</span>
              </button>
            </div>
          </div>

          {/* Right Column: Dual Smartphone Mobile Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
            
            {/* Background Ambient Glow */}
            <div className="absolute inset-0 bg-radial from-[#FAE6EF]/80 via-transparent to-transparent rounded-full blur-2xl -z-10"></div>

            {/* Back Phone (Female Profile - Nature Green Garden Background) */}
            <div className="absolute left-6 sm:left-12 bottom-6 w-52 sm:w-60 h-[360px] sm:h-[420px] bg-slate-900 rounded-[38px] p-2.5 shadow-2xl border-4 border-slate-800 transform -rotate-6 transition-all duration-500 overflow-hidden flex flex-col justify-between">
              
              {/* Back Phone Top Bar */}
              <div className="relative z-20 flex items-center justify-between px-3 pt-2 text-white">
                <span className="text-xs font-bold tracking-tight font-sans">Explore</span>
                <div className="w-12 h-2.5 bg-black/60 rounded-full mx-auto"></div>
                <div className="w-4"></div>
              </div>

              {/* Back Phone Screen Content */}
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
                alt="Female Verified Candidate"
                className="absolute inset-0 w-full h-full object-cover object-top filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
            </div>

            {/* Foreground Phone (Ahmad - 27 Doctor, Lahore B&W Portrait as in Screenshot) */}
            <div className="relative z-20 w-64 sm:w-72 h-[440px] sm:h-[500px] bg-black rounded-[44px] p-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] border-[5px] border-slate-900 overflow-hidden flex flex-col justify-between ml-16 sm:ml-24">
              
              {/* Foreground Phone Top Notch & Navigation Bar */}
              <div className="relative z-30 flex items-center justify-between px-3 pt-2 text-white">
                <span className="text-sm font-extrabold tracking-tight font-sans">Explore</span>
                
                {/* Camera punch hole */}
                <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 mx-auto"></div>
                
                {/* Sliders Filter Icon */}
                <button 
                  onClick={onNavigateToMatches}
                  className="p-1 text-white hover:text-[#FAE6EF] transition-colors cursor-pointer"
                  title="Filter Profiles"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* B&W Handsome Portrait of Ahmad with glasses */}
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                alt="Ahmad - Verified Doctor Profile"
                className="absolute inset-0 w-full h-full object-cover object-center filter grayscale contrast-110 brightness-95"
              />

              {/* Soft Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/40"></div>

              {/* Bottom Candidate Details Overlay Card */}
              <div className="relative z-30 mt-auto p-2 text-white space-y-2.5">
                
                {/* Name, Verified Checks & Badges */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-bold font-sans tracking-wide">
                      Ahmad- 27
                    </h3>
                    
                    {/* Dual Blue Verification Badge */}
                    <div className="flex items-center -space-x-1">
                      <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/90">
                    <span>Doctor, Lahore 🇵🇰</span>
                    
                    {/* Gold Membership Pill */}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EAA552] text-[#303746] text-[10px] font-bold shadow-xs">
                      <span>Gold</span>
                      <Crown className="w-3 h-3 fill-[#303746]" />
                    </span>
                  </div>
                </div>

                {/* Bottom App Interaction Controls */}
                <div className="flex items-center justify-between pt-1">
                  {/* Pass / Close Button */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="w-10 h-10 rounded-full bg-white text-[#C61162] flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[2.5]" />
                  </button>

                  {/* Profile Details Drawer Indicator */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="flex flex-col items-center text-white/80 hover:text-white transition-colors cursor-pointer group"
                  >
                    <ChevronsUp className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform" />
                    <span className="text-[9px] font-medium tracking-tight">profile details</span>
                  </button>

                  {/* Heart / Connect Button */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="w-10 h-10 rounded-full bg-[#C61162] hover:bg-[#9A0E4C] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <Heart className="w-5 h-5 fill-white text-white" />
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. FINDING YOUR PERFECT MATCH JUST GOT EASIER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Tilted Dynamic Couple Cards with Floating Hearts */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[440px]">
            
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FAE6EF] via-[#F3E2EA] to-transparent rounded-3xl blur-2xl -z-10"></div>

            {/* Back Card: Warm Amber / Gold Accent */}
            <div className="absolute w-52 sm:w-64 h-72 sm:h-88 bg-gradient-to-br from-[#EAA552] to-[#E58D25] rounded-3xl p-3 shadow-xl transform rotate-8 hover:rotate-6 transition-all duration-500 overflow-hidden flex flex-col justify-end translate-x-10 sm:translate-x-14 translate-y-2 border-2 border-white/80">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                alt="Traditional Bride Portrait"
                className="absolute inset-0 w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="relative z-10 text-white p-2">
                <span className="text-[10px] bg-[#EAA552] text-[#303746] font-bold px-2 py-0.5 rounded-full uppercase">
                  Verified Candidate
                </span>
              </div>
            </div>

            {/* Front Card: Crimson Pink */}
            <div className="relative w-56 sm:w-68 h-76 sm:h-92 bg-gradient-to-br from-[#C61162] via-[#C41459] to-[#9A0E4C] rounded-3xl p-3 shadow-2xl transform -rotate-6 hover:-rotate-3 transition-all duration-500 overflow-hidden flex flex-col justify-end -translate-x-4 sm:-translate-x-8 border-2 border-white">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                alt="Groom Portrait"
                className="absolute inset-0 w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="relative z-10 text-white p-2">
                <span className="text-[10px] bg-white/20 backdrop-blur-md text-white font-bold px-2 py-0.5 rounded-full uppercase">
                  100% In-Person Verified
                </span>
              </div>
            </div>

            {/* Floating Top-Left Heart Badge */}
            <div className="absolute top-2 left-6 sm:left-12 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-[#F1BBD3] animate-float-slow z-20">
              <Heart className="w-6 h-6 fill-[#C61162] text-[#C61162] animate-heart-throb" />
            </div>

            {/* Floating Bottom-Left Heart Badge */}
            <div className="absolute bottom-2 left-4 sm:left-8 w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center border border-[#F1BBD3] animate-float-reverse z-20">
              <Heart className="w-7 h-7 fill-[#C61162] text-[#C61162] animate-heart-throb" />
            </div>
          </div>

          {/* Right: Content & CTA */}
          <div className="lg:col-span-6 space-y-5 text-left pl-0 lg:pl-6">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#303746] tracking-tight leading-[1.12] font-sans">
              Finding Your <span className="text-[#C61162]">Perfect</span> <br className="hidden sm:inline" />
              <span className="text-[#C61162]">Match</span> Just Got Easier
            </h2>

            <p className="text-sm sm:text-base text-[#8F9BB3] leading-relaxed font-sans max-w-lg">
              Meet more potential matches faster, browse thousands of verified profiles, and start meaningful connections with a simple Dil Ki Baat.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={onNavigateToMatches}
                className="px-8 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Verified Matches</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenProfileWizard}
                className="px-6 py-3.5 bg-[#FAE6EF] hover:bg-[#F1BBD3] text-[#C61162] text-sm font-bold rounded-xl border border-[#F1BBD3] transition-all cursor-pointer"
              >
                Create Free Biodata
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. DIL KA RISHTA VIP SECTION (.vip-section-wrapper - Soft Pink-Lavender Background #F3E2EA) */}
      <section className="relative bg-[#F3E2EA] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-y border-[#F1BBD3]">
        
        {/* Floating Crown Silhouette Watermarks in Background */}
        <div className="absolute top-6 left-12 text-[#C41459]/10 transform -rotate-12 animate-float-slow pointer-events-none select-none">
          <Crown className="w-24 h-24" />
        </div>
        <div className="absolute bottom-6 left-1/3 text-[#C41459]/8 transform rotate-6 animate-float-reverse pointer-events-none select-none">
          <Crown className="w-20 h-20" />
        </div>
        <div className="absolute top-10 right-16 text-[#C41459]/10 transform rotate-12 animate-float-slow pointer-events-none select-none">
          <Crown className="w-28 h-28" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Crown-Topped Couple Image Composition */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[420px] sm:min-h-[480px]">
              
              {/* Main Top Center Couple Card with Crown on top */}
              <div className="relative z-20 flex flex-col items-center">
                <div className="mb-[-14px] z-30 text-[#C41459]">
                  <Crown className="w-12 h-12 fill-[#C41459] drop-shadow-md" />
                </div>
                <div className="w-48 sm:w-60 h-44 sm:h-52 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=80"
                    alt="VIP Couple Portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Bottom Two Flanking Couple Cards */}
              <div className="flex items-end justify-center gap-4 sm:gap-6 mt-[-30px] z-10 w-full">
                
                {/* Bottom Left Couple with Crown */}
                <div className="flex flex-col items-center">
                  <div className="mb-[-10px] z-30 text-[#C41459]">
                    <Crown className="w-8 h-8 fill-[#C41459]" />
                  </div>
                  <div className="w-36 sm:w-44 h-44 sm:h-52 rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80"
                      alt="VIP Royal Couple"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Bottom Right Couple with Crown */}
                <div className="flex flex-col items-center">
                  <div className="mb-[-10px] z-30 text-[#C41459]">
                    <Crown className="w-8 h-8 fill-[#C41459]" />
                  </div>
                  <div className="w-32 sm:w-40 h-38 sm:h-46 rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                      alt="VIP Bride & Groom"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Dil Ka Rishta VIP Content & Verified Feature Checklist */}
            <div className="lg:col-span-6 space-y-6 text-left pl-0 lg:pl-4">
              <div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-[#303746] font-sans tracking-tight">
                  Dil Ka Rishta <span className="text-[#C41459] font-serif">VIP</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#303746] leading-relaxed mt-4 max-w-xl font-normal">
                  Premium personalized matchmaking with dedicated consultants for serious proposals, executive families, and Overseas Pakistanis who want handpicked, confidential introductions.
                </p>
              </div>

              {/* 5 Feature Points with VIP Rose Checkmarks */}
              <div className="space-y-3.5 text-xs sm:text-sm text-[#303746] font-medium">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C41459] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>Dedicated and experienced matchmaking experts</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C41459] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>Assured meetings with handpicked matches</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C41459] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>VIP Matchmakers deliver 5 times higher success rates</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C41459] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>Option of keeping your profile info 100% confidential</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C41459] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>VIP Matchmakers will send curated matches every week</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenPlans}
                  className="px-8 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
                >
                  <Crown className="w-4 h-4 text-[#EAA552]" />
                  <span>Connect With A VIP Matchmaker</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. "FIND LOVE, YOUR WAY" SECTION (.find-love - Soft Blush Pink Background #FAE6EF) */}
      <section className="bg-[#FAE6EF] py-20 px-4 sm:px-6 lg:px-8 border-y border-[#F1BBD3]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#303746] font-sans tracking-tight">
              Find <span className="text-[#C61162]">Love</span>, Your Way
            </h2>
            <p className="text-xs sm:text-sm text-[#303746] leading-relaxed font-medium">
              Flexible matchmaking built around your comfort, privacy preferences, and family traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_12px_rgba(242,242,242,0.3)] border border-white space-y-4 hover:translate-y-[-4px] transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#FAE6EF] flex items-center justify-center text-[#C61162]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">100% In-Person Verification</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Our verification agents visit candidates and review NADRA/CNIC identity documents so you interact exclusively with authentic profiles.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_12px_rgba(242,242,242,0.3)] border border-white space-y-4 hover:translate-y-[-4px] transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#FAE6EF] flex items-center justify-center text-[#C61162]">
                <EyeOff className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">Sovereign Photo Privacy</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Keep your portrait shielded with dynamic photo blurring. Grant viewing access strictly to proposals and candidates you approve.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_12px_rgba(242,242,242,0.3)] border border-white space-y-4 hover:translate-y-[-4px] transition-all">
              <div className="w-14 h-14 rounded-2xl bg-[#FAE6EF] flex items-center justify-center text-[#C61162]">
                <Crown className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">Dedicated VIP Consultants</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Connect with personalized matchmakers who handpick compatible proposals and arrange respectful family introductions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECURITY & PRIVACY SECTION (.security-privacy) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAE6EF] text-[#C61162] text-xs font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              <span>Uncompromised Protection</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#303746] tracking-tight leading-[1.15]">
              Full Control Over <br />
              <span className="text-[#C61162]">Security & Privacy</span>
            </h2>

            <p className="text-sm text-[#8F9BB3] leading-relaxed">
              We understand the sensitive nature of matrimonial biodatas. You determine exactly who sees your picture, contact details, and career information.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-[#303746] font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>GDPR & ISO-grade encrypted data protection</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#303746] font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Instant photo unblur toggle on approval</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#303746] font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>End-to-end encrypted chats and phone masking</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Privacy Setting Demo Card Container (#F6F9FC) */}
          <div className="lg:col-span-6 bg-[#F6F9FC] p-6 sm:p-8 rounded-3xl border border-[#F2F2F2] shadow-sm space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#303746]">
              Interactive Privacy Demo
            </h4>

            {/* Option 1: Blurred Shield */}
            <div 
              onClick={() => setSelectedPrivacyOption('blurred')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'blurred'
                  ? 'bg-white border border-[#303746] shadow-sm'
                  : 'bg-white border border-transparent hover:border-[#F2F2F2]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FAE6EF] flex items-center justify-center text-[#C61162]">
                  <EyeOff className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#303746]">Photo Blur Shield (Recommended)</p>
                  <p className="text-[11px] text-[#8F9BB3]">Your picture is blurred to all users until you accept interest</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                selectedPrivacyOption === 'blurred' ? 'border-[#303746]' : 'border-[#8F9BB3]'
              }`}>
                {selectedPrivacyOption === 'blurred' && <div className="w-2 h-2 rounded-full bg-[#303746]"></div>}
              </div>
            </div>

            {/* Option 2: Verified Only */}
            <div 
              onClick={() => setSelectedPrivacyOption('verified_only')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'verified_only'
                  ? 'bg-white border border-[#303746] shadow-sm'
                  : 'bg-white border border-transparent hover:border-[#F2F2F2]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FAE6EF] flex items-center justify-center text-[#C61162]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#303746]">100% In-Person Verified Only</p>
                  <p className="text-[11px] text-[#8F9BB3]">Visible only to members verified by field agents</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                selectedPrivacyOption === 'verified_only' ? 'border-[#303746]' : 'border-[#8F9BB3]'
              }`}>
                {selectedPrivacyOption === 'verified_only' && <div className="w-2 h-2 rounded-full bg-[#303746]"></div>}
              </div>
            </div>

            {/* Option 3: Public to All Members */}
            <div 
              onClick={() => setSelectedPrivacyOption('public')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'public'
                  ? 'bg-white border border-[#303746] shadow-sm'
                  : 'bg-white border border-transparent hover:border-[#F2F2F2]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F6F9FC] flex items-center justify-center text-[#8F9BB3]">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#303746]">Standard Visibility</p>
                  <p className="text-[11px] text-[#8F9BB3]">Visible to all registered candidates</p>
                </div>
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                selectedPrivacyOption === 'public' ? 'border-[#303746]' : 'border-[#8F9BB3]'
              }`}>
                {selectedPrivacyOption === 'public' && <div className="w-2 h-2 rounded-full bg-[#303746]"></div>}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. TRENDING & HIGH COMPATIBILITY VERIFIED CANDIDATES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#303746] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C61162]/20 border border-[#C61162]/40 text-[#FAE6EF] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#EAA552] animate-pulse" />
                <span>Featured Verified Candidates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Trending & High-Compatibility Profiles
              </h2>
              <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-2xl">
                Explore in-depth verified profiles with complete education, family background, and verified matrimonial credentials.
              </p>
            </div>

            <button
              onClick={() => {
                setSearchFilters(prev => ({ ...prev, castFilter: 'all_romantic_casts' }));
                onNavigateToMatches();
              }}
              className="px-4 py-2 rounded-xl bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer group/cast hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#EAA552]" />
              <span>View All Featured Profiles</span>
              <ArrowRight className="w-4 h-4 group-hover/cast:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {romanticCastProfiles.map((profile) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onViewDetails={onViewDetails}
                onInitiateChat={onInitiateChat}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERIFIED CANDIDATE RECOMMENDATIONS (.profiles-section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C61162]">Verified Recommendations</span>
              <span className="px-2 py-0.5 rounded-full bg-[#FAE6EF] text-[#C61162] text-[10px] font-bold">Updated Live</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#303746] mt-1">
              Recently Joined Compatible Profiles
            </h2>
          </div>

          <button
            onClick={onNavigateToMatches}
            className="px-4 py-2 rounded-xl border border-[#F1BBD3] hover:bg-[#FAE6EF] text-[#C61162] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer group/matches hover:scale-105"
          >
            <Heart className="w-3.5 h-3.5 fill-[#C61162] text-[#C61162] group-hover/matches:animate-heart-throb transition-transform" />
            <span>Explore All Matches</span>
            <ArrowRight className="w-4 h-4 group-hover/matches:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onViewDetails={onViewDetails}
              onInitiateChat={onInitiateChat}
            />
          ))}
        </div>
      </section>

      {/* 9. SUCCESS STORIES CAROUSEL & HORIZONTAL GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header with Pakistan Flag Badge */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center justify-center p-1 px-2.5 rounded-full bg-[#FAE6EF] border border-[#F1BBD3] text-base shadow-2xs">
            <span>🇵🇰</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#303746] font-sans tracking-tight">
            Blessed Success Stories
          </h2>

          <p className="text-xs sm:text-sm text-[#8F9BB3] leading-relaxed font-sans">
            Hear from those whose lives have been transformed by Dil Ka Rishta. Verified stories of lifelong companionship.
          </p>
        </div>

        {/* Horizontal Continuous Reel */}
        <div className="relative">
          <div className="flex items-center gap-4 overflow-x-auto pb-6 pt-2 px-2 no-scrollbar snap-x snap-mandatory">
            {successStoryCards.map((item) => {
              if (item.isCenterPhone) {
                return (
                  /* Center Smartphone Frame */
                  <div
                    key={item.id}
                    onClick={() => setSelectedStory(item)}
                    className="shrink-0 w-56 sm:w-64 h-80 sm:h-96 rounded-3xl p-2 bg-[#303746] border-4 border-[#303746] shadow-2xl relative overflow-hidden flex flex-col justify-between group cursor-pointer hover:scale-105 transition-all duration-300 snap-center"
                  >
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full z-20"></div>

                    <img
                      src={item.image}
                      alt={item.names}
                      className="absolute inset-0 w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-2xl"></div>

                    <div className="relative z-10 mt-auto p-3 text-white">
                      <div className="flex flex-wrap items-center gap-1 mb-1">
                        <span className="text-[9px] bg-[#C61162] text-white font-bold px-2 py-0.5 rounded-full uppercase inline-block">
                          Featured Union
                        </span>
                        {item.movieTag && (
                          <span className="text-[9px] bg-[#EAA552] text-[#303746] font-bold px-1.5 py-0.5 rounded-full inline-block">
                            {item.movieTag}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold font-sans text-base leading-tight">
                        {item.names}
                      </h3>
                      <p className="text-[11px] text-white/80 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#EAA552]" />
                        <span>{item.city}</span>
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                /* Standard Couple Wedding Card */
                <div
                  key={item.id}
                  onClick={() => setSelectedStory(item)}
                  className="shrink-0 w-44 sm:w-52 h-72 sm:h-88 rounded-2xl relative overflow-hidden bg-slate-900 shadow-md hover:shadow-xl group cursor-pointer hover:scale-105 transition-all duration-300 snap-center border border-[#F2F2F2] flex flex-col justify-end"
                >
                  <img
                    src={item.image}
                    alt={item.names}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

                  <div className="relative z-10 p-3.5 text-white">
                    {item.movieTag && (
                      <span className="text-[9px] bg-white/20 backdrop-blur-xs text-white font-semibold px-2 py-0.5 rounded-full inline-block mb-1 border border-white/20">
                        {item.movieTag}
                      </span>
                    )}
                    <h3 className="font-bold font-sans text-sm leading-snug">
                      {item.names}
                    </h3>
                    <p className="text-[11px] text-white/80 mt-0.5 font-normal">
                      {item.city}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonial Modal */}
        {selectedStory && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#F1BBD3] animate-in zoom-in-95">
              <div className="relative h-64 bg-[#303746]">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.names}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#303746]/90 via-[#303746]/30 to-transparent"></div>
                <button
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified Union
                    </span>
                    {selectedStory.movieTag && (
                      <span className="px-2 py-0.5 rounded-full bg-[#EAA552] text-[#303746] text-[10px] font-bold">
                        {selectedStory.movieTag}
                      </span>
                    )}
                    <span className="text-[11px] text-white/90">{selectedStory.weddingDate}</span>
                  </div>
                  <h3 className="text-xl font-bold font-serif">{selectedStory.names}</h3>
                  <p className="text-xs text-white/80">{selectedStory.city}</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-[#303746] leading-relaxed italic">
                  "{selectedStory.story}"
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[#F2F2F2] text-xs">
                  <span className="text-[#8F9BB3]">Connected through Dil Ka Rishta Verified System</span>
                  <button
                    onClick={() => {
                      setSelectedStory(null);
                      onOpenProfileWizard();
                    }}
                    className="text-[#C61162] font-bold hover:underline cursor-pointer"
                  >
                    Find Your Partner &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 10. DOWNLOAD BANNER (.download-banner - Solid #C61162 with Heart Watermarks & White Text) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#C61162] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C61162]">
          
          {/* Heart Watermarks Overlay (15% opacity) */}
          <div className="absolute top-0 right-0 w-96 h-96 opacity-15 pointer-events-none select-none">
            <Heart className="w-full h-full fill-white text-white" />
          </div>
          <div className="absolute -bottom-10 left-10 w-48 h-48 opacity-15 pointer-events-none select-none">
            <Heart className="w-full h-full fill-white text-white" />
          </div>

          <div className="space-y-2 max-w-xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider border border-white/30">
              Download Dil Ka Rishta App
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-white">
              Ab Hogi Apki Shaadi
            </h2>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans">
              Join millions of educated families finding verified rishtas in Pakistan and across the diaspora directly from your mobile phone.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 relative z-10">
            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="px-6 py-3.5 bg-white text-[#C61162] hover:bg-[#FAE6EF] text-xs font-bold rounded-xl shadow-md transition-all text-center cursor-pointer hover:scale-105 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download App</span>
            </button>
            <button
              onClick={onOpenPlans}
              className="px-6 py-3.5 bg-[#9A0E4C] hover:bg-[#7e0a3d] text-white text-xs font-bold rounded-xl shadow-md transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 hover:scale-105 border border-white/30"
            >
              <Crown className="w-4 h-4 text-[#EAA552]" />
              <span>Explore VIP Membership</span>
            </button>
          </div>
        </div>
      </section>

      {/* Floating Scroll To Top Button (matching screenshot bottom right) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-linear-to-tr from-[#C61162] to-[#E5487B] hover:from-[#9A0E4C] hover:to-[#C61162] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all border-2 border-white/80 cursor-pointer group"
        title="Scroll to Top"
      >
        <ChevronUp className="w-5 h-5 stroke-[2.8] group-hover:-translate-y-0.5 transition-transform" />
      </button>

      {/* Download App Modal */}
      <DownloadAppModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

    </div>
  );
};

