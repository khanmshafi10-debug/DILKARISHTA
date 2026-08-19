import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, 
  Heart, 
  LayoutDashboard, 
  MessageSquare, 
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

interface MobileBottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigate
}) => {
  const { conversations, favorites, proposals, currentUser } = useApp();

  const totalUnreadMessages = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  const pendingProposalsCount = proposals.filter(p => p.receiverId === currentUser.id && p.status === 'pending').length;

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      badge: null
    },
    {
      id: 'matches',
      label: 'Matches',
      icon: Heart,
      badge: favorites.length > 0 ? favorites.length : null
    },
    {
      id: 'dashboard',
      label: 'Rishta Hub',
      icon: LayoutDashboard,
      badge: pendingProposalsCount > 0 ? pendingProposalsCount : null
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      badge: totalUnreadMessages > 0 ? totalUnreadMessages : null
    },
    {
      id: 'about',
      label: 'About Us',
      icon: Sparkles,
      badge: null
    }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-[20px] border-t border-[#F1BBD3]/60 shadow-[0_-4px_25px_rgba(48,55,70,0.12)] px-2 py-1.5 safe-area-pb">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.88 }}
              onClick={() => {
                onNavigate(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl relative transition-all cursor-pointer ${
                isActive 
                  ? 'text-[#C61162]' 
                  : 'text-[#8F9BB3] hover:text-[#303746]'
              }`}
            >
              <div className="relative">
                <div className={`p-1 rounded-xl transition-all ${
                  isActive ? 'bg-[#FAE6EF]' : 'bg-transparent'
                }`}>
                  <Icon className={`w-5 h-5 transition-transform ${
                    isActive 
                      ? 'stroke-[2.5] scale-110 ' + (tab.id === 'matches' ? 'fill-[#C61162]' : '') 
                      : 'stroke-[1.75]'
                  }`} />
                </div>

                {/* Badge Alert */}
                {tab.badge && (
                  <span className="absolute -top-1 -right-1.5 px-1.5 py-0.2 bg-[#C61162] text-white text-[9px] font-extrabold rounded-full ring-2 ring-white shadow-xs animate-pulse">
                    {tab.badge}
                  </span>
                )}
              </div>

              <span className={`text-[10px] tracking-tight mt-0.5 ${
                isActive ? 'font-bold text-[#C61162]' : 'font-medium text-[#8F9BB3]'
              }`}>
                {tab.label}
              </span>

              {/* Active Indicator Dot */}
              {isActive && (
                <motion.div
                  layoutId="bottomNavDot"
                  className="w-1 h-1 rounded-full bg-[#C61162] mt-0.5"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
