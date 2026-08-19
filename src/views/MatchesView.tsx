import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { UserProfile } from '../types';
import { ProfileCard } from '../components/ProfileCard';
import { AnimatedDropdown } from '../components/AnimatedDropdown';
import { 
  Search, 
  SlidersHorizontal, 
  RotateCcw, 
  ShieldCheck, 
  Sparkles, 
  X, 
  Filter,
  ArrowUpDown,
  Heart,
  MapPin
} from 'lucide-react';

interface MatchesViewProps {
  onViewDetails: (profile: UserProfile) => void;
  onInitiateChat: (profile: UserProfile) => void;
}

export const MatchesView: React.FC<MatchesViewProps> = ({
  onViewDetails,
  onInitiateChat
}) => {
  const { 
    profiles, 
    searchFilters, 
    setSearchFilters, 
    resetSearchFilters 
  } = useApp();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filtering Logic
  const filteredProfiles = profiles.filter((p) => {
    if (p.isBanned) return false;

    // Cast category filter
    if (searchFilters.castFilter && searchFilters.castFilter !== 'all') {
      if (searchFilters.castFilter === 'all_romantic_casts') {
        if (!p.castCategory && !p.movieInspiration) return false;
      } else if (p.castCategory !== searchFilters.castFilter) {
        return false;
      }
    }

    // Gender
    if (searchFilters.gender !== 'all' && p.gender !== searchFilters.gender) return false;

    // Age
    if (p.age < searchFilters.ageMin || p.age > searchFilters.ageMax) return false;

    // Marital Status
    if (searchFilters.maritalStatus !== 'all' && p.maritalStatus !== searchFilters.maritalStatus) return false;

    // Religion / Sect
    if (searchFilters.sect !== 'all' && !p.sect.toLowerCase().includes(searchFilters.sect.toLowerCase())) return false;

    // Caste
    if (searchFilters.caste !== 'all' && !p.caste.toLowerCase().includes(searchFilters.caste.toLowerCase())) return false;

    // City / Country
    if (searchFilters.city !== 'all' && !p.city.toLowerCase().includes(searchFilters.city.toLowerCase()) && !p.country.toLowerCase().includes(searchFilters.city.toLowerCase())) return false;

    // Verified Only
    if (searchFilters.verifiedOnly && !p.verifiedBadge) return false;

    // Keyword
    if (searchFilters.keyword.trim()) {
      const q = searchFilters.keyword.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchEdu = p.highestEducation.toLowerCase().includes(q);
      const matchOcc = p.occupation.toLowerCase().includes(q);
      const matchCity = p.city.toLowerCase().includes(q);
      const matchCaste = p.caste.toLowerCase().includes(q);
      const matchMovie = p.movieInspiration?.toLowerCase().includes(q) || false;
      const matchRole = p.characterRole?.toLowerCase().includes(q) || false;
      if (!matchName && !matchEdu && !matchOcc && !matchCity && !matchCaste && !matchMovie && !matchRole) return false;
    }

    return true;
  });

  // Sorting Logic
  const sortedProfiles = [...filteredProfiles].sort((a, b) => {
    if (searchFilters.sortBy === 'compatibility') {
      return (b.compatibilityScore || 0) - (a.compatibilityScore || 0);
    }
    if (searchFilters.sortBy === 'age_asc') {
      return a.age - b.age;
    }
    if (searchFilters.sortBy === 'age_desc') {
      return b.age - a.age;
    }
    return 0;
  });

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#F2F2F2]">
        <h2 className="text-sm font-bold text-[#303746] uppercase tracking-wider">Advanced Search Filters</h2>
        <button
          onClick={resetSearchFilters}
          className="text-xs text-[#C61162] hover:text-[#9A0E4C] font-bold flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Search Keyword</label>
        <div className="relative">
          <input
            type="text"
            value={searchFilters.keyword}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, keyword: e.target.value }))}
            placeholder="Doctor, Software, Lahore, Malik..."
            className="w-full border border-[#F2F2F2] rounded-lg pl-8 pr-3 py-2 text-xs bg-[#F6F9FC] text-[#303746] outline-none focus:ring-2 focus:ring-[#C61162]/20 focus:bg-white"
          />
          <Search className="w-3.5 h-3.5 text-[#8F9BB3] absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Looking For Gender */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Looking For</label>
        <div className="grid grid-cols-3 gap-1">
          {['all', 'female', 'male'].map((g) => (
            <button
              key={g}
              onClick={() => setSearchFilters(prev => ({ ...prev, gender: g as any }))}
              className={`py-1.5 text-xs rounded-lg font-bold capitalize transition-colors cursor-pointer border ${
                searchFilters.gender === g
                  ? 'bg-[#C61162] text-white border-[#C61162] shadow-2xs'
                  : 'bg-[#F6F9FC] border-[#F2F2F2] text-[#303746] hover:bg-[#FAE6EF]'
              }`}
            >
              {g === 'all' ? 'All' : g === 'female' ? 'Bride' : 'Groom'}
            </button>
          ))}
        </div>
      </div>

      {/* Age Range Slider / Inputs */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">
          Age Range ({searchFilters.ageMin} - {searchFilters.ageMax} Years)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={searchFilters.ageMin}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, ageMin: parseInt(e.target.value) || 18 }))}
            className="w-1/2 border border-[#F2F2F2] rounded-lg px-3 py-1.5 text-xs bg-[#F6F9FC] text-[#303746] outline-none focus:ring-2 focus:ring-[#C61162]/20 focus:bg-white font-medium"
            placeholder="Min"
          />
          <span className="text-xs text-[#8F9BB3]">-</span>
          <input
            type="number"
            value={searchFilters.ageMax}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, ageMax: parseInt(e.target.value) || 60 }))}
            className="w-1/2 border border-[#F2F2F2] rounded-lg px-3 py-1.5 text-xs bg-[#F6F9FC] text-[#303746] outline-none focus:ring-2 focus:ring-[#C61162]/20 focus:bg-white font-medium"
            placeholder="Max"
          />
        </div>
      </div>

      {/* Sect / Religion */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Sect / Tradition</label>
        <AnimatedDropdown
          value={searchFilters.sect}
          onChange={(val) => setSearchFilters(prev => ({ ...prev, sect: val }))}
          icon={Sparkles}
          options={[
            { value: 'all', label: 'All Sects / Open' },
            { value: 'Sunni', label: 'Sunni' },
            { value: 'Hanafi', label: 'Sunni / Hanafi', badge: 'Major' },
            { value: 'Shia', label: 'Shia' },
            { value: 'Ahle Hadith', label: 'Ahle Hadith' }
          ]}
          size="sm"
        />
      </div>

      {/* Marital Status */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Marital Status</label>
        <AnimatedDropdown
          value={searchFilters.maritalStatus}
          onChange={(val) => setSearchFilters(prev => ({ ...prev, maritalStatus: val }))}
          icon={Heart}
          options={[
            { value: 'all', label: 'Does not matter' },
            { value: 'never_married', label: 'Never Married', badge: 'Single' },
            { value: 'divorced', label: 'Divorced' },
            { value: 'widowed', label: 'Widowed' }
          ]}
          size="sm"
        />
      </div>

      {/* Location */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Location / City</label>
        <AnimatedDropdown
          value={searchFilters.city}
          onChange={(val) => setSearchFilters(prev => ({ ...prev, city: val }))}
          searchable={true}
          options={[
            { value: 'all', label: 'All Locations (National & Overseas)' },
            { value: 'Lahore', label: 'Lahore', badge: 'PK' },
            { value: 'Islamabad', label: 'Islamabad', badge: 'PK' },
            { value: 'Karachi', label: 'Karachi', badge: 'PK' },
            { value: 'Rawalpindi', label: 'Rawalpindi', badge: 'PK' },
            { value: 'Dubai', label: 'Dubai, UAE', badge: 'UAE', celebrate: true },
            { value: 'London', label: 'London, UK', badge: 'UK', celebrate: true },
            { value: 'Dallas', label: 'Dallas, USA', badge: 'USA', celebrate: true }
          ]}
          size="sm"
        />
      </div>

      {/* Caste */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Community / Caste</label>
        <input
          type="text"
          value={searchFilters.caste === 'all' ? '' : searchFilters.caste}
          onChange={(e) => setSearchFilters(prev => ({ ...prev, caste: e.target.value || 'all' }))}
          placeholder="e.g. Khan, Malik, Syed..."
          className="w-full border border-[#F2F2F2] rounded-xl px-3 py-2 text-xs bg-[#F6F9FC] text-[#303746] outline-none focus:ring-2 focus:ring-[#C61162]/20 focus:bg-white transition-all shadow-xs"
        />
      </div>

      {/* Romantic Cast & Series Filter */}
      <div>
        <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Movie & Book Universe Casts</label>
        <AnimatedDropdown
          value={searchFilters.castFilter || 'all'}
          onChange={(val) => setSearchFilters(prev => ({ ...prev, castFilter: val }))}
          icon={Sparkles}
          options={[
            { value: 'all', label: 'All Candidates' },
            { value: 'all_romantic_casts', label: '✨ All Romantic Movie & Book Casts', badge: 'VIP Trending', celebrate: true },
            { value: 'off_campus', label: '🏒 Off-Campus Series (The Deal / Briar U)', badge: 'Trending', celebrate: true },
            { value: 'my_fault', label: '🏎️ My Fault / Culpa Mía (Nick & Noah)', badge: 'Hot', celebrate: true },
            { value: 'maxton_hall', label: '👑 Maxton Hall (James & Ruby)', badge: 'VIP', celebrate: true },
            { value: 'through_my_window', label: '💫 Through My Window (Ares & Raquel)', celebrate: true },
            { value: 'romantic_movies', label: '🎬 Summer I Turned Pretty & Movie Leads', badge: 'Popular', celebrate: true }
          ]}
          size="sm"
        />
      </div>

      {/* Verified Only */}
      <div className="pt-2">
        <label className="flex items-center gap-2 p-3 bg-[#FAE6EF]/60 border border-[#F1BBD3] rounded-lg cursor-pointer">
          <input
            type="checkbox"
            checked={searchFilters.verifiedOnly}
            onChange={(e) => setSearchFilters(prev => ({ ...prev, verifiedOnly: e.target.checked }))}
            className="w-4 h-4 accent-[#C61162] rounded"
          />
          <div className="text-xs">
            <span className="font-bold text-[#303746] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% In-Person Verified Only</span>
            </span>
          </div>
        </label>
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6"
    >
      {/* Top Banner & Quick Filter Strip */}
      <section className="bg-white p-6 rounded-2xl border border-[#F2F2F2] shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#303746]">Advanced Matrimonial Search</h2>
            <p className="text-xs text-[#8F9BB3] mt-0.5">
              Filter through verified profiles with biometric credentials and strict family modesty
            </p>
          </div>

          <div className="flex items-center gap-3 self-stretch sm:self-auto">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex-1 px-4 py-2 bg-[#FAE6EF] border border-[#F1BBD3] text-[#C61162] text-xs font-bold rounded-lg flex items-center justify-center gap-1.5"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs min-w-[200px]">
              <span className="text-[10px] font-bold text-[#8F9BB3] uppercase tracking-wider hidden sm:inline whitespace-nowrap">Sort:</span>
              <AnimatedDropdown
                value={searchFilters.sortBy}
                onChange={(val) => setSearchFilters(prev => ({ ...prev, sortBy: val as any }))}
                options={[
                  { value: 'compatibility', label: 'Match % (Highest)', badge: 'Best' },
                  { value: 'relevance', label: 'Recently Active' },
                  { value: 'age_asc', label: 'Age: Youngest First' },
                  { value: 'age_desc', label: 'Age: Oldest First' }
                ]}
                size="sm"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Quick horizontal filter row for fast access on desktop */}
        <div className="hidden lg:grid grid-cols-4 gap-4 pt-4 border-t border-[#F2F2F2]">
          <div>
            <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Age Range</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={searchFilters.ageMin}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, ageMin: parseInt(e.target.value) || 18 }))}
                className="w-1/2 border border-[#F2F2F2] rounded-lg px-3 py-1.5 text-xs bg-[#F6F9FC] outline-none font-medium text-[#303746]"
                placeholder="Min"
              />
              <span className="text-[#8F9BB3] text-xs">-</span>
              <input
                type="number"
                value={searchFilters.ageMax}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, ageMax: parseInt(e.target.value) || 60 }))}
                className="w-1/2 border border-[#F2F2F2] rounded-lg px-3 py-1.5 text-xs bg-[#F6F9FC] outline-none font-medium text-[#303746]"
                placeholder="Max"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">Sect / Tradition</label>
            <AnimatedDropdown
              value={searchFilters.sect}
              onChange={(val) => setSearchFilters(prev => ({ ...prev, sect: val }))}
              icon={Sparkles}
              options={[
                { value: 'all', label: 'All Sects / Open' },
                { value: 'Sunni', label: 'Sunni' },
                { value: 'Hanafi', label: 'Sunni / Hanafi', badge: 'Major' },
                { value: 'Shia', label: 'Shia' },
                { value: 'Ahle Hadith', label: 'Ahle Hadith' }
              ]}
              size="sm"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-[#8F9BB3] uppercase mb-1.5 block">City / Country</label>
            <AnimatedDropdown
              value={searchFilters.city}
              onChange={(val) => setSearchFilters(prev => ({ ...prev, city: val }))}
              searchable={true}
              icon={MapPin}
              options={[
                { value: 'all', label: 'Does not matter' },
                { value: 'Lahore', label: 'Lahore', badge: 'PK' },
                { value: 'Islamabad', label: 'Islamabad', badge: 'PK' },
                { value: 'Karachi', label: 'Karachi', badge: 'PK' },
                { value: 'Dubai', label: 'Dubai, UAE', badge: 'UAE', celebrate: true },
                { value: 'London', label: 'London, UK', badge: 'UK', celebrate: true }
              ]}
              size="sm"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={resetSearchFilters}
              className="w-full bg-[#C61162] hover:bg-[#9A0E4C] text-white py-2 rounded-lg text-xs font-bold shadow-md cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filter Card */}
        <aside className="hidden lg:block lg:col-span-4 bg-white p-6 rounded-2xl border border-[#F2F2F2] shadow-sm sticky top-24">
          {filterSidebarContent}
        </aside>

        {/* Results Main Section */}
        <main className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#303746] flex items-center gap-2">
              <Heart className="w-5 h-5 fill-[#C61162] text-[#C61162] animate-heart-beat-subtle" />
              <span>Perfect Matches</span>
              <span className="text-[#8F9BB3] font-medium ml-1 text-sm">({sortedProfiles.length})</span>
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#8F9BB3]">100% In-Person Verified</span>
            </div>
          </div>

          {/* Romantic Movie & Book Universe Quick Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'All Verified Matches', icon: Heart },
              { id: 'off_campus', label: '🏒 Off-Campus (Briar U)', icon: Sparkles },
              { id: 'my_fault', label: '🏎️ My Fault (Nick & Noah)', icon: Sparkles },
              { id: 'maxton_hall', label: '👑 Maxton Hall (James & Ruby)', icon: Sparkles },
              { id: 'through_my_window', label: '💫 Through My Window (Ares)', icon: Sparkles },
              { id: 'romantic_movies', label: '🎬 Romance Movie Leads', icon: Sparkles }
            ].map(tab => {
              const isActive = (searchFilters.castFilter || 'all') === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSearchFilters(prev => ({ ...prev, castFilter: tab.id }))}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border ${
                    isActive
                      ? 'bg-[#C61162] text-white border-[#C61162] shadow-xs'
                      : 'bg-white text-[#303746] border-[#F2F2F2] hover:border-[#F1BBD3] hover:text-[#C61162]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'fill-white text-white' : 'text-[#C61162]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {sortedProfiles.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#F2F2F2] shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FAE6EF] text-[#C61162] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#303746]">No Matrimonial Profiles Found</h3>
              <p className="text-xs text-[#8F9BB3] max-w-sm mx-auto">
                Try expanding your search criteria or resetting filters to view more verified proposals.
              </p>
              <button
                onClick={resetSearchFilters}
                className="px-5 py-2.5 bg-[#C61162] hover:bg-[#9A0E4C] text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer uppercase tracking-wider"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sortedProfiles.map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  onViewDetails={onViewDetails}
                  onInitiateChat={onInitiateChat}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden animate-in fade-in">
          <div className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-[#303746] uppercase">Search Filters</h3>
              <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-[#8F9BB3] hover:text-[#303746]">
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterSidebarContent}
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-2.5 bg-[#C61162] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md mt-4 cursor-pointer"
            >
              Apply ({sortedProfiles.length} Results)
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
