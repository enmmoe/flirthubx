import React from 'react';
import { motion } from 'motion/react';
import { Gift, Trophy, Coins, AlertCircle, Check } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';
import confetti from 'canvas-confetti';
import { GameCashIcon, GameTrophyIcon } from './GameIcons';

interface DailyRewardModalProps {
  currentStreak: number;
  resetOccurred?: boolean;
  onClaim: (awardedMoneyPoints: number) => void;
}

const STREAK_REWARDS = [
  { day: 1, mp: 1 },
  { day: 2, mp: 2 },
  { day: 3, mp: 3 },
  { day: 4, mp: 4 },
  { day: 5, mp: 5 },
  { day: 6, mp: 6 },
  { day: 7, mp: 10, special: true },
];

export const DailyRewardModal: React.FC<DailyRewardModalProps> = ({
  currentStreak,
  resetOccurred,
  onClaim,
}) => {
  const { t } = useLanguage();
  const currentReward = STREAK_REWARDS.find((r) => r.day === currentStreak) || STREAK_REWARDS[0];

  const handleClaimClick = () => {
    soundFX.playReward();
    triggerHaptic('success');
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00C853', '#22C55E', '#FFD700', '#00F2FE', '#FF0055']
    });
    onClaim(currentReward.mp);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-6 text-white relative text-center border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-16 h-16 bg-gradient-to-b from-[#22C55E] to-[#15803D] rounded-2xl flex items-center justify-center text-white rotate-6 border-2 border-white shadow-[0_6px_16px_rgba(34,197,94,0.4)]">
          <Gift className="w-8 h-8 stroke-[2.5] drop-shadow" />
        </div>

        <div className="mt-6 mb-4">
          <span className="px-3.5 py-1 bg-[#152332] text-[#38BDF8] text-[11px] font-black rounded-full uppercase tracking-wider border border-white/20 shadow-inner">
            {t('daily_bonus_title', 'Daily Streak Bonus')}
          </span>
          <h2
            className="text-2xl font-black mt-2 text-white uppercase tracking-wide drop-shadow"
            style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
          >
            FREE MONEY POINTS
          </h2>
          <p className="text-xs text-zinc-300 font-bold mt-1">
            Log in daily to claim free Money Points and boost your streak!
          </p>
          {resetOccurred && (
            <p className="text-[11px] text-[#FBBF24] font-black mt-2 bg-[#152332] py-1.5 px-2.5 rounded-xl border border-[#FBBF24]/30 flex items-center justify-center space-x-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Missed a day! Daily streak reset to Day 1.</span>
            </p>
          )}
        </div>

        {/* Days Streak Grid */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {STREAK_REWARDS.map((r) => {
            const isCompleted = r.day < currentStreak;
            const isCurrent = r.day === currentStreak;
            return (
              <div
                key={r.day}
                className={`p-2.5 rounded-2xl flex flex-col items-center justify-center relative transition-all border-2 ${
                  r.day === 7 ? 'col-span-2' : ''
                } ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white border-white scale-105 shadow-[0_4px_12px_rgba(34,197,94,0.5)]'
                    : isCompleted
                    ? 'bg-[#152332] text-[#4ADE80] border-white/20'
                    : 'bg-[#1A2838] text-zinc-400 border-white/10'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-tight">Day {r.day}</span>
                <div className="my-1 drop-shadow">
                  {r.special ? (
                    <Trophy className="w-6 h-6 text-amber-300" />
                  ) : (
                    <Coins className="w-5 h-5 text-amber-400" />
                  )}
                </div>
                <span
                  className={`text-xs font-black ${
                    isCurrent ? 'text-white' : isCompleted ? 'text-[#4ADE80]' : 'text-zinc-400'
                  }`}
                >
                  +{r.mp} MP
                </span>
                {isCompleted && (
                  <span className="absolute -top-1 -right-1 bg-[#22C55E] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black border border-white">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Claim Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleClaimClick}
          className="w-full py-3.5 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-sm rounded-2xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-[0_6px_20px_rgba(34,197,94,0.4)] uppercase tracking-wide"
        >
          <Gift className="w-5 h-5 drop-shadow" />
          <span>{t('claim_reward', 'Claim Reward')} (+{currentReward.mp} MP)</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
