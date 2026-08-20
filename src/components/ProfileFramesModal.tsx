import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Check } from 'lucide-react';
import { User } from '../types';
import { PROFILE_FRAMES, ProfileFrame } from '../data/framesData';
import { ProfileFrameSvg } from './ProfileFrameSvg';
import { AvatarFrame } from './AvatarFrame';
import { Game3DHeartIcon } from './GameIcons';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';

interface ProfileFramesModalProps {
  user: User;
  onClose: () => void;
  onUpdateUser: (updates: Partial<User>) => void;
  onShowToast: (msg: string) => void;
  onOpenStore?: () => void;
}

export const ProfileFramesModal: React.FC<ProfileFramesModalProps> = ({
  user,
  onClose,
  onUpdateUser,
  onShowToast,
  onOpenStore,
}) => {
  const equippedFrameId = user.equippedFrame || 'heavy_metal';
  const unlockedFrames = user.unlockedFrames || ['heavy_metal', 'none'];

  // Default preview to currently equipped frame
  const [selectedFrameId, setSelectedFrameId] = useState<string>(equippedFrameId);
  const [showEquipSparkles, setShowEquipSparkles] = useState<boolean>(false);

  const currentFrameObj =
    PROFILE_FRAMES.find((f) => f.id === selectedFrameId) || PROFILE_FRAMES[0];

  const isEquipped = equippedFrameId === selectedFrameId;
  const isUnlocked =
    unlockedFrames.includes(selectedFrameId) ||
    selectedFrameId === 'none' ||
    selectedFrameId === 'heavy_metal';
  const isLockedTier = Boolean(currentFrameObj.isLockedTier);

  // Handle frame click
  const handleSelectFrame = (frame: ProfileFrame) => {
    soundFX.playClick();
    triggerHaptic('light');

    if (frame.isLockedTier) {
      onShowToast(frame.description || `Locked: ${frame.tierRequirement}`);
      return;
    }

    setSelectedFrameId(frame.id);
  };

  // Handle Apply or Purchase
  const handleApplyOrBuy = () => {
    if (isLockedTier) {
      triggerHaptic('warning');
      onShowToast(`Locked: ${currentFrameObj.tierRequirement}`);
      return;
    }

    if (isEquipped) {
      onShowToast('This frame is already equipped');
      return;
    }

    if (isUnlocked) {
      soundFX.playReward();
      triggerHaptic('success');
      setShowEquipSparkles(true);
      setTimeout(() => setShowEquipSparkles(false), 1200);

      onUpdateUser({ equippedFrame: selectedFrameId });
      onShowToast(`Equipped ${currentFrameObj.name}!`);
      return;
    }

    // Purchase logic
    const price = currentFrameObj.price || 500;
    if (user.hearts < price) {
      soundFX.playClick();
      triggerHaptic('warning');
      onShowToast(`Not enough Hearts! Need ${price.toLocaleString()} ❤️`);
      return;
    }

    soundFX.playJackpot();
    triggerHaptic('heavy');
    setShowEquipSparkles(true);
    setTimeout(() => setShowEquipSparkles(false), 1400);

    const newHearts = user.hearts - price;
    const newUnlocked = [...unlockedFrames, selectedFrameId];

    onUpdateUser({
      hearts: newHearts,
      unlockedFrames: newUnlocked,
      equippedFrame: selectedFrameId,
    });

    onShowToast(`Unlocked & equipped ${currentFrameObj.name}!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="w-full max-w-[440px] bg-[#E8EDF5] border-3 sm:border-4 border-white/95 rounded-[32px] text-zinc-900 relative flex flex-col max-h-[94vh] shadow-[0_12px_40px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        {/* TOP BAR / CLOSE BUTTON */}
        <button
          onClick={() => {
            soundFX.playClick();
            onClose();
          }}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-zinc-700/80 hover:bg-zinc-800 text-white flex items-center justify-center cursor-pointer transition-colors z-30 shadow-md"
          title="Close"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* TOP SPOTLIGHT PREVIEW SECTION (Matching the screenshot wood avatar card & right text) */}
        <div className="p-3.5 sm:p-4 bg-gradient-to-b from-[#FFFFFF] to-[#F1F5F9] border-b-2 border-zinc-200/80">
          <div className="flex items-center space-x-3.5 sm:space-x-4">
            {/* Left: Wooden Avatar Card with Live 3D Frame & Bottom Badge */}
            <div className="relative flex-shrink-0">
              <div
                className="w-24 h-28 sm:w-26 sm:h-30 rounded-2xl p-1.5 flex flex-col items-center justify-between shadow-lg relative border-2 border-[#8C5E32]"
                style={{
                  background: 'linear-gradient(180deg, #D4A373 0%, #BA7A44 50%, #9C5D28 100%)',
                }}
              >
                {/* Wood Texture Planks lines */}
                <div className="absolute inset-0 opacity-15 pointer-events-none rounded-2xl bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200 via-transparent to-black" />

                {/* Avatar with Live Frame */}
                <div className="relative w-18 h-18 sm:w-20 sm:h-20 mt-0.5">
                  <AvatarFrame
                    src={user.avatar}
                    alt={user.name}
                    frameId={selectedFrameId}
                    sizeClassName="w-18 h-18 sm:w-20 sm:h-20"
                    roundedClassName="rounded-xl"
                  />
                  {showEquipSparkles && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1.3, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute -inset-2 pointer-events-none flex items-center justify-center"
                    >
                      <span className="text-2xl animate-spin">✨</span>
                    </motion.div>
                  )}
                </div>

                {/* Bottom Player Badge (e.g. 🔥 OBERON, 20 🔥) */}
                <div className="w-full bg-[#78350F]/90 border border-amber-300/80 rounded-lg py-0.5 px-1 text-center shadow-xs">
                  <span className="text-[10px] font-black text-amber-200 tracking-tight uppercase truncate block drop-shadow-sm">
                    🔥 {user.name || 'OBERON'}, {user.age || 20} 🔥
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Status Text & 3D Apply Button */}
            <div className="flex-1 min-w-0 flex flex-col justify-center pr-6">
              <h3 className="text-sm sm:text-base font-extrabold text-zinc-900 leading-snug tracking-tight">
                {isEquipped
                  ? 'Season set. Equipped'
                  : isUnlocked
                  ? 'Season set. Owned'
                  : isLockedTier
                  ? `Locked (${currentFrameObj.tierRequirement})`
                  : 'Season set. Available for purchase'}
              </h3>
              <p className="text-[11px] font-bold text-zinc-500 line-clamp-1 mt-0.5 mb-2.5">
                {currentFrameObj.name}
              </p>

              {/* 3D Action Button */}
              {isEquipped ? (
                <button
                  type="button"
                  disabled
                  className="w-full sm:w-36 py-2 px-4 bg-zinc-300 border-2 border-zinc-400/60 text-zinc-500 font-black text-xs uppercase tracking-wider rounded-xl cursor-default flex items-center justify-center space-x-1 shadow-inner"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Applied</span>
                </button>
              ) : isUnlocked ? (
                <button
                  type="button"
                  onClick={handleApplyOrBuy}
                  className="w-full sm:w-36 py-2 px-4 bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] hover:from-[#5EEAD4] text-[#052E16] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md transition-all active:translate-y-1 active:border-b-0"
                >
                  Apply
                </button>
              ) : isLockedTier ? (
                <button
                  type="button"
                  disabled
                  className="w-full sm:w-36 py-2 px-4 bg-zinc-300 border-2 border-zinc-400 text-zinc-600 font-black text-xs uppercase tracking-wider rounded-xl cursor-not-allowed flex items-center justify-center space-x-1"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Locked</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyOrBuy}
                  className="w-full sm:w-40 py-2 px-3 bg-gradient-to-b from-[#F59E0B] to-[#D97706] border-b-4 border-[#B45309] hover:from-[#FBBF24] text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md transition-all active:translate-y-1 active:border-b-0 flex items-center justify-center space-x-1.5"
                >
                  <Game3DHeartIcon className="w-4 h-4" />
                  <span>Buy (500)</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 4-COLUMN FRAME GRID (EXACTLY MATCHING THE USER SCREENSHOT) */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 scrollbar-thin">
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {PROFILE_FRAMES.map((frame) => {
              const isSelected = selectedFrameId === frame.id;
              const isFrameEquipped = equippedFrameId === frame.id;
              const isLocked = Boolean(frame.isLockedTier);

              return (
                <motion.div
                  key={frame.id}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelectFrame(frame)}
                  className={`relative p-2 rounded-2xl flex flex-col items-center justify-between cursor-pointer transition-all ${
                    isFrameEquipped
                      ? 'bg-[#FEFCE8] border-2 border-[#EAB308] shadow-[0_4px_12px_rgba(234,179,8,0.3)] ring-2 ring-[#FDE047]'
                      : isSelected
                      ? 'bg-[#FFFFFF] border-2 border-[#3B82F6] shadow-md ring-2 ring-[#93C5FD]'
                      : isLocked
                      ? 'bg-[#F1F5F9]/80 border-2 border-dashed border-zinc-300 opacity-70'
                      : 'bg-[#FFFFFF] border-2 border-white hover:border-zinc-300 shadow-sm'
                  }`}
                  style={{ minHeight: '84px' }}
                >
                  {/* 3D Frame Preview Artwork */}
                  <div className="w-12 h-12 sm:w-13 sm:h-13 flex items-center justify-center my-0.5">
                    <ProfileFrameSvg
                      frameId={frame.id}
                      className="w-full h-full"
                      isStorePreview={true}
                    />
                  </div>

                  {/* Bottom Indicator (Heart Price, Green Checkmark, or Lock) */}
                  <div className="w-full mt-1 flex items-center justify-center">
                    {isFrameEquipped ? (
                      /* Green Checkmark Circle exactly as in screenshot */
                      <div className="w-5 h-5 rounded-full bg-[#22C55E] border border-white text-white flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                      </div>
                    ) : isLocked ? (
                      /* Silver 3D Padlock icon */
                      <div className="flex items-center justify-center">
                        <Lock className="w-4 h-4 text-zinc-400" />
                      </div>
                    ) : (
                      /* 3D Red Heart Icon + 500 Price */
                      <div className="flex items-center space-x-1">
                        <Game3DHeartIcon className="w-3.5 h-3.5" />
                        <span className="text-xs font-black text-zinc-900 font-sans leading-none">
                          {frame.price}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM FOOTER: Balance & Quick Top-Up */}
        <div className="p-3 bg-[#DCEBFF] border-t-2 border-white flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-[#1C3252]">Your Balance:</span>
            <span className="font-black text-amber-500 bg-[#1C3252] text-white px-2.5 py-0.5 rounded-full flex items-center space-x-1 shadow-xs">
              <Game3DHeartIcon className="w-3.5 h-3.5" />
              <span>{user.hearts.toLocaleString()}</span>
            </span>
          </div>

          {onOpenStore && (
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClose();
                onOpenStore();
              }}
              className="text-xs font-black text-[#16A34A] hover:underline cursor-pointer flex items-center space-x-1 uppercase tracking-wider"
            >
              <span>+ Get Hearts</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
