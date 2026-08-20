import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { RoomPlayer, User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { AvatarFrame } from './AvatarFrame';
import { DEFAULT_AVATARS } from '../data/mockData';
import { KissGameIcon } from './GameIcons';

interface PlayerCardProps {
  player: RoomPlayer | Partial<User>;
  isSelf?: boolean;
  isSelected?: boolean;
  isBlocked?: boolean;
  onSelect: () => void;
  size?: 'normal' | 'compact';
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  isSelected,
  isBlocked = false,
  onSelect,
  size = 'normal',
}) => {
  const handleClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    onSelect();
  };

  const p = player as RoomPlayer;
  const frameId = isBlocked ? 'none' : (p.equippedFrame || p.frameStyle || 'none');
  const defaultGenderAvatar = p.gender === 'Boy' ? DEFAULT_AVATARS.Boy : DEFAULT_AVATARS.Girl;
  const displayAvatar = isBlocked ? defaultGenderAvatar : (p.avatar || defaultGenderAvatar);
  const displayName = isBlocked ? 'User not found' : (p.name || 'Player');
  const displayAge = p.age || 20;

  const containerSize = size === 'compact' ? 'w-[72px]' : 'w-[84px] sm:w-[94px]';
  const avatarSize = size === 'compact' ? 'w-[52px] h-[52px]' : 'w-[64px] sm:w-[70px] h-[64px] sm:h-[70px]';

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`relative flex flex-col items-center justify-center cursor-pointer select-none ${containerSize}`}
    >
      {/* AVATAR CONTAINER */}
      <div className="relative">
        {/* TOP-RIGHT CORNER KISS BADGE: Micro-compact red lipstick kiss mark overlay (max 18px) */}
        {Boolean(p.kissPoints && p.kissPoints > 0) && (
          <div className="absolute -top-1 -right-1 z-40 flex items-center justify-center pointer-events-none select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            <div className="relative flex items-center justify-center w-[18px] h-[18px] bg-rose-600/90 rounded-full border border-rose-400/50 p-0.5">
              <KissGameIcon className="w-3.5 h-3.5" />
              {/* White Counter Text Inside Badge */}
              <span className="absolute inset-0 flex items-center justify-center text-white font-black text-[7.5px] leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,1)]">
                {p.kissPoints}
              </span>
            </div>
          </div>
        )}

        {/* Avatar Frame with Transparent Vector Overlay */}
        <div className={`relative ${isSelected ? 'ring-2 ring-[#22C55E] rounded-2xl' : ''}`}>
          <AvatarFrame
            src={displayAvatar}
            alt={displayName}
            frameId={frameId}
            sizeClassName={avatarSize}
            roundedClassName="rounded-2xl"
          />

          {/* Emotion Reaction Overlay */}
          {p.currentEmotion && !isBlocked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1.1 }}
              exit={{ scale: 0 }}
              className="absolute inset-0 bg-black/80 flex items-center justify-center text-xl z-30 rounded-2xl"
            >
              {p.currentEmotion}
            </motion.div>
          )}
        </div>
      </div>

      {/* PLAYER NAME (White text only, no border/background, truncated if long) */}
      <div className="mt-1 w-full flex items-center justify-center px-0.5">
        <span className="text-white font-semibold text-[11px] sm:text-[12px] tracking-tight truncate max-w-full leading-tight text-center">
          {displayName}
        </span>
      </div>
    </motion.div>
  );
};
