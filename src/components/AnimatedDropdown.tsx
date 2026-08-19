import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, Sparkles, Search, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface DropdownOption {
  value: string;
  label: string;
  badge?: string;
  badgeColor?: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
  celebrate?: boolean;
}

interface AnimatedDropdownProps {
  id?: string;
  label?: string;
  options: DropdownOption[] | string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  icon?: React.ComponentType<{ className?: string }>;
  searchable?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'primary' | 'dark' | 'glass' | 'luxury';
  badge?: string;
  showSparkleOnSelect?: boolean;
  clearable?: boolean;
}

export const AnimatedDropdown: React.FC<AnimatedDropdownProps> = ({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select option...',
  className = '',
  triggerClassName = '',
  menuClassName = '',
  icon: TriggerIcon,
  searchable = false,
  size = 'md',
  variant = 'light',
  badge,
  showSparkleOnSelect = true,
  clearable = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [openDirection, setOpenDirection] = useState<'down' | 'up'>('down');
  const [isSparkling, setIsSparkling] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuListRef = useRef<HTMLDivElement>(null);

  // Normalize options
  const normalizedOptions: DropdownOption[] = options.map(opt => {
    if (typeof opt === 'string') {
      return { value: opt, label: opt };
    }
    return opt;
  });

  const selectedOption = normalizedOptions.find(opt => opt.value === value);

  // Filter options based on search query
  const filteredOptions = normalizedOptions.filter(opt =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (opt.description && opt.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Trigger exciting micro celebratory effect
  const triggerCelebration = useCallback(() => {
    try {
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.8 },
        colors: ['#C61162', '#EAA552', '#F1BBD3', '#FF2D55', '#FFD700'],
        ticks: 120,
        scalar: 0.75,
        disableForReducedMotion: true
      });
    } catch {
      // Graceful fallback
    }
  }, []);

  const handleSelect = (option: DropdownOption) => {
    onChange(option.value);
    setIsOpen(false);
    setSearchQuery('');
    setHighlightedIndex(-1);

    if (showSparkleOnSelect) {
      setIsSparkling(true);
      setTimeout(() => setIsSparkling(false), 800);
    }

    if (option.celebrate || option.badge?.toLowerCase().includes('vip') || option.badge?.toLowerCase().includes('special')) {
      triggerCelebration();
    }
  };

  // Determine flip direction (up/down) on open
  const checkPosition = () => {
    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      if (spaceBelow < 260 && spaceAbove > spaceBelow) {
        setOpenDirection('up');
      } else {
        setOpenDirection('down');
      }
    }
  };

  const handleToggle = () => {
    if (!isOpen) {
      checkPosition();
      const currentIndex = filteredOptions.findIndex(o => o.value === value);
      setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
    }
    setIsOpen(!isOpen);
  };

  // Keyboard navigation & Outside Click handling
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
          if (dropdownRef.current?.contains(document.activeElement)) {
            event.preventDefault();
            handleToggle();
          }
        }
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setHighlightedIndex(prev => {
          const next = prev < filteredOptions.length - 1 ? prev + 1 : 0;
          return next;
        });
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setHighlightedIndex(prev => {
          const next = prev > 0 ? prev - 1 : filteredOptions.length - 1;
          return next;
        });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
          handleSelect(filteredOptions[highlightedIndex]);
        }
      } else if (event.key === 'Home') {
        event.preventDefault();
        setHighlightedIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setHighlightedIndex(filteredOptions.length - 1);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      if (searchable && searchInputRef.current) {
        setTimeout(() => searchInputRef.current?.focus(), 60);
      }
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, searchable, filteredOptions, highlightedIndex]);

  const sizeClasses = {
    sm: 'py-2 px-3 text-xs rounded-xl',
    md: 'py-2.5 px-3.5 text-xs sm:text-sm rounded-xl',
    lg: 'py-3.5 px-4.5 text-sm sm:text-base rounded-2xl'
  }[size];

  const variantClasses = {
    light: isOpen
      ? 'bg-white border-[#C61162] ring-4 ring-[#C61162]/15 shadow-[0_10px_25px_rgba(198,17,98,0.12)] text-[#303746]'
      : 'bg-[#F6F9FC] border-[#E8EEF5] hover:border-[#F1BBD3] hover:bg-white text-[#303746] hover:shadow-sm',
    primary: isOpen
      ? 'bg-gradient-to-r from-[#C61162] to-[#A00E4E] border-[#EAA552] ring-4 ring-[#EAA552]/30 shadow-[0_10px_30px_rgba(198,17,98,0.3)] text-white'
      : 'bg-[#C61162] hover:bg-[#9A0E4C] border-transparent text-white shadow-sm hover:shadow-md',
    dark: isOpen
      ? 'bg-[#222834] border-[#C61162] ring-4 ring-[#C61162]/25 shadow-2xl text-white'
      : 'bg-[#303746] hover:bg-[#252b37] border-white/10 text-white shadow-sm',
    glass: isOpen
      ? 'bg-white/95 backdrop-blur-xl border-[#C61162] ring-4 ring-[#C61162]/20 shadow-[0_12px_35px_rgba(198,17,98,0.18)] text-[#303746]'
      : 'bg-white/80 backdrop-blur-md hover:bg-white/95 border-white/60 text-[#303746] shadow-xs',
    luxury: isOpen
      ? 'bg-gradient-to-br from-white to-[#FFF5F8] border-[#EAA552] ring-4 ring-[#EAA552]/30 shadow-[0_12px_40px_rgba(234,165,82,0.22)] text-[#303746]'
      : 'bg-gradient-to-r from-white to-[#FDF8FA] border-[#F1BBD3] hover:border-[#EAA552] text-[#303746] shadow-xs'
  }[variant];

  return (
    <div id={id} ref={dropdownRef} className={`relative select-none ${className}`}>
      {label && (
        <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#8F9BB3] mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            {label}
            {isSparkling && (
              <motion.span
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                className="text-[#EAA552]"
              >
                <Sparkles className="w-3 h-3 animate-badge-bounce" />
              </motion.span>
            )}
          </span>
          {badge && (
            <span className="text-[9px] bg-gradient-to-r from-[#FAE6EF] to-[#FDE8EF] text-[#C61162] border border-[#F1BBD3] px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wide animate-badge-bounce shadow-xs">
              {badge}
            </span>
          )}
        </label>
      )}

      {/* Trigger Button with Dynamic Micro-Scale Bounce */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 450, damping: 22 }}
        onClick={handleToggle}
        className={`w-full flex items-center justify-between gap-2 border font-medium transition-all duration-200 cursor-pointer ${sizeClasses} ${variantClasses} ${triggerClassName}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center gap-2.5 min-w-0 truncate">
          {TriggerIcon && (
            <motion.div
              animate={{ scale: isOpen ? 1.15 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <TriggerIcon className="w-4 h-4 text-[#C61162] shrink-0" />
            </motion.div>
          )}

          {selectedOption?.icon && (
            <selectedOption.icon className="w-4 h-4 text-[#C61162] shrink-0" />
          )}

          <span className={`truncate ${!selectedOption ? 'text-[#8F9BB3] font-normal' : 'font-semibold'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          {selectedOption?.badge && (
            <span className="shrink-0 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#FAE6EF] text-[#C61162] border border-[#F1BBD3] shadow-xs">
              {selectedOption.badge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {clearable && value && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              className="p-1 hover:bg-[#FAE6EF] rounded-full text-[#8F9BB3] hover:text-[#C61162] transition-colors"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Animated Spring Chevron */}
          <motion.div
            animate={{
              rotate: isOpen ? 180 : 0,
              scale: isOpen ? 1.15 : 1,
              color: isOpen ? '#C61162' : 'currentColor'
            }}
            transition={{ type: 'spring', stiffness: 480, damping: 24 }}
            className="shrink-0 opacity-80"
          >
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
          </motion.div>
        </div>
      </motion.button>

      {/* Animated Dropdown Menu with Elastic Physics */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: openDirection === 'down' ? -12 : 12,
              scale: 0.94,
              filter: 'blur(4px)'
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px)'
            }}
            exit={{
              opacity: 0,
              y: openDirection === 'down' ? -8 : 8,
              scale: 0.95,
              filter: 'blur(2px)'
            }}
            transition={{
              type: 'spring',
              stiffness: 520,
              damping: 28,
              mass: 0.75
            }}
            style={{
              transformOrigin: openDirection === 'down' ? 'top center' : 'bottom center'
            }}
            className={`absolute left-0 right-0 z-50 ${
              openDirection === 'down' ? 'mt-2' : 'bottom-full mb-2'
            } bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(48,55,70,0.22)] border border-[#F1BBD3] p-1.5 overflow-hidden flex flex-col ${menuClassName}`}
          >
            {/* Shimmering Dynamic Ambient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 animate-dropdown-shimmer"></div>

            {/* Optional Live Search Bar with Glowing Focus */}
            {searchable && (
              <div className="p-1.5 pb-2 border-b border-[#F2F2F2]">
                <div className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setHighlightedIndex(0);
                    }}
                    placeholder="Search options..."
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#F6F9FC] border border-[#F2F2F2] rounded-xl text-[#303746] placeholder-[#8F9BB3] outline-none focus:border-[#C61162] focus:bg-white focus:ring-2 focus:ring-[#C61162]/20 transition-all font-medium"
                  />
                  <Search className="w-3.5 h-3.5 text-[#8F9BB3] absolute left-2.5 top-2.5" />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-2 p-0.5 text-[#8F9BB3] hover:text-[#C61162] rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Options List with Staggered Cascading Reveals */}
            <div
              ref={menuListRef}
              className="overflow-y-auto max-h-60 p-0.5 space-y-1 custom-scrollbar"
              role="listbox"
            >
              {filteredOptions.length === 0 ? (
                <div className="p-4 text-center text-xs text-[#8F9BB3] space-y-1">
                  <Sparkles className="w-5 h-5 mx-auto text-[#8F9BB3]/40" />
                  <p className="font-semibold">No matches found</p>
                  <p className="text-[10px] text-[#8F9BB3]/80">Try adjusting your search terms</p>
                </div>
              ) : (
                filteredOptions.map((opt, index) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = highlightedIndex === index;
                  const Icon = opt.icon;

                  return (
                    <motion.div
                      key={opt.value}
                      initial={{ opacity: 0, x: -10, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        delay: Math.min(index * 0.02, 0.25),
                        duration: 0.2,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      onMouseEnter={() => setHighlightedIndex(index)}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelect(opt)}
                        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 text-xs rounded-xl transition-all duration-150 cursor-pointer text-left relative overflow-hidden group/opt ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#C61162] via-[#B8105B] to-[#9A0E4C] text-white font-bold shadow-[0_4px_14px_rgba(198,17,98,0.28)]'
                            : isHighlighted
                            ? 'bg-[#FAE6EF] text-[#C61162] font-semibold translate-x-1'
                            : 'text-[#303746] hover:bg-[#FAE6EF]/60 hover:text-[#C61162]'
                        }`}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          {Icon && (
                            <div className={`p-1 rounded-lg shrink-0 transition-transform group-hover/opt:scale-115 ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-[#FAE6EF] text-[#C61162]'
                            }`}>
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <span className="block truncate leading-snug">{opt.label}</span>
                            {opt.description && (
                              <span className={`block text-[10.5px] truncate font-normal mt-0.5 ${
                                isSelected ? 'text-white/85' : 'text-[#8F9BB3]'
                              }`}>
                                {opt.description}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {opt.badge && (
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-extrabold transition-transform group-hover/opt:scale-105 shadow-xs ${
                              isSelected
                                ? 'bg-white/25 text-white border border-white/40'
                                : opt.badgeColor
                                ? opt.badgeColor
                                : 'bg-white text-[#C61162] border border-[#F1BBD3]'
                            }`}>
                              {opt.badge}
                            </span>
                          )}

                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0, rotate: -45 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 600, damping: 20 }}
                              className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center shrink-0"
                            >
                              <Check className="w-3 h-3 stroke-[3.5] text-white" />
                            </motion.div>
                          )}
                        </div>
                      </button>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
