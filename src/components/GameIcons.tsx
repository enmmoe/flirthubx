import React from 'react';
import { motion } from 'motion/react';

// Crisp, premium, flat mobile-game icons in FlirtHubX Red (#E11D48) & Deep Dark Theme (No green glows)

export const ChatSendIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4 text-white' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block flex-shrink-0 ${className}`}
  >
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
  </svg>
);

export const TikTokStreakIcon: React.FC<{ className?: string; glow?: boolean }> = ({
  className = 'w-[15px] h-[15px]',
  glow = true,
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block flex-shrink-0 select-none ${glow ? 'filter drop-shadow-[0_0_5px_rgba(255,94,0,0.65)] drop-shadow-[0_1px_6px_rgba(254,44,85,0.45)]' : ''} ${className}`}
  >
    <defs>
      {/* Authentic TikTok Bright Orange-Red Outer Flame Gradient */}
      <linearGradient id="ttStreakFlameOuterGrad" x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFD000" />
        <stop offset="18%" stopColor="#FFA600" />
        <stop offset="48%" stopColor="#FF5500" />
        <stop offset="80%" stopColor="#FF1E4B" />
        <stop offset="100%" stopColor="#FE2C55" />
      </linearGradient>

      {/* Radiant Golden Inner Core Flame Gradient */}
      <linearGradient id="ttStreakFlameInnerGrad" x1="16" y1="13" x2="16" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="25%" stopColor="#FFF275" />
        <stop offset="60%" stopColor="#FFAE00" />
        <stop offset="100%" stopColor="#FF4D00" />
      </linearGradient>

      {/* Top Sparkle Flare */}
      <linearGradient id="ttStreakFlareGrad" x1="16" y1="2" x2="16" y2="12" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#FFD000" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Primary Outer TikTok Fire Silhouette */}
    <path
      d="M16.1 2.2C15.6 4.1 14.8 5.8 15.4 7.7C16.1 10 18 11.7 19.3 13.7C20.8 15.9 21.6 18.5 21.1 21.2C20.8 20 20.1 18.8 19.1 18C17.9 16.9 16.3 16.4 15.5 14.8C14.5 13 14.9 10.8 15.5 8.9C13.5 10.4 11.8 12.5 10.9 15C9.7 18.4 10.1 22.3 12.1 25.3C13.6 27.7 16.2 29.3 19 29.6C21.8 29.8 24.7 28.7 26.6 26.6C28.8 24.1 29.8 20.7 29.3 17.5C28.8 14.2 26.9 11.4 24.4 9.2C21.8 6.9 18.9 5 16.1 2.2Z"
      fill="url(#ttStreakFlameOuterGrad)"
    />

    {/* Left Supporting Flame Tongue */}
    <path
      d="M10.5 16.2C10.2 18 10.7 20 11.8 21.5C10.6 20.8 9.6 19.6 9.2 18.2C8.6 16.1 9.4 13.8 10.8 12.2C11.5 11.4 12.4 10.7 13.2 10.1C12.1 11.9 11.1 13.9 10.5 16.2Z"
      fill="url(#ttStreakFlameOuterGrad)"
      opacity="0.9"
    />

    {/* Radiant Core Inner Flame */}
    <path
      d="M16.6 14.2C16.4 15.3 15.9 16.2 15.2 17C14.2 18.2 13.6 19.8 13.9 21.4C14.3 23.2 15.9 24.7 17.7 24.9C19.5 25.2 21.3 24.2 22.3 22.7C23.3 21.1 23.4 19.1 22.6 17.5C21.9 16.2 20.7 15.1 19.4 14.2C18.4 13.5 17.5 12.6 16.9 11.5C16.8 12.4 16.7 13.3 16.6 14.2Z"
      fill="url(#ttStreakFlameInnerGrad)"
    />

    {/* Highlight Tip Glow */}
    <path
      d="M16.1 2.2C15.8 3.5 15.3 4.7 15.7 6.1C16.2 7.7 17.5 9 18.5 10.4C19.2 11.4 19.8 12.5 20.2 13.7C20.6 12 20.2 10.5 19.4 9.2C18.4 7.6 17.3 6 16.1 2.2Z"
      fill="url(#ttStreakFlareGrad)"
    />
  </svg>
);

export const TikTokStreakBadge: React.FC<{
  streak: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({
  streak,
  size = 'md',
  className = '',
}) => {
  if (!streak || streak <= 0) return null;

  // Exact 14-16px sizing next to name
  const iconSizes = {
    sm: 'w-[14px] h-[14px]',
    md: 'w-[15px] h-[15px]',
    lg: 'w-[18px] h-[18px]',
  };

  const textSizes = {
    sm: 'text-[12px]',
    md: 'text-[13px]',
    lg: 'text-[15px]',
  };

  return (
    <span
      className={`inline-flex items-center space-x-1 ${textSizes[size]} font-extrabold select-none ${className}`}
      title={`${streak}-day streak`}
    >
      <TikTokStreakIcon className={iconSizes[size]} glow />
      <span className="text-[#FF7A00] font-black tracking-tight leading-none drop-shadow-[0_0_6px_rgba(255,122,0,0.4)]">
        {streak}
      </span>
    </span>
  );
};

export const GameTabIcon: React.FC<{ className?: string; active?: boolean; color?: string }> = ({
  className = 'w-7 h-7',
  active = false,
  color,
}) => {
  const iconColor = color || (active ? '#FFFFFF' : '#94A3B8');

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      {active ? (
        <>
          {/* Active Filled Gamepad */}
          <path
            d="M 6.5 6 C 9 5.5 15 5.5 17.5 6 C 20.5 6.6 22 10.5 21 15 C 20.2 18 17.5 18.8 15.5 16.8 C 14.2 15.5 13.2 15 12 15 C 10.8 15 9.8 15.5 8.5 16.8 C 6.5 18.8 3.8 18 3 15 C 2 10.5 3.5 6.6 6.5 6 Z"
            fill={iconColor}
          />
          {/* D-PAD cross cutout on left */}
          <path
            d="M 6.5 9.5 V 13.5 M 4.5 11.5 H 8.5"
            stroke="#1E293B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* 4 Action button dots on right */}
          <circle cx="17.5" cy="9.5" r="0.9" fill="#1E293B" />
          <circle cx="19.5" cy="11.5" r="0.9" fill="#1E293B" />
          <circle cx="17.5" cy="13.5" r="0.9" fill="#1E293B" />
          <circle cx="15.5" cy="11.5" r="0.9" fill="#1E293B" />
        </>
      ) : (
        <>
          {/* Inactive Outline Gamepad */}
          <path
            d="M 6.5 6 C 9 5.5 15 5.5 17.5 6 C 20.5 6.6 22 10.5 21 15 C 20.2 18 17.5 18.8 15.5 16.8 C 14.2 15.5 13.2 15 12 15 C 10.8 15 9.8 15.5 8.5 16.8 C 6.5 18.8 3.8 18 3 15 C 2 10.5 3.5 6.6 6.5 6 Z"
            stroke={iconColor}
            strokeWidth="1.9"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* D-pad */}
          <path
            d="M 6.5 9.8 V 13.2 M 4.8 11.5 H 8.2"
            stroke={iconColor}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* 4 Action button dots */}
          <circle cx="17.5" cy="9.5" r="0.8" fill={iconColor} />
          <circle cx="19.5" cy="11.5" r="0.8" fill={iconColor} />
          <circle cx="17.5" cy="13.5" r="0.8" fill={iconColor} />
          <circle cx="15.5" cy="11.5" r="0.8" fill={iconColor} />
        </>
      )}
    </svg>
  );
};

export const MessagesTabIcon: React.FC<{ className?: string; active?: boolean; color?: string }> = ({
  className = 'w-7 h-7',
  active = false,
  color,
}) => {
  const iconColor = color || (active ? '#FFFFFF' : '#94A3B8');

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      {active ? (
        <>
          {/* TikTok Style Active Filled Chat Bubble */}
          <path
            d="M 4 4.5 C 4 3.12 5.12 2 6.5 2 H 17.5 C 18.88 2 20 3.12 20 4.5 V 13.5 C 20 14.88 18.88 16 17.5 16 H 10.5 L 6 19.8 C 5.3 20.4 4 19.9 4 19 V 16 C 4 16 4 15.5 4 13.5 V 4.5 Z"
            fill={iconColor}
          />
          {/* Minimal 3 Pips */}
          <circle cx="8.5" cy="9" r="1.2" fill="#1E293B" />
          <circle cx="12" cy="9" r="1.2" fill="#1E293B" />
          <circle cx="15.5" cy="9" r="1.2" fill="#1E293B" />
        </>
      ) : (
        <>
          {/* TikTok Style Inactive Outline Chat Bubble */}
          <path
            d="M 4 4.5 C 4 3.12 5.12 2 6.5 2 H 17.5 C 18.88 2 20 3.12 20 4.5 V 13.5 C 20 14.88 18.88 16 17.5 16 H 10.5 L 6 19.8 C 5.3 20.4 4 19.9 4 19 V 16 C 4 16 4 15.5 4 13.5 V 4.5 Z"
            stroke={iconColor}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Minimal 3 Pips */}
          <circle cx="8.5" cy="9" r="1.1" fill={iconColor} />
          <circle cx="12" cy="9" r="1.1" fill={iconColor} />
          <circle cx="15.5" cy="9" r="1.1" fill={iconColor} />
        </>
      )}
    </svg>
  );
};

export const StoryTabIcon: React.FC<{ className?: string; active?: boolean; color?: string }> = ({
  className = 'w-7 h-7',
  active = false,
  color,
}) => {
  const iconColor = color || (active ? '#FFFFFF' : '#94A3B8');

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      {active ? (
        <>
          {/* TikTok / Minimal Style Open Story Book Active */}
          <path
            d="M 3.5 5 C 3.5 4 7 3.5 12 5 C 17 3.5 20.5 4 20.5 5 V 18 C 20.5 19 17 18.5 12 20 C 7 18.5 3.5 19 3.5 18 Z"
            fill={iconColor}
          />
          {/* Spine Divider */}
          <path d="M 12 5 V 20" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
          {/* Bookmark Ribbon on Right */}
          <path d="M 15 5 V 11 L 17 9.5 L 19 11 V 5 Z" fill="#EF4444" />
        </>
      ) : (
        <>
          {/* Inactive Outline Story Book */}
          <path
            d="M 3.5 5 C 3.5 4 7 3.5 12 5 C 17 3.5 20.5 4 20.5 5 V 18 C 20.5 19 17 18.5 12 20 C 7 18.5 3.5 19 3.5 18 Z"
            stroke={iconColor}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Center Spine */}
          <path d="M 12 5 V 20" stroke={iconColor} strokeWidth="1.9" strokeLinecap="round" />
          {/* Subtle page lines */}
          <path d="M 6.5 8.5 H 9 M 6.5 12 H 9 M 15 8.5 H 17.5 M 15 12 H 17.5" stroke={iconColor} strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
        </>
      )}
    </svg>
  );
};

export const AccountTabIcon: React.FC<{ className?: string; active?: boolean; color?: string }> = ({
  className = 'w-7 h-7',
  active = false,
  color,
}) => {
  const iconColor = color || (active ? '#FFFFFF' : '#94A3B8');

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      {active ? (
        <>
          {/* TikTok Style Active Filled Avatar */}
          {/* Head */}
          <circle cx="12" cy="7" r="4.2" fill={iconColor} />
          {/* Torso Dome */}
          <path
            d="M 4 20.5 C 4 15.6 7.6 12.8 12 12.8 C 16.4 12.8 20 15.6 20 20.5 C 20 21.05 19.55 21.5 19 21.5 H 5 C 4.45 21.5 4 21.05 4 20.5 Z"
            fill={iconColor}
          />
        </>
      ) : (
        <>
          {/* TikTok Style Inactive Outline Avatar */}
          {/* Head */}
          <circle cx="12" cy="7" r="3.75" stroke={iconColor} strokeWidth="1.9" fill="none" />
          {/* Torso Arc */}
          <path
            d="M 4.5 20.5 C 4.5 16 8 13.2 12 13.2 C 16 13.2 19.5 16 19.5 20.5"
            stroke={iconColor}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
};

export const StoryBook3DIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <defs>
      <linearGradient id="sbCoverGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF416C" />
        <stop offset="50%" stopColor="#8A2387" />
        <stop offset="100%" stopColor="#E94057" />
      </linearGradient>
      <linearGradient id="sbPagesGrad" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="sbGoldGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFE000" />
        <stop offset="100%" stopColor="#799F0C" />
      </linearGradient>
    </defs>
    {/* Book Cover Drop Shadow & Spine */}
    <rect x="10" y="8" width="44" height="48" rx="6" fill="#1E293B" />
    {/* Outer Hard Cover */}
    <rect x="8" y="6" width="44" height="48" rx="6" fill="url(#sbCoverGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
    {/* Inside Pages */}
    <rect x="14" y="10" width="34" height="40" rx="3" fill="url(#sbPagesGrad)" />
    {/* Golden Heart Emblem */}
    <path
      d="M31 22 C29 18 24 19 23 23 C22 27 31 34 31 34 C31 34 40 27 39 23 C38 19 33 18 31 22 Z"
      fill="#EF4444"
      stroke="#FFFFFF"
      strokeWidth="1.5"
    />
    {/* Gold Bookmark */}
    <path d="M26 6 V20 L29 17 L32 20 V6 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
  </svg>
);

export const GameHeartIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="heartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF385C" />
        <stop offset="60%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#9F1239" />
      </linearGradient>
      <filter id="heartShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodColor="#000" floodOpacity="0.5" />
      </filter>
    </defs>
    <path
      d="M16 28.5L13.85 26.54C6.2 19.6 1.5 15.34 1.5 10C1.5 5.58 4.98 2.1 9.4 2.1C11.9 2.1 14.3 3.26 16 5.09C17.7 3.26 20.1 2.1 22.6 2.1C27.02 2.1 30.5 5.58 30.5 10C30.5 15.34 25.8 19.6 18.15 26.55L16 28.5Z"
      fill="#4C0519"
    />
    <path
      d="M16 27L14.05 25.23C6.8 18.65 2.5 14.62 2.5 9.6C2.5 5.4 5.7 2.5 9.7 2.5C12.0 2.5 14.2 3.6 16 5.45C17.8 3.6 20.0 2.5 22.3 2.5C26.3 2.5 29.5 5.4 29.5 9.6C29.5 14.62 25.2 18.65 17.95 25.24L16 27Z"
      fill="url(#heartGrad)"
      filter="url(#heartShadow)"
    />
    <path
      d="M6 8C6 6.34 7.34 5 9 5C10.5 5 11.5 5.8 12 7"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.8"
    />
  </svg>
);

export const GameCashIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="cashGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4ADE80" />
        <stop offset="50%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
      <linearGradient id="cashGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
    </defs>
    <rect x="3" y="9" width="26" height="15" rx="3.5" fill="#052E16" />
    <rect x="2" y="7" width="26" height="15" rx="3.5" fill="url(#cashGrad)" stroke="#14532D" strokeWidth="1.2" />
    <rect x="4.5" y="9.5" width="21" height="10" rx="2" stroke="#86EFAC" strokeWidth="0.8" strokeDasharray="2 1" opacity="0.8" />
    <circle cx="15" cy="14.5" r="3.8" fill="url(#cashGold)" stroke="#854D0E" strokeWidth="0.6" />
    <text x="15" y="17" textAnchor="middle" fill="#365314" fontSize="5.5" fontWeight="900" fontFamily="sans-serif">$</text>
    <circle cx="6" cy="11" r="1.2" fill="#86EFAC" opacity="0.9" />
    <circle cx="24" cy="18" r="1.2" fill="#86EFAC" opacity="0.9" />
  </svg>
);

export const OfficialSpotifyIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="11" fill="#000000" />
    <circle cx="12" cy="12" r="10" fill="#1DB954" />
    <path
      d="M6.5 9.2C10.2 8.1 14.8 8.5 17.6 10.1M7.4 12.1C10.4 11.2 14.1 11.5 16.6 12.9M8.2 14.9C10.6 14.1 13.5 14.4 15.5 15.5"
      stroke="#000000"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const GameTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="trophyGold" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="35%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="trophyBase" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3F3F46" />
        <stop offset="100%" stopColor="#18181B" />
      </linearGradient>
    </defs>
    <path d="M9 4H23V14C23 18 19.8 21 16 21C12.2 21 9 18 9 14V4Z" fill="#78350F" />
    <path d="M9.5 4H22.5V13.5C22.5 17.2 19.6 20.2 16 20.2C12.4 20.2 9.5 17.2 9.5 13.5V4Z" fill="url(#trophyGold)" stroke="#451A03" strokeWidth="0.8" />
    <path d="M9.5 7H5.5C4.1 7 3 8.1 3 9.5V11C3 13.2 4.8 15 7 15H9.5" stroke="url(#trophyGold)" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M22.5 7H26.5C27.9 7 29 8.1 29 9.5V11C29 13.2 27.2 15 25 15H22.5" stroke="url(#trophyGold)" strokeWidth="2" strokeLinecap="round" fill="none" />
    <rect x="14" y="20" width="4" height="4" fill="url(#trophyGold)" />
    <rect x="8" y="24" width="16" height="4" rx="1.5" fill="url(#trophyBase)" stroke="#52525B" strokeWidth="0.8" />
    <path d="M16 8L17.2 10.5L20 10.9L18 12.8L18.5 15.5L16 14.2L13.5 15.5L14 12.8L12 10.9L14.8 10.5L16 8Z" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

export const HeartGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="currentColor"
    />
  </svg>
);

export const TrophyGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M6 3H18V10C18 13.3137 15.3137 16 12 16C8.68629 16 6 13.3137 6 10V3Z"
      fill="currentColor"
    />
    <path
      d="M6 5H3C2.44772 5 2 5.44772 2 6V8C2 9.65685 3.34315 11 5 11H6V5Z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M18 5H21C21.5523 5 22 5.44772 22 6V8C22 9.65685 20.6569 11 19 11H18V5Z"
      fill="currentColor"
      opacity="0.8"
    />
    <rect x="10" y="16" width="4" height="4" fill="currentColor" opacity="0.8" />
    <rect x="7" y="20" width="10" height="2" rx="1" fill="currentColor" />
  </svg>
);

export const StoreGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M4 8H20L19 20H5L4 8Z"
      fill="#111111"
      stroke="#E11D48"
      strokeWidth="2"
    />
    <path
      d="M8 8V6C8 3.79086 9.79086 2 12 2C14.2091 2 16 3.79086 16 6V8"
      stroke="#E11D48"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M12 12V16M10 14H14" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const RefreshGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C14.8 4 17.2 5.5 18.5 7.7"
      stroke="#E11D48"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M19 3V8H14"
      stroke="#E11D48"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const UsersGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="9" cy="8" r="3.5" fill="#E11D48" />
    <path
      d="M2 18C2 15 5 13.5 9 13.5C13 13.5 16 15 16 18"
      stroke="#E11D48"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="17" cy="9" r="2.5" fill="#A3A3A3" />
    <path
      d="M15 17C15.8 15.8 17.2 15 19 15C21 15 22 16 22 17.5"
      stroke="#A3A3A3"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const BottleGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="10.5" y="2" width="3" height="3" rx="0.5" fill="#FFFFFF" />
    <path
      d="M11 5H13V8L16 11V20C16 21.1 15.1 22 14 22H10C8.9 22 8 21.1 8 20V11L11 8V5Z"
      fill="#E11D48"
    />
    <rect x="9.5" y="13" width="5" height="4" rx="0.5" fill="#000000" />
  </svg>
);

export const GiftGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="10" width="18" height="11" rx="2" fill="currentColor" opacity="0.8" />
    <rect x="2" y="6" width="20" height="4" rx="1" fill="currentColor" />
    <rect x="11" y="6" width="2" height="15" fill="#000000" />
  </svg>
);

export const EmotionGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="9" fill="#111111" stroke="#E11D48" strokeWidth="2" />
    <circle cx="9" cy="9.5" r="1.5" fill="#FFFFFF" />
    <circle cx="15" cy="9.5" r="1.5" fill="#FFFFFF" />
    <path d="M8 14.5C9.5 16.5 14.5 16.5 16 14.5" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const KissGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 18C15.5 18 19 15.5 21 13.5C18.5 13.5 15.5 14.5 12 14.5C8.5 14.5 5.5 13.5 3 13.5C5 15.5 8.5 18 12 18Z"
      fill="#E11D48"
    />
    <path
      d="M12 6C8.5 6 5 8.5 3 10.5C5.5 10.5 8.5 11.5 12 11.5C15.5 11.5 18.5 10.5 21 10.5C19 8.5 15.5 6 12 6Z"
      fill="#BE123C"
    />
  </svg>
);

export const CashGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="6" width="20" height="12" rx="2.5" fill="#22C55E" />
    <circle cx="12" cy="12" r="3.5" fill="#FFFFFF" opacity="0.9" />
    <text x="12" y="14.8" textAnchor="middle" fill="#22C55E" fontSize="8" fontWeight="bold" fontFamily="sans-serif">$</text>
    <circle cx="5" cy="9" r="0.8" fill="#FFFFFF" opacity="0.8" />
    <circle cx="19" cy="15" r="0.8" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

export const MusicGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="10" fill="#22C55E" />
    <path
      d="M7 11.5C10.5 10 14.5 10.5 17 12M8 14.5C11 13.2 14 13.5 16 14.8M9 17.2C11.5 16.2 13.8 16.5 15.2 17.5"
      stroke="#000000"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const StreakGameIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M12 2C10.5 5 7 8 7 12C7 15.866 10.134 19 14 19C17.866 19 21 15.866 21 12C21 8.5 18.5 5.5 16 4C16 6.5 14.5 8 13.5 8.5C13.5 6 13 3.5 12 2Z"
      fill="#E11D48"
    />
    <path
      d="M12 10C11 12 9 13.5 9 15.5C9 17.5 10.5 19 12.5 19C14.5 19 16 17.5 16 15.5C16 13.5 14.5 12 13.5 11.5C13.5 12.5 12.5 13 12 10Z"
      fill="#BE123C"
    />
  </svg>
);

export const GameStarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-amber-400' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export const GameCrownIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-amber-400' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M2 19h20M4 16l2-10 4 5 2-7 2 7 4-5 2 10H4z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.85"
    />
  </svg>
);

export const GameDiamondIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-cyan-400' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path
      d="M6 3h12l4 7-10 11L2 10l4-7z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.85"
    />
  </svg>
);

export const GameSparklesIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-amber-300' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
  </svg>
);

export const GameMegaphoneIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-white' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 11 18-5v12L3 14v-3z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </svg>
);

export const GameShareIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-white' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

export const GameBackpackIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-white' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10Z" />
    <path d="M8 10h8" />
    <path d="M8 18h8" />
    <path d="M10 6V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2" />
  </svg>
);

export const GameEyeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-white' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const GameLeagueIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.35 5.25-1.2 9-6.1 9-11.35V7l-9-5z" fill="url(#leagueGrad)" stroke="#38BDF8" strokeWidth="1.5" />
    <path d="M12 6L7 10v4c0 3 2 5.8 5 6.6 3-.8 5-3.6 5-6.6v-4l-5-4z" fill="#0284C7" fillOpacity="0.6" />
    <path d="M10 12l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="leagueGrad" x1="3" y1="2" x2="21" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0EA5E9" />
        <stop offset="1" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
  </svg>
);

export const GameRefreshIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M3 22v-6h6" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
  </svg>
);

export const GameLeaderboardIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M4 22h16" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" fill="url(#leaderboardGrad)" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
    <defs>
      <linearGradient id="leaderboardGrad" x1="6" y1="2" x2="18" y2="9" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FEE140" />
        <stop offset="1" stopColor="#FA709A" />
      </linearGradient>
    </defs>
  </svg>
);

export const GameGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="10" fill="url(#globeGrad)" stroke="#38BDF8" strokeWidth="2" />
    <path d="M2 12h20" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
    <defs>
      <linearGradient id="globeGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00C9FF" stopOpacity="0.4" />
        <stop offset="1" stopColor="#92FE9D" stopOpacity="0.4" />
      </linearGradient>
    </defs>
  </svg>
);

export const GameUsersIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="9" cy="7" r="4" fill="url(#userGrad1)" stroke="#22C55E" strokeWidth="2" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <linearGradient id="userGrad1" x1="5" y1="3" x2="13" y2="11" gradientUnits="userSpaceOnUse">
        <stop stopColor="#84ECB2" />
        <stop offset="1" stopColor="#10B981" />
      </linearGradient>
    </defs>
  </svg>
);

export const GameSendIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <polygon points="22 2 15 22 11 13 2 9 22 2" fill="url(#sendGrad)" stroke="#60A5FA" strokeWidth="2" strokeLinejoin="round" />
    <defs>
      <linearGradient id="sendGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F2FE" />
        <stop offset="1" stopColor="#4FACFE" />
      </linearGradient>
    </defs>
  </svg>
);
export const StoneTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="#71717A" stroke="#A1A1AA" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#A1A1AA" strokeWidth="2.5" fill="#52525B" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#A1A1AA" strokeWidth="2.5" fill="#52525B" />
    <path d="M26 36h12v8H26z" fill="#3F3F46" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#27272A" stroke="#71717A" strokeWidth="2" />
    <circle cx="32" cy="19" r="4" fill="#D4D4D8" />
  </svg>
);

export const BronzeTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="url(#bronzeCup)" stroke="#B45309" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#B45309" strokeWidth="2.5" fill="#D97706" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#B45309" strokeWidth="2.5" fill="#D97706" />
    <path d="M26 36h12v8H26z" fill="#92400E" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#78350F" stroke="#B45309" strokeWidth="2" />
    <circle cx="32" cy="19" r="4" fill="#FDE68A" />
    <defs>
      <linearGradient id="bronzeCup" x1="22" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#B45309" />
      </linearGradient>
    </defs>
  </svg>
);

export const SilverTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="url(#silverCup)" stroke="#94A3B8" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#94A3B8" strokeWidth="2.5" fill="#CBD5E1" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#94A3B8" strokeWidth="2.5" fill="#CBD5E1" />
    <path d="M26 36h12v8H26z" fill="#64748B" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
    <circle cx="32" cy="19" r="4" fill="#FFFFFF" />
    <defs>
      <linearGradient id="silverCup" x1="22" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E2E8F0" />
        <stop offset="1" stopColor="#64748B" />
      </linearGradient>
    </defs>
  </svg>
);

export const GoldTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="url(#goldCup)" stroke="#D97706" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#D97706" strokeWidth="2.5" fill="#FBBF24" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#D97706" strokeWidth="2.5" fill="#FBBF24" />
    <path d="M26 36h12v8H26z" fill="#B45309" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#92400E" stroke="#D97706" strokeWidth="2" />
    <path d="M32 14l2.5 5 5.5.8-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.5-.8L32 14z" fill="#FEF08A" />
    <defs>
      <linearGradient id="goldCup" x1="22" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="1" stopColor="#CA8A04" />
      </linearGradient>
    </defs>
  </svg>
);

export const DiamondTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="url(#diamondCup)" stroke="#06B6D4" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#06B6D4" strokeWidth="2.5" fill="#67E8F9" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#06B6D4" strokeWidth="2.5" fill="#67E8F9" />
    <path d="M26 36h12v8H26z" fill="#0E7490" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#155E75" stroke="#06B6D4" strokeWidth="2" />
    <path d="M32 15l4 4-4 4-4-4 4-4z" fill="#FFFFFF" />
    <defs>
      <linearGradient id="diamondCup" x1="22" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" />
        <stop offset="1" stopColor="#2563EB" />
      </linearGradient>
    </defs>
  </svg>
);

export const RoyalTrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className}>
    <path d="M22 12h20v14c0 6-5 10-10 10s-10-4-10-10V12z" fill="url(#royalCup)" stroke="#C084FC" strokeWidth="3" />
    <path d="M16 16h6v8h-6a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4z" stroke="#C084FC" strokeWidth="2.5" fill="#E879F9" />
    <path d="M42 16h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-6v-8z" stroke="#C084FC" strokeWidth="2.5" fill="#E879F9" />
    <path d="M26 36h12v8H26z" fill="#7E22CE" />
    <rect x="20" y="44" width="24" height="8" rx="2" fill="#581C87" stroke="#C084FC" strokeWidth="2" />
    <path d="M28 17l4-4 4 4-2 4h-4l-2-4z" fill="#FACC15" />
    <defs>
      <linearGradient id="royalCup" x1="22" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C084FC" />
        <stop offset="1" stopColor="#6B21A8" />
      </linearGradient>
    </defs>
  </svg>
);

export const GameSettingsIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const GameHelpIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export const SubwayGoldCoinIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="16" cy="16" r="14" fill="url(#subwayCoinGold)" stroke="#B45309" strokeWidth="2" />
    <circle cx="16" cy="16" r="10.5" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="3 2" fill="#F59E0B" />
    <text x="16" y="20.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="Impact, Arial Black, sans-serif" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }}>$</text>
    <defs>
      <linearGradient id="subwayCoinGold" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
  </svg>
);

export const Game3DHeartIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M16 27.5C16 27.5 4 20 4 11.5C4 7 7.5 3.5 12 3.5C14.5 3.5 15.5 5 16 6C16.5 5 17.5 3.5 20 3.5C24.5 3.5 28 7 28 11.5C28 20 16 27.5 16 27.5Z"
      fill="url(#heart3dGrad)"
      stroke="#BE123C"
      strokeWidth="1.5"
    />
    <ellipse cx="11.5" cy="9.5" rx="3" ry="1.8" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-30 11.5 9.5)" />
    <defs>
      <linearGradient id="heart3dGrad" x1="8" y1="4" x2="24" y2="26" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FB7185" />
        <stop offset="0.4" stopColor="#F43F5E" />
        <stop offset="1" stopColor="#BE123C" />
      </linearGradient>
    </defs>
  </svg>
);

export const Game3DKissIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* 3D Depth Shadow under lips */}
    <ellipse cx="18" cy="22" rx="14" ry="7" fill="#700624" fillOpacity="0.35" />

    {/* Volumetric Bottom Lip */}
    <path
      d="M5 18.5C7.5 25.5 12.5 28.5 18 28.5C23.5 28.5 28.5 25.5 31 18.5C27 21 22.5 22.2 18 22.2C13.5 22.2 9 21 5 18.5Z"
      fill="url(#kiss3dBottomGrad)"
      stroke="#9F1239"
      strokeWidth="1.2"
    />
    {/* Bottom Lip Glossy Specular Pill */}
    <path
      d="M11 23C13 25.5 15.5 26.5 18 26.5C20.5 26.5 23 25.5 25 23C22 24.5 19.5 25 18 25C16.5 25 14 24.5 11 23Z"
      fill="url(#kiss3dGlossGrad)"
      fillOpacity="0.85"
    />

    {/* Volumetric Upper Lip with Cupid's Bow */}
    <path
      d="M5 18.5C7 14 11 9.5 15 11C16.5 11.5 17.2 13 18 13.5C18.8 13 19.5 11.5 21 11C25 9.5 29 14 31 18.5C26.5 16.5 22.5 15.5 18 16.8C13.5 15.5 9.5 16.5 5 18.5Z"
      fill="url(#kiss3dTopGrad)"
      stroke="#881337"
      strokeWidth="1.2"
    />

    {/* Upper Lip Specular Curved Highlights */}
    <path
      d="M9 14.5C11 12 13.5 11.5 15 12.2C14 13.2 12.5 14.2 10.5 15.5L9 14.5Z"
      fill="#FFFFFF"
      fillOpacity="0.65"
    />
    <path
      d="M27 14.5C25 12 22.5 11.5 21 12.2C22 13.2 23.5 14.2 25.5 15.5L27 14.5Z"
      fill="#FFFFFF"
      fillOpacity="0.65"
    />

    {/* Lip Center Part Line Depth */}
    <path
      d="M6 18.5C10 20 14 20.8 18 20.8C22 20.8 26 20 30 18.5"
      stroke="#4C0519"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    {/* Cute 3D Sparkle Star on Upper Right */}
    <path
      d="M28 8L29 10.5L31.5 11.5L29 12.5L28 15L27 12.5L24.5 11.5L27 10.5L28 8Z"
      fill="#FFFBEB"
      stroke="#FDE047"
      strokeWidth="0.8"
    />
    <circle cx="28" cy="11.5" r="1" fill="#FFFFFF" />

    <defs>
      <linearGradient id="kiss3dTopGrad" x1="18" y1="9" x2="18" y2="19" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF6584" />
        <stop offset="0.4" stopColor="#FF2D55" />
        <stop offset="1" stopColor="#BE123C" />
      </linearGradient>
      <linearGradient id="kiss3dBottomGrad" x1="18" y1="18" x2="18" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF4365" />
        <stop offset="0.5" stopColor="#E11D48" />
        <stop offset="1" stopColor="#9F1239" />
      </linearGradient>
      <linearGradient id="kiss3dGlossGrad" x1="18" y1="22" x2="18" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#FFE4E6" stopOpacity="0.2" />
      </linearGradient>
    </defs>
  </svg>
);

export const Game3DEmotionIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* 3D Base Shadow */}
    <ellipse cx="18" cy="30" rx="13" ry="4" fill="#0369A1" fillOpacity="0.3" />

    {/* 3D Sphere Head */}
    <circle cx="18" cy="17.5" r="13.5" fill="url(#emotion3dSphere)" stroke="#D97706" strokeWidth="1.5" />

    {/* Head Specular Crescent Highlight */}
    <ellipse cx="14" cy="9.5" rx="7.5" ry="3.5" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-25 14 9.5)" />

    {/* Rosy Blush Cheeks */}
    <ellipse cx="9" cy="20.5" rx="3.2" ry="2" fill="#FB7185" fillOpacity="0.75" />
    <ellipse cx="27" cy="20.5" rx="3.2" ry="2" fill="#FB7185" fillOpacity="0.75" />

    {/* Expressive Anime Sparkle Eyes */}
    {/* Left Eye */}
    <ellipse cx="12" cy="15" rx="2.5" ry="3.5" fill="#1C1917" />
    <circle cx="11.2" cy="13.5" r="1.3" fill="#FFFFFF" />
    <circle cx="13" cy="16.5" r="0.7" fill="#FFFFFF" />

    {/* Right Eye */}
    <ellipse cx="24" cy="15" rx="2.5" ry="3.5" fill="#1C1917" />
    <circle cx="23.2" cy="13.5" r="1.3" fill="#FFFFFF" />
    <circle cx="25" cy="16.5" r="0.7" fill="#FFFFFF" />

    {/* Joyful Grinning Mouth with Tongue */}
    <path
      d="M12.5 19.5C12.5 19.5 14 24.5 18 24.5C22 24.5 23.5 19.5 23.5 19.5Z"
      fill="#7F1D1D"
      stroke="#450A0A"
      strokeWidth="1.2"
    />
    <path
      d="M15 22.2C15.8 21.5 16.8 21.2 18 21.2C19.2 21.2 20.2 21.5 21 22.2C20.5 23.8 19.2 24.5 18 24.5C16.8 24.5 15.5 23.8 15 22.2Z"
      fill="#F43F5E"
    />

    {/* Orbiting 3D Magic Sparkle Stars */}
    <path
      d="M5 7L5.8 9L8 9.8L5.8 10.6L5 12.5L4.2 10.6L2 9.8L4.2 9L5 7Z"
      fill="#38BDF8"
      stroke="#E0F2FE"
      strokeWidth="0.6"
    />
    <path
      d="M31 10L31.8 11.8L33.5 12.5L31.8 13.2L31 15L30.2 13.2L28.5 12.5L30.2 11.8L31 10Z"
      fill="#FDE047"
      stroke="#FFFBEB"
      strokeWidth="0.6"
    />

    <defs>
      <radialGradient id="emotion3dSphere" cx="30%" cy="25%" r="75%" fx="30%" fy="25%">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="25%" stopColor="#FDE047" />
        <stop offset="70%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </radialGradient>
    </defs>
  </svg>
);

export const Game3DAchievementIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* 3D Ribbon Tails */}
    <path
      d="M12 22L8 33L14 30.5L18 33L15 22Z"
      fill="url(#ribbonLeftGrad)"
      stroke="#7F1D1D"
      strokeWidth="1"
    />
    <path
      d="M24 22L28 33L22 30.5L18 33L21 22Z"
      fill="url(#ribbonRightGrad)"
      stroke="#7F1D1D"
      strokeWidth="1"
    />

    {/* Medallion Outer Beveled Gold Rim */}
    <circle cx="18" cy="15" r="12" fill="url(#medalRimGrad)" stroke="#B45309" strokeWidth="1.5" />

    {/* Medallion Inner Recessed Ring */}
    <circle cx="18" cy="15" r="9.5" fill="url(#medalInnerGrad)" stroke="#D97706" strokeWidth="1" />

    {/* 3D Faceted Center Golden Star */}
    <path
      d="M18 7.5L20.5 12.5L26 13.2L22 17L23 22.5L18 19.8L13 22.5L14 17L10 13.2L15.5 12.5L18 7.5Z"
      fill="url(#star3dGrad)"
      stroke="#B45309"
      strokeWidth="0.8"
    />

    {/* Facet Light Split on Star */}
    <path
      d="M18 7.5L20.5 12.5L26 13.2L22 17L18 19.8V7.5Z"
      fill="#FFFFFF"
      fillOpacity="0.3"
    />

    {/* Specular Curved Highlight on Medallion Rim */}
    <path
      d="M9 13C10 9 14 7 18 7C20 7 21.5 7.5 22.5 8.2C20.5 7.5 18 7.5 15 9C12 10.5 10 12.5 9 13Z"
      fill="#FFFFFF"
      fillOpacity="0.75"
    />

    {/* Sparkling 4-point Diamond Glint */}
    <path
      d="M9 7L10 9L12 10L10 11L9 13L8 11L6 10L8 9L9 7Z"
      fill="#FFFFFF"
      stroke="#FEF08A"
      strokeWidth="0.6"
    />

    <defs>
      <linearGradient id="ribbonLeftGrad" x1="8" y1="22" x2="18" y2="33" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E11D48" />
        <stop offset="1" stopColor="#881337" />
      </linearGradient>
      <linearGradient id="ribbonRightGrad" x1="28" y1="22" x2="18" y2="33" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F43F5E" />
        <stop offset="1" stopColor="#9F1239" />
      </linearGradient>
      <linearGradient id="medalRimGrad" x1="6" y1="3" x2="30" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FEF08A" />
        <stop offset="0.4" stopColor="#F59E0B" />
        <stop offset="0.8" stopColor="#D97706" />
        <stop offset="1" stopColor="#92400E" />
      </linearGradient>
      <linearGradient id="medalInnerGrad" x1="18" y1="5.5" x2="18" y2="24.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D97706" />
        <stop offset="0.5" stopColor="#F59E0B" />
        <stop offset="1" stopColor="#FEF08A" />
      </linearGradient>
      <linearGradient id="star3dGrad" x1="18" y1="7.5" x2="18" y2="22.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFBEB" />
        <stop offset="0.4" stopColor="#FDE047" />
        <stop offset="1" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
  </svg>
);


