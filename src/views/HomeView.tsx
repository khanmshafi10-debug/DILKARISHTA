import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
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
  UserCheck,
  Play,
  Pause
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

  // Success Stories Auto-Rotation Carousel State
  const [activeStoryIdx, setActiveStoryIdx] = useState(3);
  const [isStoryAutoplay, setIsStoryAutoplay] = useState(true);
  const [isStoryHovered, setIsStoryHovered] = useState(false);
  const storiesContainerRef = useRef<HTMLDivElement>(null);

  // Download App Modal state
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  // Cinematic Scroll Animation & Depth Parallax Hooks
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const heroParallaxY = useTransform(scrollYProgress, [0, 0.25], [0, 35]);
  const heroParallaxBg = useTransform(scrollYProgress, [0, 0.35], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.85]);

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setShowScrollTop(latest > 350);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const featuredProfiles = profiles.filter(p => !p.castCategory && !p.movieInspiration).slice(0, 4);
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

  // Auto-rotate success stories carousel
  useEffect(() => {
    if (!isStoryAutoplay || isStoryHovered || selectedStory) return;
    const timer = setInterval(() => {
      setActiveStoryIdx((prev) => (prev + 1) % successStoryCards.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isStoryAutoplay, isStoryHovered, selectedStory, successStoryCards.length]);

  // Smooth scroll sync with active story
  useEffect(() => {
    if (storiesContainerRef.current) {
      const container = storiesContainerRef.current;
      const activeChild = container.children[activeStoryIdx] as HTMLElement;
      if (activeChild) {
        const scrollLeft = activeChild.offsetLeft - (container.clientWidth / 2) + (activeChild.clientWidth / 2);
        container.scrollTo({
          left: Math.max(0, scrollLeft),
          behavior: 'smooth'
        });
      }
    }
  }, [activeStoryIdx]);

  const handleNextStory = () => {
    setActiveStoryIdx((prev) => (prev + 1) % successStoryCards.length);
  };

  const handlePrevStory = () => {
    setActiveStoryIdx((prev) => (prev - 1 + successStoryCards.length) % successStoryCards.length);
  };

  return (
    <div className="overflow-x-hidden bg-white relative">
      
      {/* 🚀 CINEMATIC TOP SCROLL PROGRESS BAR */}
      <motion.div 
        style={{ scaleX }} 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C61162] via-[#EAA552] to-[#C61162] origin-left z-50 shadow-[0_0_15px_rgba(198,17,98,0.7)]" 
      />

      {/* 1. HERO & QUICK SEARCH SECTION WITH BRIDE & GROOM MATRIMONIAL ATMOSPHERE */}
      <section className="w-full bg-white relative pt-8 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden">
        
        {/* Matrimonial Background Wallpaper with High-Contrast Soft Overlay & Parallax Depth */}
        <motion.div 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=80')`,
            y: heroParallaxBg
          }}
          className="absolute inset-0 bg-cover bg-center -z-20 opacity-20 scale-105 pointer-events-none transition-transform duration-1000"
        ></motion.div>
        
        {/* Soft Multi-tone Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white -z-10 pointer-events-none"></div>

        {/* Ambient Romantic Glow Orbs with Parallax Depth */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-10 w-96 h-96 bg-[#FAE6EF]/70 rounded-full blur-3xl pointer-events-none -z-10"
        />
        <motion.div 
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 w-96 h-96 bg-[#F3E2EA]/60 rounded-full blur-3xl pointer-events-none -z-10"
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-[#EAA552]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

        <motion.div 
          style={{ y: heroParallaxY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto relative z-10 space-y-10"
        >
          
          {/* Top Hero Grid: Left Content & Right Bride/Groom Visual Montage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Heading, Trust Tag & Verified Match Badge */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5 text-left"
            >
              
              {/* Verified Badge Pill */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FAE6EF] to-[#FFF0F5] border border-[#F1BBD3] text-[#C61162] text-xs font-bold shadow-xs"
              >
                <ShieldCheck className="w-4 h-4 text-[#C61162]" />
                <span>Pakistan & Global Overseas 100% In-Person Verified Matrimony</span>
              </motion.div>

              {/* Title with Gradient Text */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight leading-[1.12] text-[#303746]">
                Where True Hearts Find <br />
                <span className="gradient-primary-text">
                  Blessed Rishtas
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-sans max-w-xl">
                Connect safely with genuine, in-person verified matrimonial candidates. Enjoy strict photo privacy, end-to-end encryption, and dedicated family matchmaking across Pakistan, UAE, UK & USA.
              </p>

              {/* Social Proof & Trust Counter Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 w-full">
                <motion.div 
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-[#F1BBD3] shadow-xs cursor-default transition-shadow hover:shadow-md"
                >
                  <div className="w-8 h-8 rounded-full bg-[#FAE6EF] flex items-center justify-center text-[#C61162] shrink-0">
                    <Heart className="w-4 h-4 fill-[#C61162]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#303746]">2,000,000+</p>
                    <p className="text-[10px] text-[#8F9BB3] font-medium truncate">Verified Candidates</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-[#F1BBD3] shadow-xs cursor-default transition-shadow hover:shadow-md"
                >
                  <div className="w-8 h-8 rounded-full bg-[#FFF5EB] flex items-center justify-center text-[#EAA552] shrink-0">
                    <Crown className="w-4 h-4 fill-[#EAA552]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#303746]">240,000+</p>
                    <p className="text-[10px] text-[#8F9BB3] font-medium truncate">Blessed Unions</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.03, y: -2 }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-[#F1BBD3] shadow-xs cursor-default transition-shadow hover:shadow-md"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#303746]">100% In-Person</p>
                    <p className="text-[10px] text-[#8F9BB3] font-medium truncate">CNIC & NADRA Checked</p>
                  </div>
                </motion.div>
              </div>

            </motion.div>

            {/* Right Column: High-Impact Bride & Groom Romantic Visual Showcase */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[440px] w-full overflow-hidden sm:overflow-visible py-4"
            >
              
              {/* Decorative Background Radial Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FAE6EF] via-[#FCE4EC] to-[#FFF5EB] rounded-3xl blur-2xl -z-10"></div>

              {/* Groom Card (Left / Flanking back) */}
              <motion.div 
                whileHover={{ scale: 1.04, rotate: -4 }}
                className="absolute left-2 sm:left-4 top-2 sm:top-4 w-36 xs:w-44 sm:w-52 h-56 xs:h-64 sm:h-76 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-slate-900 transform -rotate-8 transition-all duration-500 group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                  alt="Verified Groom Portrait"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[9px] bg-emerald-600/90 text-white font-extrabold px-2 py-0.5 rounded-full uppercase flex items-center gap-1 w-fit shadow-xs">
                    <ShieldCheck className="w-2.5 h-2.5" /> Verified Groom
                  </span>
                  <p className="text-xs font-bold mt-1">Zayn, 28</p>
                  <p className="text-[10px] text-white/80">Doctor • Islamabad 🇵🇰</p>
                </div>
              </motion.div>

              {/* Bride Card (Right / Overlapping Foreground) */}
              <motion.div 
                whileHover={{ scale: 1.04, rotate: 1 }}
                className="relative z-20 ml-10 xs:ml-16 sm:ml-20 w-40 xs:w-48 sm:w-56 h-64 xs:h-72 sm:h-84 rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(198,17,98,0.25)] border-2 sm:border-4 border-white bg-slate-900 transform rotate-4 transition-all duration-500 group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                  alt="Verified Bride in Royal Red and Gold Lehenga"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[9px] bg-[#C61162] text-white font-extrabold px-2 py-0.5 rounded-full uppercase flex items-center gap-1 w-fit shadow-xs">
                    <Crown className="w-2.5 h-2.5 text-[#EAA552]" /> Verified Bride
                  </span>
                  <p className="text-xs font-bold mt-1">Ayla, 25</p>
                  <p className="text-[10px] text-white/80">Software Architect • Lahore 🇵🇰</p>
                </div>
              </motion.div>

              {/* Floating Heart Blessing Badge */}
              <div className="absolute -bottom-2 left-2 sm:left-12 z-30 bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-lg border border-[#F1BBD3] flex items-center gap-1.5 sm:gap-2 animate-badge-bounce">
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#C61162] text-[#C61162] animate-heart-throb" />
                <span className="text-[10px] sm:text-[11px] font-bold text-[#303746]">Nikah Mubarak ❤️</span>
              </div>

              {/* Floating Overseas Verification Pill */}
              <div className="absolute -top-3 right-1 sm:right-6 z-30 bg-gradient-to-r from-[#C61162] to-[#9A0E4C] text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full shadow-md text-[9px] sm:text-[10px] font-extrabold flex items-center gap-1 animate-float-slow">
                <Sparkles className="w-3 h-3 text-[#EAA552]" />
                <span>100% Modest & Safe</span>
              </div>

            </motion.div>

          </div>

          {/* Quick Search Widget Card with Glassmorphism & Excited Dropdown Animation */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-[0_16px_45px_rgba(48,55,70,0.08)] border border-[#F1BBD3]/70 text-[#303746] relative overflow-hidden"
          >
            
            {/* Ambient Shimmer Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 animate-dropdown-shimmer"></div>

            <form onSubmit={handleHeroSearch} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#F2F2F2] pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#C61162] uppercase tracking-wider">
                  <Search className="w-4 h-4 text-[#C61162]" />
                  <span>Instant Matrimonial Quick Search</span>
                </div>
                <span className="text-[11px] text-[#8F9BB3] font-semibold hidden sm:inline">
                  2,000,000+ Active Profiles Online
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                {/* Looking For */}
                <div>
                  <label className="text-[#303746] font-semibold block mb-1">Looking For</label>
                  <AnimatedDropdown
                    value={heroGender}
                    onChange={(val) => setHeroGender(val as 'female' | 'male')}
                    icon={Heart}
                    variant="glass"
                    options={[
                      { value: 'female', label: 'Bride (Female)', badge: 'Verified 👑', celebrate: true },
                      { value: 'male', label: 'Groom (Male)', badge: 'Verified 👑', celebrate: true }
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
                      className="flex-1 min-w-0 p-2 bg-[#F6F9FC] border border-[#F2F2F2] rounded-xl font-medium text-[#303746] focus:ring-2 focus:ring-[#C61162] focus:bg-white focus:outline-none text-xs transition-all shadow-xs text-center"
                      placeholder="Min"
                    />
                    <span className="text-[#8F9BB3] font-bold shrink-0">-</span>
                    <input
                      type="number"
                      value={heroAgeMax}
                      onChange={(e) => setHeroAgeMax(parseInt(e.target.value) || 35)}
                      className="flex-1 min-w-0 p-2 bg-[#F6F9FC] border border-[#F2F2F2] rounded-xl font-medium text-[#303746] focus:ring-2 focus:ring-[#C61162] focus:bg-white focus:outline-none text-xs transition-all shadow-xs text-center"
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
                    icon={Sparkles}
                    variant="glass"
                    options={[
                      { value: 'all', label: 'All Sects / Open' },
                      { value: 'Sunni / Hanafi', label: 'Sunni / Hanafi', badge: 'Major' },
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
                    icon={MapPin}
                    variant="glass"
                    options={[
                      { value: 'all', label: 'All Cities & Overseas' },
                      { value: 'Lahore', label: 'Lahore', badge: 'PK' },
                      { value: 'Islamabad', label: 'Islamabad / Rawalpindi', badge: 'PK' },
                      { value: 'Karachi', label: 'Karachi', badge: 'PK' },
                      { value: 'Dubai', label: 'Dubai / UAE', badge: 'UAE', celebrate: true },
                      { value: 'London', label: 'London / UK', badge: 'UK', celebrate: true },
                      { value: 'Dallas', label: 'Dallas / USA', badge: 'USA', celebrate: true }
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
                  className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-[#C61162] via-[#C41459] to-[#9A0E4C] hover:from-[#9A0E4C] hover:to-[#7E0B3E] text-white text-xs sm:text-sm font-bold rounded-2xl shadow-[0_6px_20px_rgba(198,17,98,0.3)] hover:shadow-[0_8px_25px_rgba(198,17,98,0.4)] hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer group/search"
                >
                  <Heart className="w-4 h-4 fill-white group-hover/search:animate-heart-throb transition-transform" />
                  <span>Search Verified Rishtas</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. STATS SECTION (.stats - Gradient Background with Pure White Text & Scroll Reveal) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full gradient-primary-bg py-12 sm:py-14 px-4 sm:px-6 lg:px-8 text-white shadow-sm border-b border-[#F1BBD3]/30 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="space-y-1 transition-transform"
            >
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">2,000,000+</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Verified Candidates</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="space-y-1 transition-transform"
            >
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">240,000+</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Blessed Unions</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="space-y-1 transition-transform"
            >
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">100%</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">In-Person Verification</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="space-y-1 transition-transform"
            >
              <div className="text-3xl sm:text-5xl font-extrabold tracking-tight">4.9 / 5.0</div>
              <div className="text-xs sm:text-sm font-medium text-white/90 uppercase tracking-wider">Family Trust Rating</div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 3. VERIFIED & PREMIUM RISHTA PROFILES SECTION (Matching User Request & Mobile Showcase) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#FAF7F9] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F1BBD3]/30 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Description, Download Button */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#303746] tracking-tight leading-[1.12] font-sans">
              Verified & Premium <br />
              <span className="text-[#C61162]">Rishta</span> Profiles
            </h2>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans max-w-xl">
              Discover profiles for serious matchmaking across Lahore, Karachi, Islamabad, and 150+ countries. Every profile emphasizes genuine marriage intent. Prefer Verified profiles — Dil Ka Rishta uses phone, CNIC, and selfie verification so families can trust doctors, professionals, and educated life partners.
            </p>

            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsDownloadModalOpen(true)}
                className="px-7 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Download App</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Dual Smartphone Mobile Showcase with 3D Depth */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[520px] w-full overflow-hidden sm:overflow-visible py-4"
          >
            
            {/* Background Ambient Glow */}
            <div className="absolute inset-0 bg-radial from-[#FAE6EF]/80 via-transparent to-transparent rounded-full blur-2xl -z-10"></div>

            {/* Back Phone (Female Profile - Nature Green Garden Background) */}
            <motion.div 
              whileHover={{ rotate: -3, scale: 1.02 }}
              className="absolute left-2 xs:left-6 sm:left-12 bottom-4 sm:bottom-6 w-40 xs:w-48 sm:w-60 h-[290px] xs:h-[340px] sm:h-[420px] bg-slate-900 rounded-[28px] sm:rounded-[38px] p-2 sm:p-2.5 shadow-2xl border-2 sm:border-4 border-slate-800 transform -rotate-6 transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              
              {/* Back Phone Top Bar */}
              <div className="relative z-20 flex items-center justify-between px-2.5 pt-1.5 sm:px-3 sm:pt-2 text-white">
                <span className="text-[10px] sm:text-xs font-bold tracking-tight font-sans">Explore</span>
                <div className="w-8 sm:w-12 h-2 sm:h-2.5 bg-black/60 rounded-full mx-auto"></div>
                <div className="w-3 sm:w-4"></div>
              </div>

              {/* Back Phone Screen Content */}
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
                alt="Female Verified Candidate"
                className="absolute inset-0 w-full h-full object-cover object-top filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
            </motion.div>

            {/* Foreground Phone (Ahmad - 27 Doctor, Lahore B&W Portrait as in Screenshot) */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="relative z-20 w-48 xs:w-56 sm:w-72 h-[350px] xs:h-[410px] sm:h-[500px] bg-black rounded-[32px] sm:rounded-[44px] p-2.5 sm:p-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] border-3 sm:border-[5px] border-slate-900 overflow-hidden flex flex-col justify-between ml-10 xs:ml-14 sm:ml-24"
            >
              
              {/* Foreground Phone Top Notch & Navigation Bar */}
              <div className="relative z-30 flex items-center justify-between px-2.5 pt-1.5 sm:px-3 sm:pt-2 text-white">
                <span className="text-xs sm:text-sm font-extrabold tracking-tight font-sans">Explore</span>
                
                {/* Camera punch hole */}
                <div className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-slate-900 border border-slate-700 mx-auto"></div>
                
                {/* Sliders Filter Icon */}
                <button 
                  onClick={onNavigateToMatches}
                  className="p-1 text-white hover:text-[#FAE6EF] transition-colors cursor-pointer"
                  title="Filter Profiles"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
              <div className="relative z-30 mt-auto p-1.5 sm:p-2 text-white space-y-1.5 sm:space-y-2.5">
                
                {/* Name, Verified Checks & Badges */}
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm sm:text-base font-bold font-sans tracking-wide">
                      Ahmad- 27
                    </h3>
                    
                    {/* Dual Blue Verification Badge */}
                    <div className="flex items-center -space-x-1">
                      <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-xs">
                        <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[3]" />
                      </div>
                      <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-xs">
                        <Check className="w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[3]" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-white/90">
                    <span className="truncate">Doctor, Lahore 🇵🇰</span>
                    
                    {/* Gold Membership Pill */}
                    <span className="inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-[#EAA552] text-[#303746] text-[9px] sm:text-[10px] font-bold shadow-xs">
                      <span>Gold</span>
                      <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#303746]" />
                    </span>
                  </div>
                </div>

                {/* Bottom App Interaction Controls */}
                <div className="flex items-center justify-between pt-1">
                  {/* Pass / Close Button */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white text-[#C61162] flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </button>

                  {/* Profile Details Drawer Indicator */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="flex flex-col items-center text-white/80 hover:text-white transition-colors cursor-pointer group"
                  >
                    <ChevronsUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:-translate-y-0.5 transition-transform" />
                    <span className="text-[8px] sm:text-[9px] font-medium tracking-tight">profile details</span>
                  </button>

                  {/* Heart / Connect Button */}
                  <button 
                    onClick={onNavigateToMatches}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#C61162] hover:bg-[#9A0E4C] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
                  >
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white" />
                  </button>
                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>
      </motion.section>

      {/* 4. FINDING YOUR PERFECT MATCH JUST GOT EASIER SECTION */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Tilted Dynamic Couple Cards with Floating Hearts */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: -30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[320px] sm:min-h-[440px] w-full overflow-hidden sm:overflow-visible py-4"
          >
            
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FAE6EF] via-[#F3E2EA] to-transparent rounded-3xl blur-2xl -z-10"></div>

            {/* Back Card: Warm Amber / Gold Accent */}
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.03 }}
              className="absolute w-40 xs:w-48 sm:w-64 h-56 xs:h-68 sm:h-88 bg-gradient-to-br from-[#EAA552] to-[#E58D25] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 shadow-xl transform rotate-8 transition-all duration-500 overflow-hidden flex flex-col justify-end translate-x-6 xs:translate-x-10 sm:translate-x-14 translate-y-2 border-2 border-white/80"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                alt="Traditional Bride Portrait"
                className="absolute inset-0 w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="relative z-10 text-white p-1.5 sm:p-2">
                <span className="text-[9px] sm:text-[10px] bg-[#EAA552] text-[#303746] font-bold px-2 py-0.5 rounded-full uppercase">
                  Verified Candidate
                </span>
              </div>
            </motion.div>

            {/* Front Card: Crimson Pink */}
            <motion.div 
              whileHover={{ rotate: -2, scale: 1.03 }}
              className="relative w-44 xs:w-52 sm:w-68 h-60 xs:h-72 sm:h-92 bg-gradient-to-br from-[#C61162] via-[#C41459] to-[#9A0E4C] rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 shadow-2xl transform -rotate-6 transition-all duration-500 overflow-hidden flex flex-col justify-end -translate-x-2 xs:-translate-x-4 sm:-translate-x-8 border-2 border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                alt="Groom Portrait"
                className="absolute inset-0 w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="relative z-10 text-white p-1.5 sm:p-2">
                <span className="text-[9px] sm:text-[10px] bg-white/20 backdrop-blur-md text-white font-bold px-2 py-0.5 rounded-full uppercase">
                  100% In-Person Verified
                </span>
              </div>
            </motion.div>

            {/* Floating Top-Left Heart Badge */}
            <div className="absolute top-2 left-2 sm:left-12 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white shadow-xl flex items-center justify-center border border-[#F1BBD3] animate-float-slow z-20">
              <Heart className="w-4 h-4 sm:w-6 sm:h-6 fill-[#C61162] text-[#C61162] animate-heart-throb" />
            </div>

            {/* Floating Bottom-Left Heart Badge */}
            <div className="absolute bottom-2 left-2 sm:left-8 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl flex items-center justify-center border border-[#F1BBD3] animate-float-reverse z-20">
              <Heart className="w-5 h-5 sm:w-7 sm:h-7 fill-[#C61162] text-[#C61162] animate-heart-throb" />
            </div>
          </motion.div>

          {/* Right: Content & CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#303746] tracking-tight leading-[1.15] font-sans">
              Finding Your Perfect Match <br />
              <span className="text-[#C61162]">Just Got Easier</span>
            </h2>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-sans max-w-xl">
              Dil Ka Rishta connects compatible individuals through thoughtful questions, mutual preferences, and shared values. Verified profiles allow families to connect with confidence.
            </p>

            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsDownloadModalOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Download App</span>
              </motion.button>
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* 5. DIL KA RISHTA VIP SECTION (.vip-section-wrapper - Soft Pink-Lavender Background #F3E2EA) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#F3E2EA] py-18 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F1BBD3] relative overflow-hidden"
      >
        
        {/* Floating Crown Silhouette Watermarks in Background with Parallax Float */}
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
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[480px] w-full overflow-hidden sm:overflow-visible py-4"
            >
              
              {/* Main Top Center Couple Card with Crown on top */}
              <motion.div 
                whileHover={{ scale: 1.04, y: -4 }}
                className="relative z-20 flex flex-col items-center cursor-pointer transition-all duration-300"
              >
                <div className="mb-[-12px] sm:mb-[-14px] z-30 text-[#C41459]">
                  <Crown className="w-9 h-9 sm:w-12 sm:h-12 fill-[#C41459] drop-shadow-md animate-pulse" />
                </div>
                <div className="w-40 xs:w-48 sm:w-60 h-36 xs:h-44 sm:h-52 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-3 sm:border-4 border-white bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=80"
                    alt="VIP Couple Portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Bottom Two Flanking Couple Cards */}
              <div className="flex items-end justify-center gap-2 xs:gap-4 sm:gap-6 mt-[-20px] xs:mt-[-30px] z-10 w-full">
                
                {/* Bottom Left Couple with Crown */}
                <motion.div 
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="flex flex-col items-center cursor-pointer transition-all duration-300"
                >
                  <div className="mb-[-8px] sm:mb-[-10px] z-30 text-[#C41459]">
                    <Crown className="w-6 h-6 sm:w-8 sm:h-8 fill-[#C41459]" />
                  </div>
                  <div className="w-28 xs:w-36 sm:w-44 h-34 xs:h-44 sm:h-52 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80"
                      alt="VIP Royal Couple"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Bottom Right Couple with Crown */}
                <motion.div 
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="flex flex-col items-center cursor-pointer transition-all duration-300"
                >
                  <div className="mb-[-8px] sm:mb-[-10px] z-30 text-[#C41459]">
                    <Crown className="w-6 h-6 sm:w-8 sm:h-8 fill-[#C41459]" />
                  </div>
                  <div className="w-26 xs:w-32 sm:w-40 h-30 xs:h-38 sm:h-46 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                      alt="VIP Bride & Groom"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

              </div>
            </motion.div>

            {/* Right: Dil Ka Rishta VIP Content & Verified Feature Checklist */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="lg:col-span-6 space-y-6 text-left pl-0 lg:pl-4"
            >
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
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onOpenPlans}
                  className="px-8 py-3.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer inline-flex items-center gap-2"
                >
                  <Crown className="w-4 h-4 text-[#EAA552]" />
                  <span>Connect With A VIP Matchmaker</span>
                </motion.button>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* 6. "FIND LOVE, YOUR WAY" SECTION (.find-love - Clean White with Elevated Pearl Cards) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden"
      >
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
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FAF7F9] p-8 rounded-3xl border border-[#F1BBD3]/50 space-y-4 shadow-2xs hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-xs border border-[#F1BBD3]/40 flex items-center justify-center text-[#C61162]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">100% In-Person Verification</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Our verification agents visit candidates and review NADRA/CNIC identity documents so you interact exclusively with authentic profiles.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FAF7F9] p-8 rounded-3xl border border-[#F1BBD3]/50 space-y-4 shadow-2xs hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-xs border border-[#F1BBD3]/40 flex items-center justify-center text-[#C61162]">
                <EyeOff className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">Sovereign Photo Privacy</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Keep your portrait shielded with dynamic photo blurring. Grant viewing access strictly to proposals and candidates you approve.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FAF7F9] p-8 rounded-3xl border border-[#F1BBD3]/50 space-y-4 shadow-2xs hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-xs border border-[#F1BBD3]/40 flex items-center justify-center text-[#C61162]">
                <Crown className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#303746]">Dedicated VIP Consultants</h3>
              <p className="text-xs text-[#303746]/80 leading-relaxed">
                Connect with personalized matchmakers who handpick compatible proposals and arrange respectful family introductions.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 7. SECURITY & PRIVACY SECTION (.security-privacy - Modern Slate Accent Background #F8FAFC) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#F8FAFC] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#EDF2F7] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 space-y-5 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAE6EF] text-[#C61162] text-xs font-bold uppercase tracking-wider border border-[#F1BBD3]/40">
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
          </motion.div>

          {/* Right: Interactive Privacy Setting Demo Card Container (Clean White Card) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-4"
          >
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#303746]">
              Interactive Privacy Demo
            </h4>

            {/* Option 1: Blurred Shield */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedPrivacyOption('blurred')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'blurred'
                  ? 'bg-[#FAF7F9] border border-[#303746] shadow-xs'
                  : 'bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0]'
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
            </motion.div>

            {/* Option 2: Verified Only */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedPrivacyOption('verified_only')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'verified_only'
                  ? 'bg-[#FAF7F9] border border-[#303746] shadow-xs'
                  : 'bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0]'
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
            </motion.div>

            {/* Option 3: Public to All Members */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedPrivacyOption('public')}
              className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between ${
                selectedPrivacyOption === 'public'
                  ? 'bg-[#FAF7F9] border border-[#303746] shadow-xs'
                  : 'bg-[#F8FAFC] border border-transparent hover:border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#8F9BB3]">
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
            </motion.div>

          </motion.div>
        </div>
      </motion.section>

      {/* 8. TRENDING & HIGH COMPATIBILITY VERIFIED CANDIDATES */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-white py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            whileHover={{ scale: 1.005 }}
            className="bg-[#303746] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden transition-all"
          >
            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-end justify-between mb-8 gap-4">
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

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchFilters(prev => ({ ...prev, castFilter: 'all_romantic_casts' }));
                  onNavigateToMatches();
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer group/cast shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EAA552]" />
                <span>View All Featured Profiles</span>
                <ArrowRight className="w-4 h-4 group-hover/cast:translate-x-0.5 transition-transform" />
              </motion.button>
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
          </motion.div>
        </div>
      </motion.section>

      {/* 9. VERIFIED CANDIDATE RECOMMENDATIONS (.profiles-section - Soft Pearl Rose Background #FAF7F9) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#FAF7F9] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F1BBD3]/30 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C61162]">Verified Recommendations</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FAE6EF] text-[#C61162] text-[10px] font-bold border border-[#F1BBD3]/40">Updated Live</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#303746] mt-1">
                Recently Joined Compatible Profiles
              </h2>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNavigateToMatches}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#F1BBD3] bg-white hover:bg-[#FAE6EF] text-[#C61162] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer group/matches shadow-2xs shrink-0"
            >
              <Heart className="w-3.5 h-3.5 fill-[#C61162] text-[#C61162] group-hover/matches:animate-heart-throb transition-transform" />
              <span>Explore All Matches</span>
              <ArrowRight className="w-4 h-4 group-hover/matches:translate-x-0.5 transition-transform" />
            </motion.button>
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
        </div>
      </motion.section>

      {/* 10. SUCCESS STORIES CAROUSEL & HORIZONTAL GALLERY (Clean White Background) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#F2F2F2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header with Pakistan Flag Badge & Autoplay Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
            <div className="text-center sm:text-left space-y-2">
              <div className="inline-flex items-center justify-center p-1 px-2.5 rounded-full bg-[#FAE6EF] border border-[#F1BBD3] text-base shadow-2xs">
                <span>🇵🇰</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#303746] font-sans tracking-tight">
                Blessed Success Stories
              </h2>

              <p className="text-xs sm:text-sm text-[#8F9BB3] leading-relaxed font-sans max-w-xl">
                Hear from those whose lives have been transformed by Dil Ka Rishta. Verified stories of lifelong companionship.
              </p>
            </div>

            {/* Auto-Rotation Controls */}
            <div className="flex items-center justify-center sm:justify-end gap-2.5">
              <button
                onClick={() => setIsStoryAutoplay(!isStoryAutoplay)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer shadow-2xs ${
                  isStoryAutoplay 
                    ? 'bg-[#FAE6EF] border-[#F1BBD3] text-[#C61162]' 
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
                title={isStoryAutoplay ? 'Pause auto-rotation' : 'Resume auto-rotation'}
              >
                {isStoryAutoplay ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-[#C61162]" />
                    <span>Auto-Rotating</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C61162] animate-pulse"></span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-slate-600" />
                    <span>Play Auto-Rotate</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevStory}
                  className="w-8 h-8 rounded-full bg-white border border-[#F1BBD3] text-[#C61162] hover:bg-[#FAE6EF] flex items-center justify-center shadow-2xs cursor-pointer hover:scale-105 active:scale-95 transition-all"
                  title="Previous Story"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  onClick={handleNextStory}
                  className="w-8 h-8 rounded-full bg-white border border-[#F1BBD3] text-[#C61162] hover:bg-[#FAE6EF] flex items-center justify-center shadow-2xs cursor-pointer hover:scale-105 active:scale-95 transition-all"
                  title="Next Story"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Continuous Auto-Rotating Reel with Floating Navigation */}
          <div 
            className="relative group/reel"
            onMouseEnter={() => setIsStoryHovered(true)}
            onMouseLeave={() => setIsStoryHovered(false)}
          >
            {/* Left Floating Nav Button */}
            <button
              onClick={handlePrevStory}
              className="absolute left-0 sm:-left-5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-[#F1BBD3] text-[#C61162] hover:bg-[#FAE6EF] flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer opacity-90 group-hover/reel:opacity-100"
              title="Previous Story"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>

            {/* Right Floating Nav Button */}
            <button
              onClick={handleNextStory}
              className="absolute right-0 sm:-right-5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-[#F1BBD3] text-[#C61162] hover:bg-[#FAE6EF] flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer opacity-90 group-hover/reel:opacity-100"
              title="Next Story"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            </button>

            <div 
              ref={storiesContainerRef}
              className="flex items-center gap-4 overflow-x-auto pb-6 pt-2 px-3 no-scrollbar snap-x snap-mandatory scroll-smooth"
            >
              {successStoryCards.map((item, idx) => {
                const isActive = idx === activeStoryIdx;

                if (isActive) {
                  return (
                    /* Center Elevated Smartphone Frame with Sleek Dynamic Island Camera */
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedStory(item);
                      }}
                      className="shrink-0 w-52 xs:w-60 sm:w-68 h-76 xs:h-88 sm:h-98 rounded-[30px] xs:rounded-[40px] p-2 bg-[#303746] border-2 sm:border-4 border-[#303746] shadow-[0_20px_50px_rgba(48,55,70,0.28)] relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-500 snap-center scale-105 ring-2 sm:ring-4 ring-[#C61162]/40 z-20"
                    >
                      {/* Modern Sleek Dynamic Island & Camera Module */}
                      <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
                        {/* Micro Ear Speaker Receiver */}
                        <div className="w-8 sm:w-10 h-0.5 bg-white/40 rounded-full mb-1"></div>
                        
                        {/* Dynamic Island Capsule */}
                        <div className="h-4 sm:h-5 px-2.5 sm:px-3 bg-black/90 backdrop-blur-md rounded-full border border-white/20 shadow-lg flex items-center justify-between gap-1.5 sm:gap-2">
                          {/* Sapphire Front Camera Lens */}
                          <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-slate-950 border border-slate-700 relative flex items-center justify-center">
                            <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse"></div>
                          </div>
                          {/* Live Verification Sensor */}
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                          <span className="text-[7px] sm:text-[8px] font-bold text-white/90 uppercase tracking-tight">Verified Union</span>
                        </div>
                      </div>

                      <img
                        src={item.image}
                        alt={item.names}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.onerror = null;
                          target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80';
                        }}
                        className="absolute inset-0 w-full h-full object-cover rounded-[24px] xs:rounded-[32px] group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent rounded-[24px] xs:rounded-[32px]"></div>

                      {/* Bottom Info Overlay */}
                      <div className="relative z-10 mt-auto p-2 sm:p-3 text-white space-y-0.5 sm:space-y-1">
                        <div className="flex flex-wrap items-center gap-1 mb-1">
                          <span className="text-[8px] sm:text-[9px] bg-[#C61162] text-white font-bold px-2 py-0.5 rounded-full uppercase inline-block shadow-xs">
                            Featured Union
                          </span>
                          {item.movieTag && (
                            <span className="text-[8px] sm:text-[9px] bg-[#EAA552] text-[#303746] font-bold px-1.5 py-0.5 rounded-full inline-block shadow-xs">
                              {item.movieTag}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold font-sans text-sm sm:text-base leading-tight drop-shadow-sm truncate">
                          {item.names}
                        </h3>
                        <p className="text-[10px] sm:text-[11px] text-white/85 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#EAA552]" />
                          <span>{item.city}</span>
                        </p>

                        {/* Bottom Home Indicator Bar */}
                        <div className="pt-1.5 sm:pt-2">
                          <div className="w-16 sm:w-20 h-1 bg-white/60 rounded-full mx-auto"></div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  /* Standard Couple Wedding Card */
                  <div
                    key={item.id}
                    onClick={() => {
                      setActiveStoryIdx(idx);
                      setSelectedStory(item);
                    }}
                    className="shrink-0 w-36 xs:w-44 sm:w-52 h-60 xs:h-72 sm:h-88 rounded-2xl relative overflow-hidden bg-slate-900 shadow-md hover:shadow-xl group cursor-pointer hover:scale-105 transition-all duration-300 snap-center border border-[#F2F2F2] flex flex-col justify-end"
                  >
                    <img
                      src={item.image}
                      alt={item.names}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

                    <div className="relative z-10 p-2.5 sm:p-3.5 text-white">
                      {item.movieTag && (
                        <span className="text-[8px] sm:text-[9px] bg-white/20 backdrop-blur-xs text-white font-semibold px-2 py-0.5 rounded-full inline-block mb-1 border border-white/20">
                          {item.movieTag}
                        </span>
                      )}
                      <h3 className="font-bold font-sans text-xs sm:text-sm leading-snug truncate">
                        {item.names}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-white/80 mt-0.5 font-normal truncate">
                        {item.city}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Bottom Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {successStoryCards.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveStoryIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeStoryIdx === idx 
                      ? 'w-7 bg-[#C61162] shadow-xs' 
                      : 'w-2 bg-[#F1BBD3] hover:bg-[#C61162]/60'
                  }`}
                  title={`Go to ${item.names}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial Modal */}
        {selectedStory && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#F1BBD3] animate-in zoom-in-95">
              <div className="relative h-56 sm:h-64 bg-[#303746]">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.names}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80';
                  }}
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
              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-[#303746] leading-relaxed italic">
                  "{selectedStory.story}"
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-[#F2F2F2] text-xs">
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
      </motion.section>

      {/* 11. DOWNLOAD BANNER (.download-banner - Soft Pearl Rose Wrapper with Solid #C61162 Card) */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-[#FAF7F9] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 pb-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            whileHover={{ scale: 1.008 }}
            className="bg-[#C61162] text-white rounded-[24px] sm:rounded-[36px] py-8 sm:py-12 px-5 sm:px-12 lg:px-14 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 sm:gap-8 transition-all"
          >
            
            {/* Left Heart Watermark Silhouette */}
            <div className="absolute -left-12 -bottom-16 w-80 h-80 text-white/10 fill-white/10 pointer-events-none select-none -rotate-12">
              <Heart className="w-full h-full fill-white/10 text-transparent" />
            </div>

            {/* Right Large Heart Watermark Silhouette */}
            <div className="absolute -right-16 -top-12 sm:-top-16 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] text-white/10 fill-white/10 pointer-events-none select-none rotate-6">
              <Heart className="w-full h-full fill-white/10 text-transparent" />
            </div>

            {/* Left Content */}
            <div className="space-y-2 max-w-xl relative z-10 text-left">
              <span className="inline-block px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-white/20 border border-white/35 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase">
                DOWNLOAD DIL KA RISHTA APP
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-white tracking-tight leading-tight pt-1">
                Ab Hogi Apki Shaadi
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans pt-1">
                Join millions of educated families finding verified rishtas in Pakistan and across the diaspora directly from your mobile phone.
              </p>
            </div>

            {/* Right Buttons matching user screenshot */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsDownloadModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 bg-white text-[#C61162] hover:bg-[#FFF5F8] text-xs sm:text-sm font-bold rounded-2xl shadow-md hover:shadow-lg transition-all text-center cursor-pointer flex items-center justify-center gap-2 shrink-0"
              >
                <Download className="w-4 h-4 text-[#C61162] stroke-[2.5]" />
                <span>Download App</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenPlans}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#8C0C44] hover:bg-[#780A3A] text-white text-xs sm:text-sm font-bold rounded-2xl shadow-md hover:shadow-lg transition-all text-center cursor-pointer flex items-center justify-center gap-2 border border-white/10 shrink-0"
              >
                <Crown className="w-4 h-4 text-[#EAA552]" />
                <span>Explore VIP Membership</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 🚀 GLOWING FLOATING SCROLL TO TOP BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ scale: 1.12, y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#C61162] via-[#E5487B] to-[#C61162] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(198,17,98,0.5)] border-2 border-white/90 cursor-pointer group"
            title="Scroll to Top"
          >
            <ChevronUp className="w-6 h-6 stroke-[3] group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Download App Modal */}
      <DownloadAppModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

    </div>
  );
};

