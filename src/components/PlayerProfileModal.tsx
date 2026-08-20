import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoomPlayer, User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { AvatarFrame } from './AvatarFrame';
import { useLanguage } from '../utils/i18n';
import { DEFAULT_AVATARS } from '../data/mockData';
import {
  StoneTrophyIcon,
  BronzeTrophyIcon,
  SilverTrophyIcon,
  GoldTrophyIcon,
  DiamondTrophyIcon,
  RoyalTrophyIcon,
  KissGameIcon,
  EmotionGameIcon,
  HeartGameIcon,
  ChatSendIcon,
  GiftGameIcon,
  GameBackpackIcon,
} from './GameIcons';

interface PlayerProfileModalProps {
  player: RoomPlayer | Partial<User>;
  isSelf?: boolean;
  isBlocked?: boolean;
  userHearts: number;
  onClose: () => void;
  onOpenMessage?: (partner: RoomPlayer | Partial<User>) => void;
  onOpenGift?: (recipient: RoomPlayer | Partial<User>) => void;
  onSendKiss?: (recipient: RoomPlayer | Partial<User>) => void;
  onSendAdmire?: (recipient: RoomPlayer | Partial<User>) => void;
  onKickPlayer?: (player: RoomPlayer | Partial<User>) => void;
  onUnblockPlayer?: (playerId: string) => void;
}

const getBigLeagueIcon = (leagueName?: string) => {
  const l = (leagueName || 'Gold').toLowerCase();
  if (l.includes('royal')) return <RoyalTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
  if (l.includes('diamond')) return <DiamondTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
  if (l.includes('gold')) return <GoldTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
  if (l.includes('silver')) return <SilverTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
  if (l.includes('stone')) return <StoneTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
  return <BronzeTrophyIcon className="w-8 h-8 drop-shadow-lg" />;
};

export const PlayerProfileModal: React.FC<PlayerProfileModalProps> = ({
  player,
  isSelf,
  isBlocked = false,
  onClose,
  onOpenMessage,
  onOpenGift,
  onSendKiss,
  onSendAdmire,
  onKickPlayer,
  onUnblockPlayer,
}) => {
  const { t } = useLanguage();
  const [showKickConfirm, setShowKickConfirm] = useState(false);

  const displayName = isBlocked ? 'User not found' : (player.name || 'Player');
  const defaultGenderAvatar = player.gender === 'Boy' ? DEFAULT_AVATARS.Boy : DEFAULT_AVATARS.Girl;
  const displayAvatar = isBlocked ? defaultGenderAvatar : (player.avatar || defaultGenderAvatar);

  const handleAction = (actionFn?: () => void) => {
    soundFX.playClick();
    triggerHaptic('medium');
    if (actionFn) {
      actionFn();
    }
  };

  const confirmKick = () => {
    soundFX.playClick();
    triggerHaptic('heavy');
    if (onKickPlayer) {
      onKickPlayer(player);
    }
    setShowKickConfirm(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 select-none">
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-t-3xl sm:rounded-3xl p-5 text-white relative border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center font-black text-sm cursor-pointer shadow-sm"
        >
          ✕
        </button>

        {/* Profile Header */}
        <div className="flex items-center space-x-4 mb-4">
          <AvatarFrame
            src={displayAvatar}
            alt={displayName}
            frameId={isBlocked ? 'none' : (player.equippedFrame || (player as RoomPlayer).frameStyle || 'none')}
            sizeClassName="w-20 h-20"
            roundedClassName="rounded-2xl"
          />

          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-black text-white uppercase tracking-wide drop-shadow">{displayName}</h3>
            </div>
            {!isBlocked && (
              <>
                <div className="flex items-center space-x-2 text-xs text-zinc-300 font-bold mt-1">
                  <span>{player.gender === 'Boy' ? t('boy', 'Boy') : player.gender === 'Girl' ? t('girl', 'Girl') : (player.gender || 'Boy')}</span>
                  <span>•</span>
                  <span>{player.age || 20} y/o</span>
                  <span>•</span>
                  <div className="flex items-center" title={`${(player as RoomPlayer).league || 'Gold'} League`}>
                    {getBigLeagueIcon((player as RoomPlayer).league)}
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-xs font-black bg-[#152332] px-2.5 py-0.5 rounded-lg text-[#38BDF8] border border-white/20 shadow-inner">
                    {t('level', 'Level')} {player.level || 1}
                  </span>
                  <span className="text-xs text-amber-300 font-bold">Rank #{player.rank || 42}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Own XP Progress Bar (Only for Own Profile) */}
        {isSelf && (
          <div className="mb-4 bg-[#152332] p-3 rounded-2xl border-2 border-white/20 shadow-inner">
            <div className="flex justify-between text-xs font-black text-zinc-300 mb-1">
              <span>Level Progress (XP)</span>
              <span className="text-[#4ADE80]">
                {player.xp || 150} / {player.maxXp || 300} XP
              </span>
            </div>
            <div className="w-full h-3 bg-[#0E1722] rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#22C55E] to-[#4ADE80] rounded-full shadow-sm"
                style={{
                  width: `${Math.min(100, (((player.xp || 150) / (player.maxXp || 300)) * 100))}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Player Stats Grid */}
        {!isBlocked && (
          <div className="grid grid-cols-3 gap-2 mb-5">
            <div className="bg-[#1D2B3D] p-2 rounded-xl text-center border-2 border-white/20 flex flex-col items-center shadow-md">
              <KissGameIcon className="w-5 h-5 text-rose-500 mb-1 drop-shadow" />
              <span className="text-xs font-black text-white">{player.kissPoints || 0}</span>
              <span className="text-[9px] text-zinc-300 block font-bold">{t('kiss_points', 'Kiss Pts')}</span>
            </div>
            <div className="bg-[#1D2B3D] p-2 rounded-xl text-center border-2 border-white/20 flex flex-col items-center shadow-md">
              <EmotionGameIcon className="w-5 h-5 text-cyan-400 mb-1 drop-shadow" />
              <span className="text-xs font-black text-white">{player.emotionPoints || 0}</span>
              <span className="text-[9px] text-zinc-300 block font-bold">{t('emotion_points', 'Emotions')}</span>
            </div>
            <div className="bg-[#1D2B3D] p-2 rounded-xl text-center border-2 border-white/20 flex flex-col items-center shadow-md">
              <HeartGameIcon className="w-5 h-5 text-rose-500 mb-1 drop-shadow" />
              <span className="text-xs font-black text-white">{player.admire || 0}</span>
              <span className="text-[9px] text-zinc-300 block font-bold">{t('admiration', 'Admire')}</span>
            </div>
          </div>
        )}

        {/* Actions for Other Players */}
        {isBlocked ? (
          <div className="bg-[#152332] p-4 rounded-2xl text-center space-y-3 border-2 border-white/20 shadow-md">
            <p className="text-xs text-zinc-300 font-semibold">
              This account is currently blocked or unavailable.
            </p>
            {onUnblockPlayer && player.id && (
              <button
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  onUnblockPlayer(player.id!);
                  onClose();
                }}
                className="w-full py-2.5 bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white font-black text-xs rounded-xl cursor-pointer shadow-md uppercase"
              >
                Unblock
              </button>
            )}
          </div>
        ) : !isSelf ? (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleAction(() => onOpenMessage?.(player))}
                className="py-3 bg-gradient-to-b from-[#0284C7] to-[#0369A1] border-b-2 border-[#075985] hover:from-[#38BDF8] text-white font-black text-xs rounded-2xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
              >
                <ChatSendIcon className="w-4 h-4 text-white drop-shadow" />
                <span>{t('send_chat', 'Message')}</span>
              </button>
              <button
                onClick={() => handleAction(() => onOpenGift?.(player))}
                className="py-3 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-2xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
              >
                <GiftGameIcon className="w-4 h-4 text-white drop-shadow" />
                <span>{t('send_gift', 'Send Gift')}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleAction(() => onSendKiss?.(player))}
                className="py-2.5 bg-[#1D2B3D] hover:bg-[#25374E] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-all border border-white/30 shadow-sm uppercase"
              >
                <KissGameIcon className="w-4 h-4 text-[#FF0055]" />
                <span>{t('kiss', 'Kiss')}</span>
              </button>
              <button
                onClick={() => handleAction(() => onSendAdmire?.(player))}
                className="py-2.5 bg-[#1D2B3D] hover:bg-[#25374E] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-all border border-white/30 shadow-sm uppercase"
              >
                <HeartGameIcon className="w-4 h-4 text-[#FF0055]" />
                <span>{t('admiration', 'Admire')}</span>
              </button>
              <button
                onClick={() => setShowKickConfirm(true)}
                className="py-2.5 bg-[#1D2B3D] hover:bg-[#25374E] text-[#EF4444] font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-all border border-white/30 shadow-sm uppercase"
              >
                <GameBackpackIcon className="w-4 h-4 text-zinc-400" />
                <span>Kick</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-xs text-zinc-300 font-bold italic">
            This is your own active player card.
          </p>
        )}

        {/* Kick Confirmation Dialog */}
        <AnimatePresence>
          {showKickConfirm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#203043] rounded-3xl p-6 flex flex-col items-center justify-center text-center z-30 border-4 border-white shadow-2xl"
            >
              <GameBackpackIcon className="w-10 h-10 text-amber-300 mb-2 drop-shadow" />
              <h4 className="text-lg font-black text-white uppercase">Kick {displayName}?</h4>
              <p className="text-xs text-zinc-300 my-3 font-semibold">
                They will be automatically moved to another available table in FlirtHubX.
              </p>
              <div className="flex space-x-3 w-full">
                <button
                  onClick={() => setShowKickConfirm(false)}
                  className="flex-1 py-2.5 bg-[#152332] text-white font-black text-xs rounded-xl cursor-pointer border border-white/30 uppercase"
                >
                  {t('cancel', 'Cancel')}
                </button>
                <button
                  onClick={confirmKick}
                  className="flex-1 py-2.5 bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-black text-xs rounded-xl cursor-pointer shadow-md uppercase"
                >
                  Confirm Kick
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
