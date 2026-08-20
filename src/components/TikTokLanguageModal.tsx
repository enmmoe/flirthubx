import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Check, Globe } from 'lucide-react';
import { SupportedLanguage, LanguageCode, useLanguage } from '../utils/i18n';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';

interface TikTokLanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLanguage: (code: LanguageCode) => void;
  currentLanguage: LanguageCode;
}

export const TikTokLanguageModal: React.FC<TikTokLanguageModalProps> = ({
  isOpen,
  onClose,
  onSelectLanguage,
  currentLanguage,
}) => {
  const { t, supportedLanguages } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState<LanguageCode>(currentLanguage);

  // Sync with currentLanguage when opening
  React.useEffect(() => {
    if (isOpen) {
      setSelectedCode(currentLanguage);
      setSearchQuery('');
    }
  }, [isOpen, currentLanguage]);

  // Filtered languages based on search query
  const filteredLanguages = useMemo(() => {
    if (!searchQuery.trim()) {
      return supportedLanguages;
    }
    const q = searchQuery.toLowerCase().trim();
    return supportedLanguages.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [searchQuery, supportedLanguages]);

  const handleLanguageSelect = (code: LanguageCode) => {
    soundFX.playClick();
    triggerHaptic('selection');
    setSelectedCode(code);
    onSelectLanguage(code);
  };

  const handleDone = () => {
    soundFX.playClick();
    triggerHaptic('success');
    onSelectLanguage(selectedCode);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-pointer"
        />

        {/* TikTok Style Modal Container */}
        <motion.div
          initial={{ y: '100%', opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-lg bg-gradient-to-b from-[#33465E] to-[#203043] border-t-4 sm:border-4 border-white rounded-t-3xl sm:rounded-3xl flex flex-col h-[88vh] sm:h-[680px] max-h-[90vh] shadow-[0_12px_36px_rgba(0,0,0,0.6)] overflow-hidden z-10"
        >
          {/* Header */}
          <div className="h-14 px-4 border-b-2 border-white/20 flex items-center justify-between flex-shrink-0 bg-[#24354A]">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="text-xs font-black text-zinc-300 hover:text-white px-3 py-1.5 rounded-xl bg-[#152332] border border-white/20 cursor-pointer transition-colors uppercase"
            >
              {t('cancel', 'Cancel')}
            </button>

            <div className="flex items-center space-x-2 font-black text-base text-white uppercase tracking-wide">
              <Globe className="w-5 h-5 text-[#38BDF8] stroke-[2.5]" />
              <span>{t('language_title', 'Language')}</span>
            </div>

            <button
              type="button"
              onClick={handleDone}
              className="text-xs font-black text-white px-3 py-1.5 rounded-xl bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] cursor-pointer transition-colors uppercase shadow-sm"
            >
              {t('done', 'Done')}
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="p-3 bg-[#1D2B3D] border-b border-white/20 flex-shrink-0">
            <div className="relative flex items-center bg-[#152332] border border-white/30 rounded-2xl px-3.5 py-2.5 transition-colors shadow-inner">
              <Search className="w-4 h-4 text-zinc-400 mr-2 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_language', 'Search language')}
                className="w-full bg-transparent text-sm font-bold text-white placeholder-zinc-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Languages Single Clean Unified List */}
          <div className="flex-1 overflow-y-auto divide-y divide-white/10 scrollbar-thin bg-transparent">
            {filteredLanguages.length === 0 ? (
              <div className="py-12 text-center text-zinc-300 font-bold text-sm">
                {t('no_results', 'No languages found')}
              </div>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected = selectedCode === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleLanguageSelect(lang.code)}
                    className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/10 active:bg-white/20 transition-colors text-left cursor-pointer border-b border-white/10 last:border-b-0"
                  >
                    <div className="flex flex-col">
                      <span className="text-[15px] font-black text-white leading-tight">
                        {lang.nativeName}
                      </span>
                      <span className="text-xs text-zinc-300 font-semibold mt-0.5">
                        {lang.name}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-[#22C55E] flex items-center justify-center border border-white shadow-sm">
                        <Check className="w-4 h-4 text-white stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
