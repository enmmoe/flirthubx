import React from 'react';

export type FrameId =
  | 'none'
  | 'cyber_wings'
  | 'casino_roulette'
  | 'poker_spades'
  | 'mystic_night'
  | 'sun_swirl'
  | 'neon_stage'
  | 'heavy_metal'
  | 'candy_swirl'
  | 'peppermint_ribbon'
  | 'jungle_vines'
  | 'palace_oasis'
  | 'violet_crystal'
  | 'cyber_hex'
  | 'pharaoh_wings'
  | 'ruby_cross'
  | 'baroque_shell'
  | 'crimson_gladiator'
  | 'frozen_crystal'
  | 'magma_crown'
  | 'angelic_wings'
  | 'gothic_dark_knight'
  | 'locked_pyramid'
  | 'locked_diamond';

interface ProfileFrameSvgProps {
  frameId: string;
  className?: string;
  isStorePreview?: boolean;
}

export const ProfileFrameSvg: React.FC<ProfileFrameSvgProps> = ({
  frameId,
  className = 'w-full h-full',
  isStorePreview = false,
}) => {
  switch (frameId) {
    // 1. Cyber Heart Wings
    case 'cyber_wings':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="cw_metal" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#93C5FD" />
              <stop offset="0.5" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="cw_red" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F87171" />
              <stop offset="1" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          {/* Angular Metallic Frame */}
          <path d="M12 18 L18 12 L82 12 L88 18 L88 82 L82 88 L18 88 L12 82 Z" stroke="url(#cw_metal)" strokeWidth="5.5" strokeLinejoin="round" fill="none" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
          <path d="M16 22 L22 16 L78 16 L84 22 L84 78 L78 84 L22 84 L16 78 Z" stroke="#EFF6FF" strokeWidth="1.2" fill="none" opacity="0.8" />
          
          {/* Wings & Corner Spikes */}
          <path d="M6 35 L16 20 L24 28 L14 42 Z" fill="url(#cw_red)" stroke="#991B1B" strokeWidth="1" />
          <path d="M94 35 L84 20 L76 28 L86 42 Z" fill="url(#cw_red)" stroke="#991B1B" strokeWidth="1" />
          <path d="M10 75 L18 88 L26 80 L18 68 Z" fill="url(#cw_metal)" stroke="#1E40AF" strokeWidth="1" />
          <path d="M90 75 L82 88 L74 80 L82 68 Z" fill="url(#cw_metal)" stroke="#1E40AF" strokeWidth="1" />

          {/* Lower Heart Jewel */}
          <path d="M12 82 C12 78 17 76 20 79 C23 76 28 78 28 82 C28 87 20 92 20 92 C20 92 12 87 12 82 Z" fill="url(#cw_red)" stroke="#B91C1C" strokeWidth="1.2" />

          {/* Center Heart Monitor Emblem (Only if in store preview or center icon) */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#1E293B" fillOpacity="0.85" stroke="#60A5FA" strokeWidth="1.5" />
              <path d="M8 18 H13 L16 11 L20 25 L23 15 L25 18 H28" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </svg>
      );

    // 2. Casino Roulette Frame
    case 'casino_roulette':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="cr_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="cr_wood" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9A3412" />
              <stop offset="1" stopColor="#431407" />
            </linearGradient>
          </defs>
          {/* Rounded Roulette Outer Ring */}
          <rect x="12" y="12" width="76" height="76" rx="20" fill="none" stroke="url(#cr_wood)" strokeWidth="7" />
          <rect x="12" y="12" width="76" height="76" rx="20" fill="none" stroke="url(#cr_gold)" strokeWidth="2.5" />
          
          {/* Black & Red Track Blocks */}
          <circle cx="20" cy="20" r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="80" cy="20" r="4.5" fill="#18181B" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="20" cy="80" r="4.5" fill="#18181B" stroke="#A855F7" strokeWidth="1.5" />
          <circle cx="80" cy="80" r="4.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" />
          
          {/* Golden Corner Dice & Pips */}
          <rect x="74" y="14" width="12" height="12" rx="3" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="80" cy="20" r="2" fill="#FFFFFF" />

          <rect x="14" y="74" width="12" height="12" rx="3" fill="#9333EA" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="20" cy="80" r="2" fill="#FFFFFF" />

          {/* Center Roulette Wheel Emblem */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#18181B" stroke="url(#cr_gold)" strokeWidth="2" />
              <circle cx="18" cy="18" r="12" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
              <circle cx="18" cy="18" r="6" fill="url(#cr_gold)" />
              <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 3. Poker Cards & Spades Frame
    case 'poker_spades':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <filter id="poker_shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.4" />
            </filter>
          </defs>
          {/* Dotted Playing Card Outer Border */}
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="#27272A" strokeWidth="4" strokeDasharray="6 4" filter="url(#poker_shadow)" />
          
          {/* Corner Cards */}
          {/* Top-Left Card */}
          <g transform="translate(10, 8) rotate(-15)">
            <rect width="16" height="22" rx="3" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1" />
            <path d="M8 6 C8 4 6 3 4 5 C2 7 8 11 8 11 C8 11 14 7 12 5 C10 3 8 4 8 6 Z" fill="#DC2626" />
          </g>
          {/* Top-Right Card */}
          <g transform="translate(74, 8) rotate(15)">
            <rect width="16" height="22" rx="3" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1" />
            <path d="M8 5 C7 7 4 9 4 11 C4 13 6 14 8 13 C10 14 12 13 12 11 C12 9 9 7 8 5 Z" fill="#18181B" />
            <path d="M7 13 L9 13 L8 15 Z" fill="#18181B" />
          </g>
          {/* Bottom-Left Card */}
          <g transform="translate(10, 70) rotate(15)">
            <rect width="16" height="22" rx="3" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1" />
            <path d="M8 6 L12 11 L8 16 L4 11 Z" fill="#DC2626" />
          </g>
          {/* Bottom-Right Card */}
          <g transform="translate(74, 70) rotate(-15)">
            <rect width="16" height="22" rx="3" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1" />
            <circle cx="8" cy="8" r="2.5" fill="#18181B" />
            <circle cx="6" cy="11" r="2.5" fill="#18181B" />
            <circle cx="10" cy="11" r="2.5" fill="#18181B" />
          </g>

          {/* Center Aces Fan Emblem */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <rect x="2" y="2" width="22" height="30" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" transform="rotate(-12 13 17)" filter="url(#poker_shadow)" />
              <rect x="8" y="2" width="22" height="30" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" transform="rotate(10 19 17)" filter="url(#poker_shadow)" />
              <path d="M19 12 C18 14 15 16 15 18 C15 20 17 21 19 20 C21 21 23 20 23 18 C23 16 20 14 19 12 Z" fill="#09090B" />
            </g>
          )}
        </svg>
      );

    // 4. Mystic Night & Moon Frame
    case 'mystic_night':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="mn_blue" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#1E40AF" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="mn_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="1" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          {/* Midnight Blue Ornate Border */}
          <rect x="13" y="13" width="74" height="74" rx="18" fill="none" stroke="url(#mn_blue)" strokeWidth="6" />
          <rect x="15" y="15" width="70" height="70" rx="16" fill="none" stroke="#BAE6FD" strokeWidth="1.5" opacity="0.8" />
          
          {/* Soft Night Clouds on Top */}
          <path d="M30 15 C30 10 38 8 44 11 C48 8 56 9 58 13 C64 11 72 13 72 17 Z" fill="#E0F2FE" fillOpacity="0.85" />
          <path d="M15 75 C15 70 24 68 30 72 C35 69 45 71 47 75 Z" fill="#E0F2FE" fillOpacity="0.7" />

          {/* Golden Stars & Moon */}
          <path d="M18 84 C18 78 24 73 30 74 C26 77 26 83 29 86 C24 86 18 84 18 84 Z" fill="url(#mn_gold)" />
          <polygon points="82,18 84,23 89,24 85,27 86,32 82,29 78,32 79,27 75,24 80,23" fill="url(#mn_gold)" />
          <circle cx="82" cy="78" r="3" fill="#FDE047" />
          <circle cx="22" cy="24" r="2.5" fill="#FDE047" />

          {/* Center Celestial Compass */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="14" fill="#0B132B" stroke="#60A5FA" strokeWidth="1.5" />
              {/* Star Compass */}
              <polygon points="18,7 21,15 29,18 21,21 18,29 15,21 7,18 15,15" fill="url(#mn_gold)" />
              <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 5. Sun Swirl & Fluffy Clouds Frame
    case 'sun_swirl':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="ss_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
          {/* Golden Sun Border */}
          <rect x="13" y="13" width="74" height="74" rx="18" fill="none" stroke="url(#ss_gold)" strokeWidth="6" />
          <rect x="16" y="16" width="68" height="68" rx="15" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Corner Sun Ornaments */}
          <circle cx="18" cy="18" r="6" fill="url(#ss_gold)" stroke="#B45309" strokeWidth="1" />
          <circle cx="82" cy="18" r="6" fill="url(#ss_gold)" stroke="#B45309" strokeWidth="1" />
          <circle cx="18" cy="82" r="6" fill="url(#ss_gold)" stroke="#B45309" strokeWidth="1" />
          <circle cx="82" cy="82" r="6" fill="url(#ss_gold)" stroke="#B45309" strokeWidth="1" />

          {/* Cyan Sky Clouds */}
          <path d="M12 78 C12 72 20 68 28 72 C34 68 44 70 46 76 C52 74 60 76 60 82 Z" fill="#38BDF8" fillOpacity="0.8" />
          <path d="M65 18 C65 14 72 12 78 15 C82 12 88 14 88 18 Z" fill="#BAE6FD" />

          {/* Center Sun Spiral */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="url(#ss_gold)" stroke="#B45309" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="12" fill="#FDE047" stroke="#F59E0B" strokeWidth="1" />
              <path d="M18 10 C22 10 26 14 26 18 C26 22 22 26 18 26 C14 26 12 22 12 18 C12 15 14 13 16 13 C18 13 19 14 19 16 C19 17 18 18 17 18" stroke="#D97706" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>
          )}
        </svg>
      );

    // 6. Neon Stage & Musical Disco
    case 'neon_stage':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="ns_neon" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#818CF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="18" fill="none" stroke="url(#ns_neon)" strokeWidth="6" />
          <rect x="16" y="16" width="68" height="68" rx="15" fill="none" stroke="#F0ABFC" strokeWidth="1.2" strokeDasharray="3 3" />
          
          {/* Musical Notes & Stars */}
          <path d="M16 26 L16 18 L24 16 L24 24" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="14" cy="26" r="2.5" fill="#F43F5E" />
          <circle cx="22" cy="24" r="2.5" fill="#F43F5E" />

          <path d="M78 84 L78 76 L86 74 L86 82" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="76" cy="84" r="2.5" fill="#38BDF8" />
          <circle cx="84" cy="82" r="2.5" fill="#38BDF8" />

          {/* Center Glowing Neon Star */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#1E1B4B" stroke="#818CF8" strokeWidth="1.5" />
              <polygon points="18,6 21,14 30,15 23,21 25,30 18,25 11,30 13,21 6,15 15,14" fill="#34D399" stroke="#059669" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 7. Heavy Metal / Rock Guitars & Chains (The Exact One Equipped on OBERON in Screenshot!)
    case 'heavy_metal':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="hm_chain" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E2E8F0" />
              <stop offset="0.5" stopColor="#94A3B8" />
              <stop offset="1" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="hm_fire" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="0.5" stopColor="#F97316" />
              <stop offset="1" stopColor="#EF4444" />
            </linearGradient>
            <linearGradient id="hm_guitar" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EF4444" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>
          </defs>
          {/* Heavy Steel Chain Outer Links */}
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#hm_chain)" strokeWidth="6.5" strokeLinejoin="round" />
          <rect x="16" y="16" width="68" height="68" rx="13" fill="none" stroke="#0F172A" strokeWidth="2" />
          
          {/* Chain Link Oval Overlays */}
          <ellipse cx="50" cy="13" rx="7" ry="3.5" fill="none" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="50" cy="87" rx="7" ry="3.5" fill="none" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="13" cy="50" rx="3.5" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="2" />
          <ellipse cx="87" cy="50" rx="3.5" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="2" />

          {/* Yellow Lightning Bolts on Sides */}
          <polygon points="12,32 18,30 14,40 22,39 10,54 13,44 8,46" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
          <polygon points="88,32 82,30 86,40 78,39 90,54 87,44 92,46" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />

          {/* Electric Guitars at Corners */}
          {/* Top-Right Red Flying-V Guitar Headstock */}
          <g transform="translate(74, 8) rotate(35)">
            <path d="M4 2 L12 0 L14 18 L10 24 L2 18 Z" fill="url(#hm_guitar)" stroke="#18181B" strokeWidth="1" />
            <rect x="6" y="18" width="4" height="12" fill="#F1F5F9" />
          </g>
          {/* Bottom-Left Electric Guitar Body */}
          <g transform="translate(4, 68) rotate(-40)">
            <path d="M4 2 L14 0 L16 20 L10 26 L2 20 Z" fill="url(#hm_guitar)" stroke="#18181B" strokeWidth="1" />
            <circle cx="8" cy="10" r="3" fill="#18181B" />
          </g>

          {/* Center Flame Emblem */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
              <path d="M18 6 C18 10 24 13 24 19 C24 25 19 28 18 28 C17 28 12 25 12 19 C12 14 16 11 18 6 Z" fill="url(#hm_fire)" stroke="#DC2626" strokeWidth="1" />
              <path d="M18 16 C18 18 21 19 21 22 C21 25 19 26 18 26 C17 26 15 25 15 22 C15 20 17 19 18 16 Z" fill="#FEF08A" />
            </g>
          )}
        </svg>
      );

    // 8. Candy Swirl & Lollipop Rope
    case 'candy_swirl':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="cs_yellow" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#FB923C" />
              <stop offset="1" stopColor="#F43F5E" />
            </linearGradient>
          </defs>
          {/* Twisted Candy Cane Rope Border */}
          <rect x="13" y="13" width="74" height="74" rx="18" fill="none" stroke="url(#cs_yellow)" strokeWidth="7" strokeDasharray="6 4" />
          <rect x="16" y="16" width="68" height="68" rx="15" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Candy Bonbons at Corners */}
          <circle cx="18" cy="18" r="6" fill="#FB7185" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="82" cy="18" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="18" cy="82" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="82" cy="82" r="6" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Center Sweet Swirl Lollipop */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="13" fill="#FB7185" />
              <path d="M18 8 C23 8 28 13 28 18 C28 23 23 28 18 28 C13 28 8 23 8 18 C8 14 11 11 15 11 C18 11 20 13 20 16 C20 18 18 20 16 20" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          )}
        </svg>
      );

    // 9. Peppermint Ribbon & Marshmallows
    case 'peppermint_ribbon':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="13" y="13" width="74" height="74" rx="18" fill="none" stroke="#F43F5E" strokeWidth="6" strokeDasharray="8 4" />
          <rect x="16" y="16" width="68" height="68" rx="15" fill="none" stroke="#FFE4E6" strokeWidth="1.5" />

          {/* Ribbon Corners */}
          <circle cx="18" cy="18" r="5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="82" cy="18" r="5" fill="#A855F7" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="18" cy="82" r="5" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="82" cy="82" r="5" fill="#34D399" stroke="#FFFFFF" strokeWidth="1" />

          {/* Center Peppermint Swirl */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="2" />
              <path d="M18 4 C18 11 25 18 32 18" stroke="#F43F5E" strokeWidth="3" fill="none" />
              <path d="M18 32 C18 25 11 18 4 18" stroke="#F43F5E" strokeWidth="3" fill="none" />
              <path d="M4 18 C11 18 18 11 18 4" stroke="#F43F5E" strokeWidth="3" fill="none" />
              <path d="M32 18 C25 18 18 25 18 32" stroke="#F43F5E" strokeWidth="3" fill="none" />
            </g>
          )}
        </svg>
      );

    // 10. Jungle Vines & Emerald Leaves
    case 'jungle_vines':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="jv_wood" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#15803D" />
              <stop offset="0.5" stopColor="#166534" />
              <stop offset="1" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#jv_wood)" strokeWidth="6" />
          
          {/* Leaves Sprouting along the edges */}
          <path d="M10 24 C16 20 22 28 20 34 C14 36 10 30 10 24 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1" />
          <path d="M90 24 C84 20 78 28 80 34 C86 36 90 30 90 24 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1" />
          <path d="M35 10 C40 16 34 22 28 20 C26 14 30 10 35 10 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="1" />
          <path d="M65 10 C60 16 66 22 72 20 C74 14 70 10 65 10 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="1" />
          <path d="M10 76 C16 72 22 80 20 86 C14 88 10 82 10 76 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1" />
          <path d="M90 76 C84 72 78 80 80 86 C86 88 90 82 90 76 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1" />

          {/* Center Tropical Lotus Blossom */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#052E16" stroke="#22C55E" strokeWidth="1.5" />
              <path d="M18 8 C18 14 26 22 26 26 C22 28 14 28 10 26 C10 22 18 14 18 8 Z" fill="#4ADE80" />
              <path d="M18 12 C18 16 23 22 23 25 C20 27 16 27 13 25 C13 22 18 16 18 12 Z" fill="#86EFAC" />
            </g>
          )}
        </svg>
      );

    // 11. Palace Oasis & Golden Mosque Dome
    case 'palace_oasis':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="po_arch" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0D9488" />
              <stop offset="0.5" stopColor="#115E59" />
              <stop offset="1" stopColor="#134E4A" />
            </linearGradient>
            <linearGradient id="po_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#po_arch)" strokeWidth="6" />
          <rect x="16" y="16" width="68" height="68" rx="13" fill="none" stroke="#99F6E4" strokeWidth="1.2" />

          {/* Arched Minarets in corners */}
          <polygon points="12,18 18,12 24,18 18,24" fill="url(#po_gold)" />
          <polygon points="88,18 82,12 76,18 82,24" fill="url(#po_gold)" />
          <polygon points="12,82 18,88 24,82 18,76" fill="url(#po_gold)" />
          <polygon points="88,82 82,88 76,82 82,76" fill="url(#po_gold)" />

          {/* Center Golden Mosque Dome */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#042F2E" stroke="#2DD4BF" strokeWidth="1.5" />
              <path d="M18 8 C22 13 26 17 26 22 H10 C10 17 14 13 18 8 Z" fill="url(#po_gold)" stroke="#854D0E" strokeWidth="1" />
              <rect x="15" y="22" width="6" height="7" rx="3" fill="#042F2E" />
              <circle cx="18" cy="7" r="1.5" fill="#FEF08A" />
            </g>
          )}
        </svg>
      );

    // 12. Violet Crystal & Gothic Amethyst
    case 'violet_crystal':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="vc_amethyst" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E879F9" />
              <stop offset="0.5" stopColor="#A855F7" />
              <stop offset="1" stopColor="#6B21A8" />
            </linearGradient>
          </defs>
          <path d="M20 12 L80 12 L88 20 L88 80 L80 88 L20 88 L12 80 L12 20 Z" fill="none" stroke="url(#vc_amethyst)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M22 15 L78 15 L85 22 L85 78 L78 85 L22 85 L15 78 L15 22 Z" fill="none" stroke="#F5D0FE" strokeWidth="1.5" />

          {/* Faceted Diamonds at Corners */}
          <polygon points="18,18 24,12 18,6 12,12" fill="#E879F9" stroke="#581C87" strokeWidth="1" />
          <polygon points="82,18 88,12 82,6 76,12" fill="#E879F9" stroke="#581C87" strokeWidth="1" />
          <polygon points="18,82 24,88 18,94 12,88" fill="#E879F9" stroke="#581C87" strokeWidth="1" />
          <polygon points="82,82 88,88 82,94 76,88" fill="#E879F9" stroke="#581C87" strokeWidth="1" />

          {/* Center Mystic Amethyst Gem */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#3B0764" stroke="#C084FC" strokeWidth="1.5" />
              <polygon points="18,8 26,14 26,22 18,28 10,22 10,14" fill="url(#vc_amethyst)" stroke="#F0ABFC" strokeWidth="1" />
              <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 13. Cyber Hexagon Tech
    case 'cyber_hex':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="ch_cyan" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#67E8F9" />
              <stop offset="0.5" stopColor="#06B6D4" />
              <stop offset="1" stopColor="#0E7490" />
            </linearGradient>
          </defs>
          <path d="M22 12 L78 12 L88 22 L88 78 L78 88 L22 88 L12 78 L12 22 Z" fill="none" stroke="url(#ch_cyan)" strokeWidth="6" strokeLinejoin="round" />
          <path d="M24 16 L76 16 L84 24 L84 76 L76 84 L24 84 L16 76 L16 24 Z" fill="none" stroke="#CFFAFE" strokeWidth="1.5" />

          {/* Center Glowing Cyber Delta Core */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#083344" stroke="#22D3EE" strokeWidth="1.5" />
              <polygon points="18,9 28,26 8,26" fill="none" stroke="#67E8F9" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="18" cy="19" r="3" fill="#22D3EE" />
            </g>
          )}
        </svg>
      );

    // 14. Egyptian Pharaoh Wings
    case 'pharaoh_wings':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="pw_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#EAB308" />
              <stop offset="1" stopColor="#A16207" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#pw_gold)" strokeWidth="6" />
          
          {/* Top Pharaoh Crown Arches */}
          <path d="M30 13 C35 6 65 6 70 13 Z" fill="url(#pw_gold)" stroke="#713F12" strokeWidth="1" />
          <circle cx="50" cy="10" r="3" fill="#DC2626" />

          {/* Center Winged Scarab Pharaoh Crown */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#451A03" stroke="url(#pw_gold)" strokeWidth="1.5" />
              {/* Nemes Headdress */}
              <path d="M8 12 L28 12 L24 24 L18 27 L12 24 Z" fill="#0284C7" stroke="url(#pw_gold)" strokeWidth="1.5" />
              <polygon points="18,12 21,18 15,18" fill="#DC2626" />
            </g>
          )}
        </svg>
      );

    // 15. Ruby Sun Cross
    case 'ruby_cross':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="rc_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#rc_gold)" strokeWidth="6" />
          <rect x="16" y="16" width="68" height="68" rx="13" fill="none" stroke="#FEF9C3" strokeWidth="1.5" />

          {/* 4 Corner Rubies */}
          <circle cx="18" cy="18" r="4.5" fill="#DC2626" stroke="url(#rc_gold)" strokeWidth="1.5" />
          <circle cx="82" cy="18" r="4.5" fill="#DC2626" stroke="url(#rc_gold)" strokeWidth="1.5" />
          <circle cx="18" cy="82" r="4.5" fill="#DC2626" stroke="url(#rc_gold)" strokeWidth="1.5" />
          <circle cx="82" cy="82" r="4.5" fill="#DC2626" stroke="url(#rc_gold)" strokeWidth="1.5" />

          {/* Center 4-Petal Ruby Sun */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#78350F" stroke="url(#rc_gold)" strokeWidth="1.5" />
              <circle cx="18" cy="11" r="4" fill="#DC2626" stroke="#FEF08A" strokeWidth="1" />
              <circle cx="18" cy="25" r="4" fill="#DC2626" stroke="#FEF08A" strokeWidth="1" />
              <circle cx="11" cy="18" r="4" fill="#DC2626" stroke="#FEF08A" strokeWidth="1" />
              <circle cx="25" cy="18" r="4" fill="#DC2626" stroke="#FEF08A" strokeWidth="1" />
              <circle cx="18" cy="18" r="3" fill="#FDE047" />
            </g>
          )}
        </svg>
      );

    // 16. Baroque Golden Ocean Shell
    case 'baroque_shell':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="bs_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#EAB308" />
              <stop offset="1" stopColor="#A16207" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#bs_gold)" strokeWidth="6" />

          {/* Scallop Shell Corners */}
          <path d="M12 18 C18 12 24 18 18 24 Z" fill="url(#bs_gold)" stroke="#713F12" strokeWidth="1" />
          <path d="M88 18 C82 12 76 18 82 24 Z" fill="url(#bs_gold)" stroke="#713F12" strokeWidth="1" />
          <path d="M12 82 C18 88 24 82 18 76 Z" fill="url(#bs_gold)" stroke="#713F12" strokeWidth="1" />
          <path d="M88 82 C82 88 76 82 82 76 Z" fill="url(#bs_gold)" stroke="#713F12" strokeWidth="1" />

          {/* Center Golden Pearl Medallion */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="url(#bs_gold)" stroke="#713F12" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="11" fill="#FEF08A" stroke="#EAB308" strokeWidth="1" />
              <circle cx="16" cy="16" r="3" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 17. Crimson Gladiator Spikes
    case 'crimson_gladiator':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="cg_red" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F87171" />
              <stop offset="0.5" stopColor="#DC2626" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="cg_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#cg_red)" strokeWidth="6" />

          {/* Golden Gladiator Spikes */}
          <polygon points="12,18 18,12 14,8 8,14" fill="url(#cg_gold)" stroke="#92400E" strokeWidth="1" />
          <polygon points="88,18 82,12 86,8 92,14" fill="url(#cg_gold)" stroke="#92400E" strokeWidth="1" />
          <polygon points="12,82 18,88 14,92 8,86" fill="url(#cg_gold)" stroke="#92400E" strokeWidth="1" />
          <polygon points="88,82 82,88 86,92 92,86" fill="url(#cg_gold)" stroke="#92400E" strokeWidth="1" />

          {/* Center Hexagonal Ruby Core */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#450A0A" stroke="url(#cg_gold)" strokeWidth="1.5" />
              <polygon points="18,8 26,13 26,23 18,28 10,23 10,13" fill="url(#cg_red)" stroke="#FEF08A" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="3" fill="#FEF08A" />
            </g>
          )}
        </svg>
      );

    // 18. Frozen Ice Crystal Glacier
    case 'frozen_crystal':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="fc_ice" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E0F2FE" />
              <stop offset="0.5" stopColor="#7DD3FC" />
              <stop offset="1" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M18 12 L82 12 L88 18 L88 82 L82 88 L18 88 L12 82 L12 18 Z" fill="none" stroke="url(#fc_ice)" strokeWidth="6.5" strokeLinejoin="round" />
          <path d="M22 16 L78 16 L84 22 L84 78 L78 84 L22 84 L16 78 L16 22 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Ice Spikes */}
          <polygon points="10,22 18,14 14,26" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1" />
          <polygon points="90,22 82,14 86,26" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1" />
          <polygon points="10,78 18,86 14,74" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1" />
          <polygon points="90,78 82,86 86,74" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1" />

          {/* Center Frost Star */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="1.5" />
              <polygon points="18,6 21,14 30,15 23,21 25,30 18,25 11,30 13,21 6,15 15,14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
              <circle cx="18" cy="18" r="3" fill="#38BDF8" />
            </g>
          )}
        </svg>
      );

    // 19. Magma Obsidian Crown
    case 'magma_crown':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="mc_rock" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#475569" />
              <stop offset="0.5" stopColor="#1E293B" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="mc_fire" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="0.5" stopColor="#F97316" />
              <stop offset="1" stopColor="#EF4444" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#mc_rock)" strokeWidth="6" />
          <rect x="16" y="16" width="68" height="68" rx="13" fill="none" stroke="#F97316" strokeWidth="1.5" strokeDasharray="6 3" />

          {/* Magma Cracks */}
          <path d="M12 28 L18 34 L14 42" stroke="#F97316" strokeWidth="1.5" fill="none" />
          <path d="M88 28 L82 34 L86 42" stroke="#F97316" strokeWidth="1.5" fill="none" />

          {/* Center Fiery Crown Ember */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#0F172A" stroke="#EA580C" strokeWidth="1.5" />
              <path d="M10 24 L12 14 L18 18 L24 14 L26 24 Z" fill="url(#mc_fire)" stroke="#EF4444" strokeWidth="1" />
              <circle cx="18" cy="14" r="2" fill="#FEF08A" />
            </g>
          )}
        </svg>
      );

    // 20. Angelic Wings & Halo
    case 'angelic_wings':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="aw_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#FBBF24" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#aw_gold)" strokeWidth="6" />

          {/* Angel Feather Wings in Corners */}
          <path d="M8 20 C14 10 24 12 22 24 C16 26 10 24 8 20 Z" fill="#FFFFFF" stroke="url(#aw_gold)" strokeWidth="1.2" />
          <path d="M92 20 C86 10 76 12 78 24 C84 26 90 24 92 20 Z" fill="#FFFFFF" stroke="url(#aw_gold)" strokeWidth="1.2" />
          <path d="M8 80 C14 90 24 88 22 76 C16 74 10 76 8 80 Z" fill="#FFFFFF" stroke="url(#aw_gold)" strokeWidth="1.2" />
          <path d="M92 80 C86 90 76 88 78 76 C84 74 90 76 92 80 Z" fill="#FFFFFF" stroke="url(#aw_gold)" strokeWidth="1.2" />

          {/* Center Cyan Gem with Halo */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#FEF9C3" stroke="url(#aw_gold)" strokeWidth="1.5" />
              <polygon points="18,7 21,14 29,15 23,20 25,28 18,24 11,28 13,20 7,15 15,14" fill="#06B6D4" stroke="#0891B2" strokeWidth="1" />
              <circle cx="18" cy="18" r="2.5" fill="#FFFFFF" />
            </g>
          )}
        </svg>
      );

    // 21. Gothic Dark Knight Dragon Armor
    case 'gothic_dark_knight':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <defs>
            <linearGradient id="gdk_metal" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#64748B" />
              <stop offset="0.5" stopColor="#334155" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="gdk_gold" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#CA8A04" />
            </linearGradient>
          </defs>
          <rect x="13" y="13" width="74" height="74" rx="16" fill="none" stroke="url(#gdk_metal)" strokeWidth="6.5" />
          <rect x="16" y="16" width="68" height="68" rx="13" fill="none" stroke="url(#gdk_gold)" strokeWidth="1.5" />

          {/* Dragon Wing Spikes on Corners */}
          <polygon points="10,14 18,10 24,18 16,22" fill="#0F172A" stroke="url(#gdk_gold)" strokeWidth="1" />
          <polygon points="90,14 82,10 76,18 84,22" fill="#0F172A" stroke="url(#gdk_gold)" strokeWidth="1" />
          <polygon points="10,86 18,90 24,82 16,78" fill="#0F172A" stroke="url(#gdk_gold)" strokeWidth="1" />
          <polygon points="90,86 82,90 76,82 84,78" fill="#0F172A" stroke="url(#gdk_gold)" strokeWidth="1" />

          {/* Center Dark Knight Ruby Talisman */}
          {isStorePreview && (
            <g transform="translate(32, 32)">
              <circle cx="18" cy="18" r="16" fill="#020617" stroke="url(#gdk_gold)" strokeWidth="1.5" />
              <polygon points="18,8 26,13 26,23 18,28 10,23 10,13" fill="#DC2626" stroke="url(#gdk_gold)" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="3" fill="#FEF08A" />
            </g>
          )}
        </svg>
      );

    // 22. Locked Tier 1 (Pyramid)
    case 'locked_pyramid':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="15" y="15" width="70" height="70" rx="16" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" opacity="0.6" />
          <g transform="translate(35, 30)">
            <polygon points="15,5 28,26 2,26" fill="#94A3B8" fillOpacity="0.4" stroke="#64748B" strokeWidth="1.5" />
          </g>
        </svg>
      );

    // 23. Locked Tier 2 (Diamond)
    case 'locked_diamond':
      return (
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="15" y="15" width="70" height="70" rx="16" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" opacity="0.6" />
          <g transform="translate(35, 30)">
            <polygon points="15,5 26,16 15,27 4,16" fill="#93C5FD" fillOpacity="0.45" stroke="#3B82F6" strokeWidth="1.5" />
          </g>
        </svg>
      );

    default:
      return null;
  }
};
