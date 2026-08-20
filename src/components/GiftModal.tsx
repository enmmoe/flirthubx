import React from 'react';
import { motion } from 'motion/react';
import { Gift as GiftIcon, Heart, Lock, X, Plus } from 'lucide-react';
import { Gift, RoomPlayer, User } from '../types';
import { GIFTS_CATALOG } from '../data/mockData';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';

interface GiftModalProps {
  recipient: RoomPlayer | Partial<User>;
  userLevel: number;
  userHearts: number;
  onClose: () => void;
  onSendGift: (gift: Gift, recipient: RoomPlayer | Partial<User>) => void;
  onOpenStore: () => void;
}

export const GiftModal: React.FC<GiftModalProps> = ({
  recipient,
  userLevel,
  userHearts,
  onClose,
  onSendGift,
  onOpenStore,
}) => {
  const { t } = useLanguage();
  const handleSelectGift = (gift: Gift) => {
    if (userLevel < gift.minLevel) {
      soundFX.playClick();
      triggerHaptic('warning');
      return;
    }

    if (userHearts < gift.heartCost) {
      soundFX.playClick();
      triggerHaptic('warning');
      onOpenStore();
      return;
    }

    soundFX.playGift();
    triggerHaptic('success');
    onSendGift(gift, recipient);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 select-none">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-t-3xl sm:rounded-3xl p-5 text-white relative max-h-[85vh] flex flex-col border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-white/20">
          <div>
            <h3 className="text-lg font-black text-white flex items-center space-x-2 uppercase tracking-wide">
              <GiftIcon className="w-5 h-5 text-[#FF0055] drop-shadow" />
              <span>{t('send_gift', 'Send Room Gift')}</span>
            </h3>
            <p className="text-xs text-zinc-300 font-bold">
              To <span className="text-[#4ADE80] font-black">{recipient.name}</span>
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenStore}
              className="px-3 py-1 bg-[#152332] rounded-xl text-xs font-black text-white flex items-center space-x-1.5 cursor-pointer border-2 border-white/30 shadow-inner"
            >
              <Heart className="w-3.5 h-3.5 fill-[#FF0055] text-[#FF0055]" />
              <span>{userHearts.toLocaleString()}</span>
              <Plus className="w-3.5 h-3.5 text-[#4ADE80] stroke-[3]" />
            </button>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center font-bold text-xs cursor-pointer shadow-sm"
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Gifts Grid */}
        <div className="grid grid-cols-2 gap-2.5 my-4 overflow-y-auto pr-1 max-h-96">
          {GIFTS_CATALOG.map((gift) => {
            const isLocked = userLevel < gift.minLevel;
            const canAfford = userHearts >= gift.heartCost;

            return (
              <motion.div
                key={gift.id}
                whileTap={!isLocked ? { scale: 0.96 } : undefined}
                onClick={() => handleSelectGift(gift)}
                className={`p-3 rounded-2xl flex flex-col justify-between transition-all cursor-pointer relative border-2 ${
                  isLocked
                    ? 'bg-[#152332]/60 border-white/10 opacity-60'
                    : 'bg-[#1D2B3D] border-white/40 hover:border-white shadow-md'
                }`}
              >
                {/* 18+ Badge if romantic mature item */}
                {gift.is18Plus && (
                  <span className="absolute top-2 right-2 bg-gradient-to-r from-rose-600 to-red-600 text-[9px] font-black px-1.5 py-0.5 rounded-full text-white border border-white">
                    18+
                  </span>
                )}

                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#2B3F58] to-[#192738] border-2 border-white/40 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                    <GiftIcon className="w-5 h-5 text-amber-300 drop-shadow" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-black truncate text-white uppercase">{gift.name}</h4>
                    <p className="text-[10px] text-zinc-300 font-semibold leading-tight line-clamp-2">
                      {gift.description}
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 flex items-center justify-between border-t border-white/10">
                  {isLocked ? (
                    <span className="text-[10px] font-black text-amber-400 bg-[#152332] px-2 py-0.5 rounded-full flex items-center space-x-1 border border-amber-400/30">
                      <Lock className="w-3 h-3 text-amber-400" />
                      <span>Lvl {gift.minLevel}</span>
                    </span>
                  ) : (
                    <span
                      className={`text-xs font-black flex items-center space-x-1 ${
                        canAfford ? 'text-white' : 'text-rose-400'
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5 fill-[#FF0055] text-[#FF0055]" />
                      <span>{gift.heartCost}</span>
                    </span>
                  )}

                  {!isLocked && (
                    <span className="text-[10px] font-black text-white bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b border-[#14532D] px-2 py-0.5 rounded-lg shadow-sm">
                      SEND
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
