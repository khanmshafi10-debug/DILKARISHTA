import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { 
  Heart, 
  Search, 
  UserCheck, 
  MessageCircle, 
  Crown, 
  ShieldCheck, 
  Bell, 
  Menu, 
  X, 
  LayoutDashboard, 
  Sparkles, 
  Mail, 
  Lock, 
  ChevronDown,
  UserPlus,
  SlidersHorizontal,
  LogOut,
  Settings,
  Flame,
  Check,
  MessageSquare
} from 'lucide-react';

interface NavbarProps {
  currentView?: string;
  currentTab?: string;
  onNavigate?: (view: string) => void;
  setCurrentTab?: (tab: string) => void;
  openEmailModal?: () => void;
  openGdprModal?: () => void;
  openProfileWizard?: () => void;
  onOpenProfileWizard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  currentTab,
  onNavigate,
  setCurrentTab,
  openEmailModal,
  openGdprModal,
  openProfileWizard,
  onOpenProfileWizard
}) => {
  const activeTab = currentView || currentTab || 'home';
  const handleNav = (tab: string) => {
    if (onNavigate) onNavigate(tab);
    if (setCurrentTab) setCurrentTab(tab);
  };
  const handleOpenWizard = () => {
    if (onOpenProfileWizard) onOpenProfileWizard();
    if (openProfileWizard) openProfileWizard();
  };

  const { 
    currentUser, 
    unreadNotificationCount, 
    notifications, 
    markNotificationsAsRead, 
    isAdmin, 
    setIsAdmin,
    setIsUpgradeModalOpen,
    setIsEmailModalOpen,
    setIsGdprModalOpen,
    conversations
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalUnreadMessages = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'matches', label: 'My Matches' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'messages', label: 'Messages', badge: totalUnreadMessages },
    { id: 'about', label: 'About & Trust' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-white/60 shadow-[0_4px_25px_rgba(48,55,70,0.04)] transition-all">
      {/* Top micro-bar for security & quick utilities */}
      <div className="bg-[#303746] text-[#8F9BB3] text-[11px] py-1 px-4 sm:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EAA552] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EAA552]"></span>
            </span>
            <span className="font-semibold text-white tracking-wide text-[11px] flex items-center gap-1.5 whitespace-nowrap">
              <span>🇵🇰</span>
              <span>Pakistan & Diaspora's #1 Most Trusted Matrimonial Platform</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] whitespace-nowrap">
            <button 
              onClick={() => {
                if (openEmailModal) openEmailModal();
                else setIsEmailModalOpen(true);
              }} 
              className="hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Mail className="w-3 h-3 text-[#EAA552]" />
              <span>Email Dispatcher</span>
            </button>
            <span className="text-[#8F9BB3]/40">|</span>
            <button 
              onClick={() => {
                if (openGdprModal) openGdprModal();
                else setIsGdprModalOpen(true);
              }} 
              className="hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Lock className="w-3 h-3 text-[#EAA552]" />
              <span>GDPR Privacy Vault</span>
            </button>
            <span className="text-[#8F9BB3]/40">|</span>
            <button
              onClick={() => {
                setIsAdmin(!isAdmin);
                if (!isAdmin) handleNav('admin');
              }}
              className="px-2.5 py-0.5 rounded-full bg-[#C61162]/20 hover:bg-[#C61162]/40 text-[#FAE6EF] hover:text-white font-semibold flex items-center gap-1.5 border border-[#C61162]/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-3 h-3 text-[#EAA552]" />
              <span>{isAdmin ? 'Admin Mode (Active)' : 'Admin Portal'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
          {/* Brand Logo with Authentic Dil Ka Rishta Aesthetic */}
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0"
          >
            <div className="relative shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-[#C61162] via-[#C41459] to-[#9A0E4C] rounded-2xl flex items-center justify-center text-white shadow-md shadow-[#C61162]/20 group-hover:scale-105 group-hover:shadow-[#C61162]/35 transition-all duration-300">
                <Heart className="w-5 h-5 fill-white text-white group-hover:animate-heart-throb" />
              </div>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EAA552] text-[#303746] rounded-full flex items-center justify-center shadow-xs">
                <Crown className="w-2 h-2 text-[#303746]" />
              </span>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#303746] font-sans whitespace-nowrap">
                  Dil Ka <span className="text-[#C61162] font-serif">Rishta</span>
                </span>
                <span className="text-[9px] bg-[#FAE6EF] text-[#C61162] border border-[#F1BBD3] px-1.5 py-0.5 rounded-full font-extrabold uppercase tracking-wider whitespace-nowrap">
                  VERIFIED
                </span>
              </div>
              <span className="text-[10px] font-medium text-[#8F9BB3] tracking-wide mt-0.5 hidden sm:block whitespace-nowrap">
                Trusted Family Matrimony
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-medium shrink-0">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              const isMatches = link.id === 'matches';
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`h-16 flex items-center gap-1.5 transition-colors cursor-pointer relative group/nav whitespace-nowrap shrink-0 ${
                    isActive 
                      ? 'text-[#C61162] font-bold' 
                      : 'text-[#303746] hover:text-[#C61162]'
                  }`}
                >
                  {isMatches && (
                    <Heart className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'fill-[#C61162] text-[#C61162] animate-heart-beat-subtle' : 'text-[#8F9BB3] group-hover/nav:text-[#C61162] group-hover/nav:animate-heart-throb'
                    }`} />
                  )}
                  <span className="whitespace-nowrap">{link.label}</span>
                  {link.badge && link.badge > 0 ? (
                    <span className="px-1.5 py-0.2 bg-[#C61162] text-white text-[10px] font-bold rounded-full shrink-0">
                      {link.badge}
                    </span>
                  ) : null}

                  {/* Animated Active Underline Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C61162] to-[#EAA552] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
            <div className="h-5 w-px bg-[#F2F2F2] shrink-0"></div>
            <button
              onClick={() => {
                setIsAdmin(true);
                handleNav('admin');
              }}
              className="bg-[#303746] hover:bg-[#1a1f28] text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#EAA552] shrink-0" />
              <span className="whitespace-nowrap">Admin Dashboard</span>
            </button>
          </nav>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Create / Edit Profile Button */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenWizard}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#F1BBD3]/80 bg-white/90 backdrop-blur-md text-[#303746] hover:text-[#C61162] text-xs font-semibold transition-all cursor-pointer shadow-2xs whitespace-nowrap shrink-0 hover:bg-[#FAE6EF]/40"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#C61162] shrink-0" />
              <span className="whitespace-nowrap">Edit Biodata</span>
            </motion.button>

            {/* Notification Bell */}
            <div className="relative shrink-0" ref={notifRef}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  if (!isNotificationsOpen) markNotificationsAsRead();
                }}
                className={`p-1.5 sm:p-2 rounded-xl transition-all relative cursor-pointer ${
                  isNotificationsOpen 
                    ? 'bg-[#FAE6EF] text-[#C61162]' 
                    : 'text-[#303746] hover:text-[#C61162] hover:bg-[#FAE6EF]/50'
                }`}
                title="Notifications"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#C61162] rounded-full ring-2 ring-white animate-pulse"></span>
                )}
              </motion.button>

              {/* Animated Notification Popup Dropdown */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -12, scale: 0.94, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, scale: 0.95, filter: 'blur(2px)' }}
                    transition={{ type: 'spring', stiffness: 520, damping: 28, mass: 0.75 }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 mt-2 w-76 sm:w-96 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(48,55,70,0.22)] border border-[#F1BBD3] py-3 z-50 overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 animate-dropdown-shimmer"></div>
                    
                    <div className="px-4 pb-2.5 border-b border-[#F2F2F2] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded-lg bg-[#FAE6EF] text-[#C61162]">
                          <Bell className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="text-xs font-bold text-[#303746] uppercase tracking-wider">Activity & Alerts</h4>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-gradient-to-r from-[#FAE6EF] to-[#FDE8EF] text-[#C61162] border border-[#F1BBD3] rounded-full font-extrabold animate-badge-bounce shadow-xs">Live Stream</span>
                    </div>

                    <div className="max-h-72 overflow-y-auto divide-y divide-[#F2F2F2] p-1.5 custom-scrollbar">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-xs text-[#8F9BB3] space-y-1">
                          <Heart className="w-6 h-6 mx-auto text-[#8F9BB3]/40 animate-heart-throb" />
                          <p className="font-semibold">No new notifications right now</p>
                        </div>
                      ) : (
                        notifications.map((notif, index) => (
                          <motion.div 
                            key={notif.id}
                            initial={{ opacity: 0, x: -10, scale: 0.97 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ delay: index * 0.03, duration: 0.2 }}
                            className="p-3 hover:bg-[#F6F9FC] rounded-xl transition-all flex gap-3 items-start cursor-pointer group/item hover:translate-x-1"
                          >
                            {notif.avatarUrl ? (
                              <img src={notif.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#F1BBD3] group-hover/item:scale-105 transition-transform" />
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-[#FAE6EF] flex items-center justify-center shrink-0 group-hover/item:scale-105 transition-transform">
                                <Heart className="w-4 h-4 text-[#C61162]" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-[#303746] leading-snug group-hover/item:text-[#C61162] transition-colors">{notif.title}</p>
                              <p className="text-[11px] text-[#8F9BB3] mt-0.5 line-clamp-2">{notif.description}</p>
                              <span className="text-[10px] text-[#8F9BB3] mt-1 block font-medium">{notif.timestamp}</span>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                    <div className="px-4 pt-2.5 border-t border-[#F2F2F2] text-center">
                      <button 
                        onClick={() => {
                          setIsNotificationsOpen(false);
                          handleNav('dashboard');
                        }}
                        className="text-xs text-[#C61162] font-bold hover:underline cursor-pointer flex items-center justify-center gap-1.5 mx-auto py-1 px-3 rounded-lg hover:bg-[#FAE6EF]/50 transition-all"
                      >
                        <span>View all in Rishta Dashboard</span>
                        <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Subscription Upgrade Button */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsUpgradeModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#C61162] via-[#C41459] to-[#9A0E4C] hover:from-[#9A0E4C] hover:to-[#7E0B3E] text-white text-xs font-bold shadow-[0_4px_14px_rgba(198,17,98,0.25)] uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Crown className="w-3.5 h-3.5 text-[#EAA552] animate-bounce shrink-0" />
              <span className="whitespace-nowrap">{currentUser.subscriptionTier}</span>
            </motion.button>

            {/* Profile Avatar & Dropdown */}
            <div className="relative shrink-0" ref={userRef}>
              <motion.button
                whileTap={{ scale: 0.96 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className={`flex items-center gap-1.5 p-1 sm:pl-1.5 sm:pr-2.5 rounded-full border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isUserDropdownOpen 
                    ? 'border-[#C61162] bg-[#FAE6EF] ring-3 ring-[#C61162]/20 shadow-sm' 
                    : 'border-[#F2F2F2] hover:border-[#F1BBD3] hover:bg-[#F6F9FC]'
                }`}
                title="Account Menu"
              >
                <div className="relative shrink-0">
                  <img
                    src={currentUser.photos[0]?.url || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80'}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-[#F2F2F2]"
                  />
                  {currentUser.verifiedBadge && (
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-xs">
                      <ShieldCheck className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-[#303746] max-w-[80px] truncate hidden md:block whitespace-nowrap">
                  {currentUser.name.split(' ')[0]}
                </span>
                <motion.div
                  animate={{
                    rotate: isUserDropdownOpen ? 180 : 0,
                    scale: isUserDropdownOpen ? 1.15 : 1,
                    color: isUserDropdownOpen ? '#C61162' : '#8F9BB3'
                  }}
                  transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                  className="shrink-0 hidden sm:block"
                >
                  <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                </motion.div>
              </motion.button>

              {/* Animated User Dropdown Menu */}
              <AnimatePresence>
                {isUserDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -12, scale: 0.94, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, scale: 0.95, filter: 'blur(2px)' }}
                    transition={{ type: 'spring', stiffness: 520, damping: 28, mass: 0.75 }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(48,55,70,0.22)] border border-[#F1BBD3] py-2 z-50 overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 animate-dropdown-shimmer"></div>
                    
                    <div className="px-4 py-3 border-b border-[#F2F2F2] bg-[#F6F9FC]/70">
                      <p className="text-xs font-bold text-[#303746]">{currentUser.name}</p>
                      <p className="text-[11px] text-[#8F9BB3] truncate">{currentUser.email}</p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#FAE6EF] text-[#C61162] text-[10px] font-bold uppercase tracking-wider border border-[#F1BBD3]">
                          {currentUser.subscriptionTier} Member
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                          <UserCheck className="w-3 h-3" /> Verified
                        </span>
                      </div>
                    </div>

                    <div className="p-1.5 text-xs font-medium space-y-1">
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          handleNav('dashboard');
                        }}
                        className="w-full text-left px-3 py-2.5 text-[#303746] hover:bg-[#FAE6EF] hover:text-[#C61162] rounded-xl flex items-center gap-2.5 cursor-pointer transition-all hover:translate-x-1 font-semibold group/link"
                      >
                        <div className="p-1 rounded-lg bg-[#F6F9FC] text-[#8F9BB3] group-hover/link:bg-[#FAE6EF] group-hover/link:text-[#C61162] transition-colors">
                          <LayoutDashboard className="w-3.5 h-3.5" />
                        </div>
                        <span>My Rishta Dashboard</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          handleOpenWizard();
                        }}
                        className="w-full text-left px-3 py-2.5 text-[#303746] hover:bg-[#FAE6EF] hover:text-[#C61162] rounded-xl flex items-center gap-2.5 cursor-pointer transition-all hover:translate-x-1 font-semibold group/link"
                      >
                        <div className="p-1 rounded-lg bg-[#F6F9FC] text-[#8F9BB3] group-hover/link:bg-[#FAE6EF] group-hover/link:text-[#C61162] transition-colors">
                          <UserPlus className="w-3.5 h-3.5" />
                        </div>
                        <span>Edit Biodata & Photos</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          setIsUpgradeModalOpen(true);
                        }}
                        className="w-full text-left px-3 py-2.5 text-[#C61162] bg-gradient-to-r from-[#FAE6EF] to-[#FFF0F5] hover:from-[#FADAE8] hover:to-[#FFE4EE] rounded-xl flex items-center justify-between cursor-pointer font-bold transition-all hover:translate-x-1 shadow-xs border border-[#F1BBD3]/50"
                      >
                        <div className="flex items-center gap-2.5">
                          <Crown className="w-4 h-4 text-[#EAA552]" />
                          <span>Upgrade Membership</span>
                        </div>
                        <span className="text-[9px] bg-[#C61162] text-white px-2 py-0.5 rounded-full font-extrabold animate-badge-bounce shadow-xs">VIP</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          setIsGdprModalOpen(true);
                        }}
                        className="w-full text-left px-3 py-2.5 text-[#303746] hover:bg-[#FAE6EF] hover:text-[#C61162] rounded-xl flex items-center gap-2.5 cursor-pointer transition-all hover:translate-x-1 font-semibold group/link"
                      >
                        <div className="p-1 rounded-lg bg-[#F6F9FC] text-[#8F9BB3] group-hover/link:bg-[#FAE6EF] group-hover/link:text-[#C61162] transition-colors">
                          <Lock className="w-3.5 h-3.5" />
                        </div>
                        <span>GDPR Data & Privacy</span>
                      </button>

                      <div className="border-t border-[#F2F2F2] my-1"></div>

                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          setIsAdmin(!isAdmin);
                          if (!isAdmin) handleNav('admin');
                        }}
                        className="w-full text-left px-3 py-2.5 text-[#303746] hover:bg-[#F6F9FC] hover:text-[#C61162] rounded-xl flex items-center gap-2.5 cursor-pointer font-semibold transition-all hover:translate-x-1 group/link"
                      >
                        <div className="p-1 rounded-lg bg-[#F6F9FC] text-[#EAA552] group-hover/link:bg-[#FAE6EF] transition-colors">
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </div>
                        <span>{isAdmin ? 'Exit Admin Mode' : 'Open Admin Portal'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Prominent High-Visibility Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FAE6EF] hover:bg-[#F1BBD3] text-[#C61162] border border-[#F1BBD3] flex items-center justify-center transition-all cursor-pointer shadow-xs shrink-0"
              title={isMobileMenuOpen ? 'Close Menu' : 'Open Pages Navigation Menu'}
              aria-label="Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Glass Overlay and Motion Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white/95 backdrop-blur-[24px] border-b border-[#F1BBD3]/60 px-4 pt-3 pb-6 space-y-3 overflow-hidden shadow-2xl"
          >
            {/* User Profile Mini Card inside Mobile Drawer */}
            <div className="p-3 bg-gradient-to-r from-[#FAE6EF]/60 to-[#FFF0F5]/60 border border-[#F1BBD3] rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={currentUser.photos[0]?.url || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80'}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-[#C61162]/40"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#303746]">{currentUser.name}</span>
                    <span className="text-[10px] bg-emerald-500 text-white font-bold px-1.5 py-0.2 rounded-full">✓</span>
                  </div>
                  <span className="text-[10px] text-[#C61162] font-extrabold uppercase tracking-wider block">
                    {currentUser.subscriptionTier} Member • {currentUser.city}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsUpgradeModalOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="px-2.5 py-1 bg-[#C61162] text-white text-[10px] font-bold rounded-lg uppercase tracking-wider cursor-pointer shadow-xs"
              >
                Upgrade
              </button>
            </div>

            {/* Navigation Page Links */}
            <div className="space-y-1">
              {navLinks.map((link, idx) => {
                const isActive = activeTab === link.id;
                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => {
                      handleNav(link.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive 
                        ? 'text-[#C61162] bg-[#FAE6EF] font-bold shadow-2xs' 
                        : 'text-[#303746] hover:bg-[#F6F9FC]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {link.id === 'home' && <span className="text-base">🏠</span>}
                      {link.id === 'matches' && <Heart className="w-4 h-4 text-[#C61162] fill-[#C61162]" />}
                      {link.id === 'dashboard' && <LayoutDashboard className="w-4 h-4 text-[#EAA552]" />}
                      {link.id === 'messages' && <MessageSquare className="w-4 h-4 text-[#C61162]" />}
                      {link.id === 'about' && <ShieldCheck className="w-4 h-4 text-emerald-600" />}
                      <span>{link.label}</span>
                    </div>

                    {link.badge && link.badge > 0 ? (
                      <span className="px-2 py-0.5 bg-[#C61162] text-white text-xs font-bold rounded-full">
                        {link.badge}
                      </span>
                    ) : null}
                  </motion.button>
                );
              })}
            </div>

            {/* Mobile Action Buttons */}
            <div className="pt-2 border-t border-[#F2F2F2] flex flex-col gap-2">
              <button
                onClick={() => {
                  handleOpenWizard();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C61162] to-[#C41459] hover:from-[#9A0E4C] hover:to-[#9A0E4C] text-white text-xs font-bold text-center flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Edit My Matrimonial Biodata</span>
              </button>

              <button
                onClick={() => {
                  setIsAdmin(!isAdmin);
                  if (!isAdmin) handleNav('admin');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2 rounded-xl border border-[#F2F2F2] text-[#303746] bg-[#F6F9FC] hover:bg-[#FAE6EF] text-xs font-semibold text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#EAA552]" />
                <span>{isAdmin ? 'Admin Mode (Active)' : 'Admin Dashboard & Verification'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

