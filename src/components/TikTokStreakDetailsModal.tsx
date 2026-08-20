import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TikTokStreakIcon, TikTokStreakBadge } from './GameIcons';
import { STREAK_MILESTONES, formatStreakNumber } from './TikTokStreakModal';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { X, Flame, Sparkles, Award, ShieldAlert, RotateCcw } from 'lucide-react';

interface TikTokStreakDetailsModalProps {
  isOpen: boolean;
  streakDays: number;
  partnerName: string;
  partnerAvatar?: string;
  onClose: () => void;
  onTestMilestone?: (milestone: number) => void;
  onTestStreakLost?: () => void;
  onRestoreStreak?: () => void;
}

export const TikTokStreakDetailsModal: React.FC<TikTokStreakDetailsModalProps> = ({
  isOpen,
  streakDays,
  partnerName,
  partnerAvatar,
  onClose,
  onTestMilestone,
  onTestStreakLost,
  onRestoreStreak,
}) => {
  if (!isOpen) return null;

  // Find next milestone
  const nextMilestone = STREAK_MILESTONES.find((m) => m > streakDays) || STREAK_MILESTONES[STREAK_MILESTONES.length - 1];
  const daysRemaining = Math.max(0, nextMilestone - streakDays);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal / Bottom Sheet */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="relative w-full max-w-md bg-[#161616] border-t sm:border border-zinc-800 rounded-t-[32px] sm:rounded-[32px] p-6 text-white shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <div className="flex items-center space-x-2">
              <TikTokStreakIcon className="w-6 h-6" />
              <h3 className="text-lg font-black tracking-tight">Streak Status</h3>
            </div>
            <button
              onClick={() => {
                soundFX.playClick();
                onClose();
              }}
              className="p-1.5 text-zinc-400 hover:text-white rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Streak Counter Card */}
          <div className="mt-4 p-5 rounded-2xl bg-gradient-to-b from-zinc-900 to-[#121212] border border-orange-500/20 text-center relative overflow-hidden">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <TikTokStreakIcon className="w-8 h-8 filter drop-shadow-[0_2px_8px_rgba(255,80,0,0.5)]" />
              <span className="text-4xl font-black bg-gradient-to-r from-[#FF1E44] via-[#FF5000] to-[#FFC700] bg-clip-text text-transparent">
                {formatStreakNumber(streakDays)}
              </span>
            </div>
            <p className="text-sm font-bold text-white">
              {streakDays > 0 ? `${formatStreakNumber(streakDays)}-Day Streak with ${partnerName}` : `No Active Streak with ${partnerName}`}
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              {streakDays > 0
                ? 'Send a message every 24 hours to keep this streak alive!'
                : 'Send each other a message today to start a new streak!'}
            </p>

            {streakDays > 0 && daysRemaining > 0 && (
              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Next milestone:</span>
                <span className="font-bold text-[#FF8500] flex items-center space-x-1">
                  <TikTokStreakIcon className="w-3.5 h-3.5" />
                  <span>{formatStreakNumber(nextMilestone)} days ({daysRemaining} to go)</span>
                </span>
              </div>
            )}
          </div>

          {/* Quick Interactive Milestones Test Previewer */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center space-x-1">
                <Award className="w-3.5 h-3.5 text-[#FF8500]" />
                <span>Test Milestone Animations</span>
              </span>
              <span className="text-[10px] text-zinc-500">Tap to test animation</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {STREAK_MILESTONES.slice(0, 12).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('light');
                    if (onTestMilestone) {
                      onTestMilestone(m);
                    }
                  }}
                  className="py-2 px-1 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 hover:border-orange-500/40 text-center transition-all cursor-pointer group active:scale-95"
                >
                  <div className="flex items-center justify-center space-x-0.5">
                    <TikTokStreakIcon className="w-3 h-3 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-zinc-200 group-hover:text-orange-400">
                      {formatStreakNumber(m)}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Higher tier milestone buttons */}
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[2000, 5000, 10000, 50000, 100000].map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('medium');
                    if (onTestMilestone) {
                      onTestMilestone(m);
                    }
                  }}
                  className="py-2 px-1.5 rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-850 hover:border-orange-500/50 border border-zinc-800 text-center transition-all cursor-pointer group active:scale-95"
                >
                  <div className="flex items-center justify-center space-x-1">
                    <Sparkles className="w-3 h-3 text-[#FFC700]" />
                    <span className="text-xs font-bold text-zinc-200 group-hover:text-[#FFD700]">
                      {formatStreakNumber(m)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Test Streak Lost Animation Option */}
          <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
            <button
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('medium');
                if (onTestStreakLost) {
                  onTestStreakLost();
                }
              }}
              className="text-xs text-zinc-400 hover:text-red-400 transition-colors flex items-center space-x-1.5 py-1 px-2 rounded-lg hover:bg-red-500/10 cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Test "Streak Lost" Animation</span>
            </button>

            {streakDays === 0 && onRestoreStreak && (
              <button
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('medium');
                  onRestoreStreak();
                }}
                className="text-xs text-[#22C55E] font-bold hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Streak</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
