import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import {
  Game3DHeartIcon,
  SubwayGoldCoinIcon,
  SubwayHoverboardIcon,
  SubwayMedallion,
} from './SubwaySurfersIcons';
import {
  SubwayAchievement,
  INITIAL_SUBWAY_ACHIEVEMENTS,
} from '../data/achievementsData';

interface SubwayAchievementsModalProps {
  user: User;
  onClose: () => void;
  onUpdateUser: (updated: Partial<User>) => void;
  onShowToast: (msg: string) => void;
}

export const SubwayAchievementsModal: React.FC<SubwayAchievementsModalProps> = ({
  user,
  onClose,
  onUpdateUser,
  onShowToast,
}) => {
  const [achievements, setAchievements] = useState<SubwayAchievement[]>(() => {
    try {
      const saved = localStorage.getItem('flirthubx_subway_achievements');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore
    }
    return INITIAL_SUBWAY_ACHIEVEMENTS;
  });

  const saveAchievements = (items: SubwayAchievement[]) => {
    setAchievements(items);
    try {
      localStorage.setItem('flirthubx_subway_achievements', JSON.stringify(items));
    } catch {
      // ignore
    }
  };

  // Simple, beautiful claim action (no extra clutter or heavy effects)
  const handleClaim = (achId: string) => {
    const ach = achievements.find((a) => a.id === achId);
    if (!ach || ach.claimed || ach.progress < ach.maxProgress) return;

    soundFX.playReward();
    triggerHaptic('success');

    const updatedAchievements = achievements.map((a) =>
      a.id === achId ? { ...a, claimed: true } : a
    );
    saveAchievements(updatedAchievements);

    // Update user Hearts and XP
    const rewardHearts = ach.rewardHearts || ach.rewardKeys * 10 || 50;
    const rewardXp = ach.rewardXp || 100;

    onUpdateUser({
      hearts: (user.hearts || 0) + rewardHearts,
      xp: (user.xp || 0) + rewardXp,
    });

    onShowToast(`+${rewardHearts} Hearts & +${rewardXp} XP claimed!`);
  };

  const totalCompleted = achievements.filter((a) => a.progress >= a.maxProgress).length;
  const totalClaimed = achievements.filter((a) => a.claimed).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 280 }}
        className="w-full max-w-lg h-full sm:h-[88vh] max-h-[850px] bg-[#687C97] rounded-3xl sm:rounded-[36px] flex flex-col overflow-hidden relative border-2 sm:border-4 border-[#3D4F67] shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
      >
        {/* TOP STATUS / RESOURCE BAR */}
        <div className="bg-[#485B74] px-3 sm:px-5 py-2.5 flex items-center justify-between border-b-2 border-[#37475C] text-white shadow-sm flex-shrink-0">
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Hearts Resource (Replaced Keys with 3D Heart) */}
            <div className="flex items-center space-x-1.5 bg-[#2C3B4E]/90 pl-2 pr-2.5 py-1 rounded-full border border-rose-400/40 shadow-inner">
              <Game3DHeartIcon className="w-5 h-5" />
              <span className="font-black text-xs sm:text-sm text-rose-200 tracking-tight">
                {user.hearts.toLocaleString()}
              </span>
            </div>

            {/* Coins Resource */}
            <div className="flex items-center bg-[#2C3B4E]/90 pl-2 pr-1.5 py-1 rounded-full border border-amber-400/40 shadow-inner space-x-1.5">
              <SubwayGoldCoinIcon className="w-5 h-5" />
              <span className="font-black text-xs sm:text-sm text-amber-200">
                {(user.hearts * 5).toLocaleString()}
              </span>
            </div>

            {/* Multiplier / Star Level */}
            <div className="flex items-center space-x-1 font-black text-amber-300 text-xs sm:text-sm bg-[#2C3B4E]/90 px-2.5 py-1 rounded-full border border-amber-400/30">
              <span>x{user.level || 3}</span>
              <span className="text-amber-400 text-xs">⭐</span>
            </div>
          </div>

          {/* Clean Close Button */}
          <button
            onClick={() => {
              soundFX.playClick();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-[#2C3B4E] hover:bg-[#1E293B] text-zinc-300 hover:text-white flex items-center justify-center text-sm font-bold border border-zinc-600/50 cursor-pointer active:scale-95 transition-all shadow-md"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* BEAUTIFUL 3D "Achievements" TITLE - CLEAN & SIMPLE */}
        <div className="pt-4 pb-3 px-4 text-center flex-shrink-0 relative">
          <h1
            className="text-3xl sm:text-4xl font-black text-[#1C3252] tracking-wider uppercase select-none drop-shadow-[0_2px_0_#FFFFFF] [text-shadow:0_3px_0_#9BB5D7,0_5px_0_#435F82]"
            style={{
              fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif',
              letterSpacing: '0.04em',
            }}
          >
            Achievements
          </h1>
          <p className="text-xs font-black text-[#1C3252]/80 mt-1">
            {totalClaimed} of {achievements.length} Collected • {totalCompleted - totalClaimed} Available to claim
          </p>
        </div>

        {/* ACHIEVEMENTS CARDS SCROLLABLE LIST */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-5 py-2 space-y-3 scrollbar-thin">
          {achievements.map((item) => {
            const isCompleted = item.progress >= item.maxProgress;
            const progressPercent = Math.min(100, Math.max(0, (item.progress / item.maxProgress) * 100));
            const rewardHearts = item.rewardHearts || item.rewardKeys * 10 || 50;

            return (
              <div
                key={item.id}
                className="bg-[#DCEBFF] border-2 border-white/90 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 flex items-center space-x-3 sm:space-x-4 shadow-[0_5px_14px_rgba(20,40,70,0.25)] relative transition-all"
              >
                {/* LEFT: UNIQUE 3D CARTOON MASCOT BADGE + 5-TIER PIP BAR */}
                <div className="flex-shrink-0 flex flex-col items-center">
                  {/* Glossy Mascot Container */}
                  <div className="w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] rounded-2xl bg-gradient-to-b from-[#2A4365]/20 to-[#1A365D]/30 p-1 flex items-center justify-center relative drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)]">
                    {/* Dedicated Unique 3D Cartoon Icon */}
                    <SubwayMedallion achId={item.id} className="w-[72px] h-[72px] sm:w-[78px] sm:h-[78px]" />
                  </div>

                  {/* 5-Slot Tier Indicator Bar */}
                  <div className="w-[74px] sm:w-[80px] bg-[#1E293B] rounded-b-xl py-1 px-1.5 flex items-center justify-center space-x-1 -mt-1.5 z-10 border border-[#334155] shadow-md">
                    {item.isUnique ? (
                      <span className="text-[9px] font-black text-[#4ADE80] tracking-wider uppercase">
                        UNIQUE
                      </span>
                    ) : (
                      [1, 2, 3, 4, 5].map((tier) => {
                        const isTierActive = tier <= item.tierLevel;
                        const isTierCompleted = isTierActive && isCompleted;
                        return (
                          <div
                            key={tier}
                            className={`w-2.5 h-3 rounded-full border transition-all ${
                              isTierCompleted
                                ? 'bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border-white shadow-[0_0_4px_#38BDF8]'
                                : isTierActive
                                ? 'bg-[#1E293B] border-[#475569]'
                                : 'bg-[#16202E] border-[#334155] opacity-50'
                            }`}
                          />
                        );
                      })
                    )}
                  </div>
                </div>

                {/* RIGHT: TITLE, DESCRIPTION, PROGRESS BAR & HEART REWARD */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    {/* Title */}
                    <h3
                      className="text-base sm:text-lg font-black text-[#1E2E44] tracking-tight uppercase leading-snug truncate"
                      style={{
                        fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif',
                        letterSpacing: '0.015em',
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Description with Highlighted Number */}
                    <p className="text-xs sm:text-[13px] font-extrabold text-[#334E68] leading-tight mt-0.5">
                      {renderHighlightedDescription(item.description, item.highlightNumber)}
                    </p>
                  </div>

                  {/* ORANGE PROGRESS BAR + HEART REWARD */}
                  <div className="mt-2.5">
                    {item.claimed ? (
                      /* Already Claimed */
                      <div className="bg-[#1C2C3E] rounded-full h-8 px-3 flex items-center justify-between border border-[#0F172A] shadow-inner">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-4 h-4 rounded-full bg-[#22C55E] text-black text-[10px] font-black flex items-center justify-center">
                            ✓
                          </span>
                          <span className="text-xs font-black text-[#4ADE80] uppercase tracking-wider">
                            Claimed
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span className="font-black text-xs text-white">+{rewardHearts}</span>
                          <Game3DHeartIcon className="w-4 h-4" />
                        </div>
                      </div>
                    ) : isCompleted ? (
                      /* Ready to Claim - Simple & Beautiful */
                      <div className="bg-[#1C2C3E] rounded-full h-8 pl-3 pr-1 flex items-center justify-between border border-[#0F172A] shadow-inner">
                        <span className="text-xs font-black text-[#FACC15]">
                          {item.progress}/{item.maxProgress} {item.unit || ''} Ready
                        </span>
                        <button
                          onClick={() => handleClaim(item.id)}
                          className="h-6 px-3.5 bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:from-[#16A34A] hover:to-[#15803D] text-white text-xs font-black rounded-full flex items-center space-x-1.5 shadow-md shadow-[#22C55E]/30 cursor-pointer active:scale-95 transition-all border border-white/40"
                        >
                          <span>CLAIM</span>
                          <div className="flex items-center">
                            <span>+{rewardHearts}</span>
                            <Game3DHeartIcon className="w-3.5 h-3.5 ml-1" />
                          </div>
                        </button>
                      </div>
                    ) : (
                      /* In Progress Bar */
                      <div className="bg-[#1C2C3E] rounded-full h-8 p-1 flex items-center justify-between pr-3 border border-[#0F172A] shadow-inner relative overflow-hidden">
                        {/* Orange Gradient Bar */}
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FF4500] via-[#FF7700] to-[#FFAA00] flex items-center justify-center transition-all duration-500 shadow-sm relative"
                          style={{ width: `${Math.max(18, progressPercent)}%` }}
                        >
                          {/* Top 3D Highlight Shine */}
                          <div className="absolute top-0 left-2 right-2 h-1 bg-white/40 rounded-full" />
                          <span className="font-black text-xs text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] px-2 whitespace-nowrap">
                            {item.progress}/{item.maxProgress} {item.unit || ''}
                          </span>
                        </div>

                        {/* Right Reward Hearts */}
                        <div className="flex items-center space-x-1 flex-shrink-0 z-10 pl-2">
                          <span className="font-black text-sm text-white tracking-tight">
                            +{rewardHearts}
                          </span>
                          <Game3DHeartIcon className="w-4.5 h-4.5" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

// Helper function to colorize highlight numbers in orange
function renderHighlightedDescription(desc: string, highlightNumber: string | number) {
  if (!highlightNumber) return <span>{desc}</span>;
  const parts = desc.split(new RegExp(`(${highlightNumber})`, 'gi'));
  return parts.map((part, index) => {
    if (part.toLowerCase() === String(highlightNumber).toLowerCase()) {
      return (
        <span key={index} className="text-[#EA580C] font-black text-[13px] sm:text-sm">
          {part}
        </span>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
