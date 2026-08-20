import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { GameTabIcon, MessagesTabIcon, StoryTabIcon, AccountTabIcon } from './GameIcons';

interface BottomNavProps {
  activeTab: ActiveTab;
  unreadMessagesCount: number;
  unlockedStoriesCount?: number;
  onTabChange: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  unreadMessagesCount,
  unlockedStoriesCount = 0,
  onTabChange,
}) => {
  const tabs = [
    { id: 'game' as const, icon: GameTabIcon },
    { id: 'messages' as const, icon: MessagesTabIcon, badge: unreadMessagesCount },
    { id: 'story' as const, icon: StoryTabIcon, isNew: unlockedStoriesCount > 0 },
    { id: 'account' as const, icon: AccountTabIcon },
  ];

  return (
    <div className="w-full h-[62px] bg-gradient-to-b from-[#243345] via-[#1A2636] to-[#121B27] select-none flex-shrink-0 z-40 border-t border-[#3B4D63] shadow-[0_-8px_25px_rgba(0,0,0,0.5)] flex items-center">
      <div className="w-full px-4 flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const IconComponent = tab.icon;

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.88 }}
              onClick={() => {
                if (!isActive) {
                  soundFX.playClick();
                  triggerHaptic('medium');
                  onTabChange(tab.id);
                }
              }}
              className={`relative w-16 h-12 flex items-center justify-center cursor-pointer transition-all duration-200 rounded-2xl ${
                isActive
                  ? 'bg-gradient-to-b from-[#38BDF8]/25 to-[#0284C7]/15 border border-[#38BDF8]/50 shadow-[0_0_16px_rgba(56,189,248,0.3),inset_0_1px_2px_rgba(255,255,255,0.2)]'
                  : 'hover:bg-white/5 opacity-75 hover:opacity-100'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={isActive ? { scale: [1, 1.15, 1.08], y: [0, -3, -1] } : { scale: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="flex items-center justify-center"
                >
                  <IconComponent
                    className="w-7 h-7 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                    active={isActive}
                  />
                </motion.div>

                {/* Unread message badge */}
                {Boolean(tab.badge && tab.badge > 0) && (
                  <span className="absolute -top-1.5 -right-2 bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-black text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-[0_2px_6px_rgba(239,68,68,0.6)] border border-white/90 ring-1 ring-black/40">
                    {tab.badge}
                  </span>
                )}

                {/* New story indicator dot */}
                {tab.isNew && !tab.badge && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-white shadow-[0_0_8px_rgba(251,191,36,0.8)] animate-pulse" />
                )}
              </div>

              {/* Active Indicator Underneath Glow Bar */}
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-1 w-5 h-1 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#0284C7] shadow-[0_0_8px_#38BDF8]"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};




