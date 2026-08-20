import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RoomPlayer, User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { X, Heart, ArrowRight } from 'lucide-react';
import { BottleGameIcon, KissGameIcon, GiftGameIcon } from './GameIcons';
import { useLanguage } from '../utils/i18n';

interface SpinTheBottleModalProps {
  roomPlayers: RoomPlayer[];
  currentUser: User;
  onClose: () => void;
  onAwardKiss: (targetPlayer: RoomPlayer) => void;
  onOpenGiftForPlayer: (targetPlayer: RoomPlayer) => void;
}

export const SpinTheBottleModal: React.FC<SpinTheBottleModalProps> = ({
  roomPlayers,
  currentUser,
  onClose,
  onAwardKiss,
  onOpenGiftForPlayer,
}) => {
  const { t } = useLanguage();
  const [phase, setPhase] = useState<'idle' | 'spinning' | 'stopped' | 'kissing'>('idle');
  const [rotation, setRotation] = useState<number>(0);
  const [targetPlayer, setTargetPlayer] = useState<RoomPlayer | null>(null);
  const [kissSuccessMessage, setKissSuccessMessage] = useState<string | null>(null);

  // Exclude current user from spin targets if other players exist
  const eligibleTargets = roomPlayers.filter((p) => p.id !== currentUser.id);
  const spinTargets = eligibleTargets.length > 0 ? eligibleTargets : roomPlayers;

  const handleSpin = () => {
    if (phase === 'spinning' || phase === 'kissing') return;

    soundFX.playClick();
    triggerHaptic('heavy');
    setPhase('spinning');
    setKissSuccessMessage(null);

    // Pick random target
    const randomIndex = Math.floor(Math.random() * spinTargets.length);
    const chosenTarget = spinTargets[randomIndex];
    setTargetPlayer(chosenTarget);

    // Calculate rotation angle (e.g. 5 full spins + slice angle)
    const sliceAngle = 360 / Math.max(1, spinTargets.length);
    const targetAngle = randomIndex * sliceAngle + sliceAngle / 2;
    const fullSpins = 360 * 5;
    const totalRotation = rotation + fullSpins + targetAngle + (Math.random() * 20 - 10);

    setRotation(totalRotation);

    // After 3.5s rotation animation completes
    setTimeout(() => {
      soundFX.playReward();
      triggerHaptic('success');
      setPhase('stopped');
    }, 3500);
  };

  const handleKissClick = () => {
    if (!targetPlayer || phase === 'kissing') return;

    soundFX.playKiss();
    triggerHaptic('heavy');
    setPhase('kissing');

    // Play 2.5 second kiss animation sequence
    setTimeout(() => {
      soundFX.playReward();
      triggerHaptic('success');
      onAwardKiss(targetPlayer);
      setKissSuccessMessage(`${targetPlayer.name} received a Kiss! +1 Kiss Point`);

      setTimeout(() => {
        setPhase('idle');
      }, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-5 text-white relative flex flex-col items-center overflow-hidden border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        {/* Modal Header */}
        <div className="w-full flex items-center justify-between pb-3 border-b-2 border-white/20 z-10">
          <div className="flex items-center space-x-2">
            <BottleGameIcon className="w-6 h-6 drop-shadow" />
            <div>
              <h3 className="text-base font-black text-white uppercase tracking-wide">
                Spin the Bottle
              </h3>
              <p className="text-[10px] text-zinc-300 font-bold">
                Spin to select a player for a kiss!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#152332] text-white hover:bg-white/20 flex items-center justify-center font-bold text-xs cursor-pointer border border-white/20 shadow-sm"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* ROMANTIC KISS ANIMATION OVERLAY */}
        <AnimatePresence>
          {phase === 'kissing' && targetPlayer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#000000] z-30 flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="flex items-center space-x-6 my-4 z-10">
                {/* Current User Avatar */}
                <motion.div
                  initial={{ x: -40, scale: 0.9 }}
                  animate={{ x: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-18 h-18 rounded-2xl overflow-hidden bg-[#111111] border border-zinc-800">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-xs font-bold text-white mt-1.5">{currentUser.name}</span>
                </motion.div>

                {/* Kiss Icon */}
                <KissGameIcon className="w-10 h-10 animate-pulse" />

                {/* Target Avatar */}
                <motion.div
                  initial={{ x: 40, scale: 0.9 }}
                  animate={{ x: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-18 h-18 rounded-2xl overflow-hidden bg-[#111111] border border-zinc-800">
                    <img
                      src={targetPlayer.avatar}
                      alt={targetPlayer.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-xs font-bold text-white mt-1.5">{targetPlayer.name}</span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 px-4 py-2 bg-[#111111] rounded-xl text-white text-xs font-bold uppercase flex items-center space-x-2"
              >
                <KissGameIcon className="w-4 h-4" />
                <span>Kissing {targetPlayer.name}...</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTLE SPIN TABLE STAGE */}
        <div className="relative w-64 h-64 my-4 flex items-center justify-center">
          {/* Outer Ring Table */}
          <div className="absolute inset-0 rounded-full bg-[#111111] border border-zinc-800/80" />

          {/* Player Seats around Bottle */}
          {spinTargets.map((player, idx) => {
            const angle = (idx * (360 / spinTargets.length) * Math.PI) / 180;
            const radius = 95; // radius in px
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            const isSelected = targetPlayer?.id === player.id && phase === 'stopped';

            return (
              <div
                key={player.id}
                className={`absolute flex flex-col items-center transition-transform duration-300 z-10 ${
                  isSelected ? 'scale-110 z-20' : 'opacity-80'
                }`}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                <div
                  className={`w-10 h-10 rounded-xl overflow-hidden ${
                    isSelected
                      ? 'bg-[#00C853] ring-2 ring-[#00C853]'
                      : 'bg-[#111111] border border-zinc-800'
                  }`}
                >
                  <img
                    src={player.avatar}
                    alt={player.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-bold text-[#A3A3A3] mt-0.5 max-w-[50px] truncate">
                  {player.name}
                </span>
              </div>
            );
          })}

          {/* CENTRAL BOTTLE */}
          <div
            className="w-24 h-24 flex items-center justify-center z-10 cursor-pointer"
            onClick={handleSpin}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition:
                phase === 'spinning'
                  ? 'transform 3.5s cubic-bezier(0.15, 0.9, 0.2, 1)'
                  : 'none',
            }}
          >
            {/* Custom SVG Sleek Green FlirtHubX Bottle */}
            <svg viewBox="0 0 100 200" className="w-16 h-32">
              <defs>
                <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00C853" />
                  <stop offset="100%" stopColor="#004D20" />
                </linearGradient>
              </defs>
              {/* Cork / Cap */}
              <rect x="42" y="10" width="16" height="12" rx="2" fill="#FFFFFF" />
              {/* Bottle Neck */}
              <rect x="44" y="22" width="12" height="40" fill="url(#bottleGrad)" />
              {/* Bottle Body */}
              <path
                d="M 44 62 C 20 80 20 120 20 170 C 20 185 30 190 50 190 C 70 190 80 185 80 170 C 80 120 80 80 56 62 Z"
                fill="url(#bottleGrad)"
              />
              {/* Label */}
              <rect x="30" y="110" width="40" height="30" rx="4" fill="#000000" />
              <text x="50" y="128" fill="#00C853" fontSize="10" fontWeight="bold" textAnchor="middle">
                FHX
              </text>
            </svg>
          </div>
        </div>

        {/* RESULTS & ACTION CONTROLS */}
        <div className="w-full mt-2 space-y-2 z-10">
          {kissSuccessMessage && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-2.5 bg-[#152332] rounded-xl text-center text-xs font-black text-white flex items-center justify-center space-x-1.5 border-2 border-white/30 shadow-md"
            >
              <KissGameIcon className="w-4 h-4 text-[#FF0055] drop-shadow" />
              <span>{kissSuccessMessage}</span>
            </motion.div>
          )}

          {phase === 'stopped' && targetPlayer && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-[#1D2B3D] rounded-2xl text-center space-y-2 border-2 border-white/40 shadow-md"
            >
              <div className="text-xs font-black text-[#4ADE80] flex items-center justify-center space-x-1 uppercase">
                <BottleGameIcon className="w-4 h-4" />
                <span>Bottle stopped!</span>
              </div>
              <div className="text-sm font-black text-white flex items-center justify-center space-x-2">
                <span className="flex items-center space-x-1 text-rose-400">
                  <Heart className="w-3.5 h-3.5 fill-[#FF0055] text-[#FF0055]" />
                  <span>{currentUser.name}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#4ADE80] stroke-[3]" />
                <span className="text-white">{targetPlayer.name}</span>
              </div>

              {/* Interaction Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handleKissClick}
                  className="py-2.5 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
                >
                  <KissGameIcon className="w-4 h-4" />
                  <span>{t('kiss', 'KISS')}</span>
                </button>

                <button
                  onClick={() => {
                    onOpenGiftForPlayer(targetPlayer);
                    onClose();
                  }}
                  className="py-2.5 bg-gradient-to-b from-[#0284C7] to-[#0369A1] border-b-2 border-[#075985] hover:from-[#38BDF8] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-transform active:translate-y-0.5 shadow-md uppercase"
                >
                  <GiftGameIcon className="w-4 h-4" />
                  <span>{t('send_gift', 'GIFT')}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* SPIN BUTTON */}
          {phase !== 'kissing' && (
            <button
              onClick={handleSpin}
              disabled={phase === 'spinning'}
              className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-md ${
                phase === 'spinning'
                  ? 'bg-[#152332] text-zinc-500 cursor-not-allowed border border-white/10'
                  : 'bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white cursor-pointer active:translate-y-1 active:border-b-0 shadow-[0_6px_20px_rgba(34,197,94,0.4)]'
              }`}
            >
              <BottleGameIcon className="w-5 h-5 drop-shadow" />
              <span>{phase === 'spinning' ? t('spinning', 'BOTTLE SPINNING...') : t('spin_bottle', 'SPIN THE BOTTLE')}</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
