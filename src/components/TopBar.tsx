import React from 'react';
import { motion } from 'motion/react';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';
import {
  GameHeartIcon,
  GameCashIcon,
  GameLeagueIcon,
  GameRefreshIcon,
} from './GameIcons';
import { Game3DHeartIcon, SubwayGoldCoinIcon } from './SubwaySurfersIcons';

interface TopBarProps {
  hearts?: number;
  moneyPoints?: number;
  tableNumber?: string;
  league?: string;
  playerCount?: number;
  maxPlayers?: number;
  onOpenStore: () => void;
  onChangeRoom: () => void;
  onOpenDailyReward?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  hearts = 3140,
  moneyPoints = 5842,
  tableNumber = '1',
  onOpenStore,
  onChangeRoom,
  onOpenDailyReward,
}) => {
  const { t } = useLanguage();

  return (
    <div className="w-full h-[60px] flex items-center select-none flex-shrink-0 z-40 bg-gradient-to-b from-[#485B74] to-[#37475C] border-b-2 border-[#263547] shadow-[0_4px_16px_rgba(0,0,0,0.35)] px-3">
      {/* HUD CONTROL BAR (Subway Surfers Mobile Game Header) */}
      <div className="w-full h-full flex items-center justify-between text-white max-w-lg mx-auto">
        {/* Left: 3D Heart Counter + 3D Cash Counter */}
        <div className="flex items-center space-x-2 sm:space-x-2.5">
          {/* Game 3D Heart Icon + Count Pill */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              onOpenStore();
            }}
            className="flex items-center space-x-1.5 bg-[#203247]/95 hover:bg-[#283e58] border border-rose-400/50 px-2.5 py-1.5 rounded-full cursor-pointer transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_3px_8px_rgba(0,0,0,0.25)]"
          >
            <Game3DHeartIcon className="w-5 h-5 flex-shrink-0 drop-shadow" />
            <span className="text-xs sm:text-sm font-black text-white tracking-tight">{hearts.toLocaleString()}</span>
            <span className="w-4 h-4 rounded-full bg-[#22C55E] text-black font-black text-[10px] flex items-center justify-center leading-none ml-0.5 shadow-sm">
              +
            </span>
          </motion.button>

          {/* Game 3D Coin/Cash Icon + Count Pill */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              if (onOpenDailyReward) onOpenDailyReward();
              else onOpenStore();
            }}
            className="flex items-center space-x-1.5 bg-[#203247]/95 hover:bg-[#283e58] border border-amber-400/50 px-2.5 py-1.5 rounded-full cursor-pointer transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_3px_8px_rgba(0,0,0,0.25)]"
          >
            <SubwayGoldCoinIcon className="w-5 h-5 flex-shrink-0 drop-shadow" />
            <span className="text-xs sm:text-sm font-black text-amber-300 tracking-tight">{moneyPoints.toLocaleString()}</span>
          </motion.button>
        </div>

        {/* Middle: 3D League Trophy Icon */}
        <div className="flex items-center space-x-2">
          {/* League 3D Arcade Button */}
          <motion.button
            whileHover={{ scale: 1.08, rotate: -3 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => {
              soundFX.playClick();
              onOpenStore();
            }}
            className="relative w-9 h-9 rounded-2xl bg-gradient-to-b from-[#F59E0B] to-[#B45309] border-b-2 border-[#78350F] hover:from-[#FBBF24] flex items-center justify-center cursor-pointer transition-all shadow-[0_3px_8px_rgba(245,158,11,0.35)]"
            title="League Leaderboard"
          >
            <GameLeagueIcon className="w-5 h-5 text-white drop-shadow" />
          </motion.button>
        </div>

        {/* Right: 3D Green Room Switch Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => {
            soundFX.playClick();
            triggerHaptic('medium');
            onChangeRoom();
          }}
          className="flex items-center space-x-1.5 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] px-3 py-1.5 rounded-2xl cursor-pointer transition-all shadow-[0_3px_8px_rgba(34,197,94,0.35)] active:translate-y-0.5 active:border-b-0"
        >
          <GameRefreshIcon className="w-4 h-4 text-white animate-spin-slow drop-shadow" />
          <span className="text-[11px] font-black text-white tracking-wider leading-tight drop-shadow">
            ROOM {tableNumber || '1'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};





