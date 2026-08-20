import React from 'react';
import { motion } from 'motion/react';
import { Smile, Lock, X } from 'lucide-react';
import { EMOTIONS_CATALOG } from '../data/mockData';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';

interface EmotionModalProps {
  userLevel: number;
  onClose: () => void;
  onSelectEmotion: (emotion: typeof EMOTIONS_CATALOG[0]) => void;
}

export const EmotionModal: React.FC<EmotionModalProps> = ({
  userLevel,
  onClose,
  onSelectEmotion,
}) => {
  const { t } = useLanguage();
  const handleSelect = (emotion: typeof EMOTIONS_CATALOG[0]) => {
    if (userLevel < emotion.minLevel) {
      soundFX.playClick();
      triggerHaptic('warning');
      return;
    }

    soundFX.playClick();
    triggerHaptic('success');
    onSelectEmotion(emotion);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 select-none">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-t-3xl sm:rounded-3xl p-5 text-white relative border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-white/20">
          <div>
            <h3 className="text-lg font-black text-white flex items-center space-x-2 uppercase tracking-wide">
              <Smile className="w-5 h-5 text-amber-300 drop-shadow" />
              <span>{t('express_emotion', 'Room Emotions & Gestures')}</span>
            </h3>
            <p className="text-xs text-zinc-300 font-bold">
              Express yourself in the room & earn Emotion Points!
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center font-bold text-xs cursor-pointer shadow-sm"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 my-4 max-h-80 overflow-y-auto pr-1">
          {EMOTIONS_CATALOG.map((emo) => {
            const isLocked = userLevel < emo.minLevel;
            return (
              <motion.button
                key={emo.id}
                whileTap={!isLocked ? { scale: 0.95 } : undefined}
                onClick={() => handleSelect(emo)}
                className={`p-3 rounded-2xl flex items-center space-x-2.5 text-left transition-all cursor-pointer border-2 ${
                  isLocked
                    ? 'bg-[#152332]/60 border-white/10 opacity-60'
                    : 'bg-[#1D2B3D] border-white/30 hover:border-white shadow-md'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-b from-[#2B3F58] to-[#192738] border border-white/40 flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Smile className="w-4 h-4 text-amber-300 drop-shadow" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="text-xs font-black truncate text-white uppercase">{emo.label}</h4>
                  <p className="text-[10px] text-zinc-300 font-bold flex items-center space-x-1 mt-0.5">
                    {isLocked ? (
                      <>
                        <Lock className="w-3 h-3 text-amber-400" />
                        <span className="text-amber-400 font-black">Lvl {emo.minLevel}</span>
                      </>
                    ) : (
                      <span className="text-[#4ADE80] font-black">+1 Emotion Pt</span>
                    )}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
