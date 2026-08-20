import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TikTokStreakIcon } from './GameIcons';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { X, Sparkles, AlertCircle, RotateCcw } from 'lucide-react';

export const STREAK_MILESTONES = [
  1, 10, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000,
  4000, 5000, 6000, 7000, 8000, 9000, 10000, 100000,
];

export function isStreakMilestone(days: number): boolean {
  return STREAK_MILESTONES.includes(days);
}

export function formatStreakNumber(num: number): string {
  return num.toLocaleString();
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

export interface TikTokStreakModalProps {
  isOpen: boolean;
  type: 'started' | 'milestone' | 'lost';
  streakDays: number;
  partnerName: string;
  partnerAvatar?: string;
  onClose: () => void;
  onRestoreStreak?: () => void;
}

export const TikTokStreakModal: React.FC<TikTokStreakModalProps> = ({
  isOpen,
  type,
  streakDays,
  partnerName,
  partnerAvatar,
  onClose,
  onRestoreStreak,
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!isOpen) return;

    // Trigger appropriate sound and haptics based on modal type
    if (type === 'lost') {
      soundFX.playStreakLost();
      triggerHaptic('heavy');
    } else if (type === 'milestone' && streakDays > 1) {
      soundFX.playStreakMilestone();
      triggerHaptic('heavy');
    } else {
      soundFX.playStreakFlame();
      triggerHaptic('medium');
    }

    // Generate celebratory particles for active streaks
    if (type !== 'lost') {
      const colors =
        streakDays >= 10000
          ? ['#FF0055', '#00F2FE', '#4FACFE', '#FFC700', '#FFFFFF', '#FF5000']
          : streakDays >= 1000
          ? ['#00F2FE', '#4FACFE', '#FFD700', '#FF8500', '#FFFFFF']
          : streakDays >= 100
          ? ['#FFD700', '#FFA500', '#FF4500', '#FF8500', '#FFFFFF']
          : ['#FF1E44', '#FF5000', '#FF8500', '#FFC700', '#FFFFFF'];

      const newParticles: Particle[] = Array.from({ length: 32 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 260,
        y: (Math.random() - 0.5) * 260,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.3,
        duration: Math.random() * 1.2 + 0.8,
      }));
      setParticles(newParticles);
    } else {
      // Smoke particles for lost streak
      const smokeParticles: Particle[] = Array.from({ length: 16 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 120,
        y: -Math.random() * 140 - 20,
        size: Math.random() * 12 + 6,
        color: '#6B7280',
        delay: Math.random() * 0.4,
        duration: Math.random() * 1.5 + 1.2,
      }));
      setParticles(smokeParticles);
    }
  }, [isOpen, type, streakDays]);

  if (!isOpen) return null;

  const isHighTier = streakDays >= 1000;
  const isGodTier = streakDays >= 10000;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        {/* Click outside to close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 22, stiffness: 320 }}
          className="relative w-full max-w-[340px] bg-[#161616] border border-zinc-800/90 rounded-[28px] p-6 text-center shadow-2xl overflow-hidden z-10 flex flex-col items-center"
        >
          {/* Background Rotating Aura for Milestones */}
          {type !== 'lost' && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 pointer-events-none opacity-25"
              style={{
                background: isGodTier
                  ? 'conic-gradient(from 0deg, #FF0055, #FF5000, #FFC700, #00F2FE, #9B51E0, #FF0055)'
                  : isHighTier
                  ? 'conic-gradient(from 0deg, #00F2FE, #4FACFE, #FFC700, #FF5000, #00F2FE)'
                  : 'conic-gradient(from 0deg, #FF1E44, #FF5000, #FFC700, #FF8500, #FF1E44)',
                filter: 'blur(32px)',
              }}
            />
          )}

          {/* Close Button */}
          <button
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full bg-zinc-800/60 hover:bg-zinc-700 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Center Graphic: Clean Bordered Card showing ONLY the Number (TikTok Style) */}
          <div className="relative my-5 flex items-center justify-center">
            {/* Particle Burst Emitters */}
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 0.4,
                }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: 0,
                  scale: type === 'lost' ? 2 : 1.2,
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                  ease: 'easeOut',
                }}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  filter: type === 'lost' ? 'blur(3px)' : 'drop-shadow(0 0 4px currentColor)',
                }}
              />
            ))}

            {type === 'lost' ? (
              /* Cold, extinguished, cracked broken container */
              <div className="relative">
                <motion.div
                  initial={{ scale: 0.6, rotate: -8 }}
                  animate={{ scale: [1, 0.96, 1], rotate: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-28 h-28 rounded-3xl bg-[#1C1C1E] border border-zinc-700/80 flex flex-col items-center justify-center relative shadow-inner"
                >
                  <span className="text-4xl mb-1">💔</span>
                  <span className="text-xl font-black text-zinc-500 line-through">
                    {formatStreakNumber(streakDays)}
                  </span>
                </motion.div>
              </div>
            ) : (
              /* Clean Bordered Milestone Number Card (TikTok Style) */
              <div className="relative flex items-center justify-center">
                {/* Soft Ambient Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.35, 0.6, 0.35],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2 rounded-3xl blur-xl pointer-events-none"
                  style={{
                    background: isGodTier
                      ? 'radial-gradient(circle, #FF0055 0%, #FFC700 60%, transparent 80%)'
                      : isHighTier
                      ? 'radial-gradient(circle, #00F2FE 0%, #FF8500 60%, transparent 80%)'
                      : 'radial-gradient(circle, #FE2C55 0%, #FF7A00 60%, transparent 80%)',
                  }}
                />

                {/* Bordered Number Card with Smooth Animation */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    damping: 20,
                    stiffness: 300,
                    delay: 0.08,
                  }}
                  className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-[#1C1C1E] border-2 border-zinc-700/90 shadow-2xl flex items-center justify-center p-4"
                >
                  {/* Subtle Inner Accent Border */}
                  <div className="w-full h-full rounded-2xl bg-zinc-900/90 border border-white/5 flex items-center justify-center">
                    <span className="text-5xl sm:text-6xl font-black text-white tracking-tight drop-shadow-md select-none">
                      {formatStreakNumber(streakDays)}
                    </span>
                  </div>
                </motion.div>
              </div>
            )}
          </div>

          {/* Heading & Subtitle (No Fire Emojis) */}
          {type === 'lost' ? (
            <>
              <h3 className="text-xl font-black text-white mt-2 tracking-tight">
                Streak lost
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed max-w-[260px]">
                Your streak with <span className="text-white font-semibold">{partnerName}</span>{' '}
                has ended because no messages were sent in the last 24 hours.
              </p>
            </>
          ) : type === 'started' || streakDays === 1 ? (
            <>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-zinc-200 text-xs font-black tracking-wide uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FE2C55]" />
                <span>New Streak Started</span>
              </div>
              <h3 className="text-2xl font-black text-white mt-1 tracking-tight">
                1-Day Streak
              </h3>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed max-w-[260px]">
                You and <span className="text-white font-bold">{partnerName}</span> started a
                streak! Keep sending messages every 24 hours to keep it going.
              </p>
            </>
          ) : (
            <>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-zinc-200 text-xs font-black tracking-wide uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FE2C55]" />
                <span>Milestone Reached</span>
              </div>
              <h3 className="text-2xl font-black text-white mt-1 tracking-tight">
                {formatStreakNumber(streakDays)}-Day Streak
              </h3>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed max-w-[260px]">
                You and{' '}
                <span className="text-white font-bold">{partnerName}</span> reached a{' '}
                <span className="text-white font-bold">
                  {formatStreakNumber(streakDays)}-day streak
                </span>
                ! Send a message every 24 hours to continue.
              </p>
            </>
          )}

          {/* Action Buttons (No Fire Emojis) */}
          <div className="w-full mt-6 space-y-2">
            {type === 'lost' ? (
              <>
                {onRestoreStreak && (
                  <button
                    onClick={() => {
                      soundFX.playClick();
                      triggerHaptic('medium');
                      onRestoreStreak();
                    }}
                    className="w-full py-3.5 px-4 rounded-2xl bg-[#FE2C55] hover:bg-[#e02449] active:scale-98 text-white font-bold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Restore Streak</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    soundFX.playClick();
                    onClose();
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Start a New Streak
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  onClose();
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#FE2C55] hover:bg-[#e02449] active:scale-98 text-white font-bold text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Continue</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
