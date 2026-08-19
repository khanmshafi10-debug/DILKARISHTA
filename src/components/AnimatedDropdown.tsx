import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, Sparkles, Search } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  badge?: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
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
  variant?: 'light' | 'primary' | 'dark' | 'glass';
  badge?: string;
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
  badge
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize options
  const normalizedOptions: DropdownOption[] = options.map(opt => {
    if (typeof opt === 'string') {
      return { value: opt, label: opt };
    }
    return opt;
  });

  const selectedOption = normalizedOptions.find(opt => opt.value === value);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      if (searchable && searchInputRef.current) {
        setTimeout(() => searchInputRef.current?.focus(), 50);
      }
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, searchable]);

  const filteredOptions = normalizedOptions.filter(opt =>
    opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (opt.description && opt.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const sizeClasses = {
    sm: 'py-1.5 px-3 text-xs rounded-lg',
    md: 'py-2.5 px-3.5 text-xs sm:text-sm rounded-xl',
    lg: 'py-3.5 px-4 text-sm sm:text-base rounded-2xl'
  }[size];

  const variantClasses = {
    light: isOpen 
      ? 'bg-white border-[#C61162] ring-3 ring-[#C61162]/15 shadow-md text-[#303746]'
      : 'bg-[#F6F9FC] border-[#F2F2F2] hover:border-[#F1BBD3] hover:bg-white text-[#303746]',
    primary: isOpen
      ? 'bg-[#9A0E4C] border-[#EAA552] ring-3 ring-[#EAA552]/30 shadow-lg text-white'
      : 'bg-[#C61162] hover:bg-[#9A0E4C] border-transparent text-white shadow-sm',
    dark: isOpen
      ? 'bg-[#222834] border-[#C61162] ring-3 ring-[#C61162]/20 shadow-xl text-white'
      : 'bg-[#303746] hover:bg-[#252b37] border-white/10 text-white',
    glass: isOpen
      ? 'bg-white/95 backdrop-blur-md border-[#C61162] ring-3 ring-[#C61162]/20 shadow-xl text-[#303746]'
      : 'bg-white/80 backdrop-blur-md hover:bg-white border-white/60 text-[#303746]'
  }[variant];

  return (
    <div id={id} ref={dropdownRef} className={`relative select-none ${className}`}>
      {label && (
        <label className="text-[10px] font-bold uppercase tracking-wider text-[#8F9BB3] mb-1.5 block flex items-center justify-between">
          <span>{label}</span>
          {badge && (
            <span className="text-[9px] bg-[#FAE6EF] text-[#C61162] px-1.5 py-0.2 rounded-full font-extrabold uppercase">
              {badge}
            </span>
          )}
        </label>
      )}

      {/* Trigger Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.985 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-2 border font-medium transition-all duration-200 cursor-pointer ${sizeClasses} ${variantClasses} ${triggerClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 truncate">
          {TriggerIcon && <TriggerIcon className="w-4 h-4 text-[#C61162] shrink-0" />}
          {selectedOption?.icon && (
            <selectedOption.icon className="w-4 h-4 text-[#C61162] shrink-0" />
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          {selectedOption?.badge && (
            <span className="shrink-0 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-[#FAE6EF] text-[#C61162] border border-[#F1BBD3]">
              {selectedOption.badge}
            </span>
          )}
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="shrink-0 text-inherit opacity-75"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>

      {/* Animated Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{
              type: 'spring',
              stiffness: 450,
              damping: 28,
              mass: 0.8
            }}
            className={`absolute left-0 right-0 z-50 mt-2 bg-white rounded-2xl shadow-[0_12px_40px_rgba(48,55,70,0.18)] border border-[#F1BBD3] p-1.5 overflow-hidden max-h-64 flex flex-col ${menuClassName}`}
          >
            {/* Ambient Background Gradient Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C61162] via-[#EAA552] to-[#C61162]"></div>

            {/* Optional Live Search Input */}
            {searchable && (
              <div className="p-1.5 pb-2 border-b border-[#F2F2F2]">
                <div className="relative">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search options..."
                    className="w-full pl-7 pr-3 py-1.5 text-xs bg-[#F6F9FC] border border-[#F2F2F2] rounded-lg text-[#303746] placeholder-[#8F9BB3] outline-none focus:border-[#C61162] focus:bg-white"
                  />
                  <Search className="w-3.5 h-3.5 text-[#8F9BB3] absolute left-2 top-2" />
                </div>
              </div>
            )}

            {/* Options List with Staggered Motion */}
            <div className="overflow-y-auto max-h-52 p-0.5 space-y-0.5 custom-scrollbar">
              {filteredOptions.length === 0 ? (
                <div className="p-3 text-center text-xs text-[#8F9BB3]">
                  No matching options found
                </div>
              ) : (
                filteredOptions.map((opt, index) => {
                  const isSelected = opt.value === value;
                  const Icon = opt.icon;

                  return (
                    <motion.div
                      key={opt.value}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.015, duration: 0.15 }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onChange(opt.value);
                          setIsOpen(false);
                          setSearchQuery('');
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-xs rounded-xl transition-all cursor-pointer text-left ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#C61162] to-[#C41459] text-white font-bold shadow-xs'
                            : 'text-[#303746] hover:bg-[#FAE6EF] hover:text-[#C61162]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {Icon && (
                            <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-[#C61162]'}`} />
                          )}
                          <div>
                            <span className="block truncate">{opt.label}</span>
                            {opt.description && (
                              <span className={`block text-[10px] truncate ${isSelected ? 'text-white/80' : 'text-[#8F9BB3]'}`}>
                                {opt.description}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {opt.badge && (
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-extrabold ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-[#FAE6EF] text-[#C61162] border border-[#F1BBD3]'
                            }`}>
                              {opt.badge}
                            </span>
                          )}

                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[3] text-white" />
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
