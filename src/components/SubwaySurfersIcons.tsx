import React from 'react';

// 3D Cartoon FlirtHubX Heart Icon (Used for rewards and resource counters)
export const Game3DHeartIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={`inline-block flex-shrink-0 select-none ${className}`}>
    <defs>
      <linearGradient id="heart3dGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF4B72" />
        <stop offset="40%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#9F1239" />
      </linearGradient>
      <filter id="heartShine" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#881337" floodOpacity="0.8" />
      </filter>
    </defs>
    {/* 3D Heart Body */}
    <path
      d="M16 27.5C16 27.5 4 19.5 4 11.5C4 7 7.5 3.5 12 3.5C14.5 3.5 15.5 5 16 6C16.5 5 17.5 3.5 20 3.5C24.5 3.5 28 7 28 11.5C28 19.5 16 27.5 16 27.5Z"
      fill="url(#heart3dGrad)"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      filter="url(#heartShine)"
    />
    {/* Curved Glass Highlight Arc */}
    <path
      d="M8.5 10C8.5 7.5 10.5 5.5 13 5.5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.8"
    />
    <circle cx="9" cy="13" r="1.2" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

// Subway Surfers Gold Coin
export const SubwayGoldCoinIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={`inline-block flex-shrink-0 select-none ${className}`}>
    <defs>
      <linearGradient id="coinOuterGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="40%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="coinInnerGrad" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="16" r="13" fill="url(#coinOuterGrad)" stroke="#78350F" strokeWidth="1.5" />
    <circle cx="16" cy="16" r="9" fill="url(#coinInnerGrad)" stroke="#FDE68A" strokeWidth="1.2" />
    <path
      d="M16 11L17.2 13.8L20.2 14.1L17.9 16.1L18.6 19.1L16 17.5L13.4 19.1L14.1 16.1L11.8 14.1L14.8 13.8L16 11Z"
      fill="#FFFFFF"
    />
  </svg>
);

// Subway Surfers Hoverboard
export const SubwayHoverboardIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={`inline-block flex-shrink-0 select-none ${className}`}>
    <defs>
      <linearGradient id="boardGrad" x1="4" y1="12" x2="28" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F97316" />
        <stop offset="50%" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#FB7185" />
      </linearGradient>
    </defs>
    <path
      d="M5 13C8 10 24 10 27 13C29 15 28 19 25 19C20 19 12 19 7 19C4 19 3 15 5 13Z"
      fill="url(#boardGrad)"
      stroke="#7F1D1D"
      strokeWidth="1.5"
    />
    <path d="M9 14.5H23" stroke="#FDE047" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// DUOLINGO-STYLE 3D CARTOON BADGE MEDALLION
export const SubwayMedallion: React.FC<{
  achId: string;
  className?: string;
}> = ({ achId, className = 'w-16 h-16' }) => {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {renderDuolingoCartoonMascot(achId)}
    </div>
  );
};

// 28 UNIQUE DUOLINGO-STYLE 3D CARTOON CHARACTER MASCOTS
function renderDuolingoCartoonMascot(id: string) {
  switch (id) {
    // 1. Room Starter (10 min) -> Cozy cartoon sleepy bear in nightcap with alarm clock
    case 'room_starter':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Base background badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
          <path d="M6 34C9 40 39 40 42 34C38 42 10 42 6 34Z" fill="#EAB308" />
          {/* Bear Body */}
          <circle cx="24" cy="26" r="14" fill="#92400E" />
          {/* Ears */}
          <circle cx="14" cy="16" r="5" fill="#92400E" />
          <circle cx="14" cy="16" r="3" fill="#FDE68A" />
          <circle cx="34" cy="16" r="5" fill="#92400E" />
          <circle cx="34" cy="16" r="3" fill="#FDE68A" />
          {/* Nightcap */}
          <path d="M16 18C18 9 32 8 34 18Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M34 14C38 16 42 22 41 26" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="41" cy="26" r="2.5" fill="#FFFFFF" />
          {/* Snout & Face */}
          <ellipse cx="24" cy="27" rx="6" ry="4.5" fill="#FDE68A" />
          <ellipse cx="24" cy="25.5" rx="2.5" ry="1.8" fill="#451A03" />
          {/* Sleepy Eyes */}
          <path d="M17 22C18 20 20 20 21 22" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M27 22C28 20 30 20 31 22" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="16" cy="26" r="2" fill="#F43F5E" opacity="0.6" />
          <circle cx="32" cy="26" r="2" fill="#F43F5E" opacity="0.6" />
          {/* Floating ZZZ */}
          <text x="32" y="12" fill="#2563EB" fontSize="8" fontWeight="900" fontFamily="sans-serif">Z</text>
        </svg>
      );

    // 2. Settled In (30 min) -> Duolingo-style chill boy in blue hoodie drinking iced boba
    case 'settled_in':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Turquoise Badge Base */}
          <circle cx="24" cy="24" r="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          {/* Hood */}
          <circle cx="24" cy="23" r="14" fill="#0284C7" />
          {/* Face */}
          <circle cx="24" cy="24" r="10" fill="#FCD34D" />
          {/* Hair fringe */}
          <path d="M16 19C19 16 29 16 32 19C30 18 26 17 24 19C22 17 18 18 16 19Z" fill="#78350F" />
          {/* Happy winking face */}
          <ellipse cx="19" cy="23" rx="1.8" ry="2.2" fill="#451A03" />
          <circle cx="18.5" cy="22" r="0.7" fill="#FFFFFF" />
          <path d="M27 23C28 22 30 22 31 24" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
          {/* Smile */}
          <path d="M21 27C23 30 26 30 28 27" stroke="#451A03" strokeWidth="1.5" strokeLinecap="round" />
          {/* Iced Boba Cup */}
          <rect x="27" y="27" width="8" height="12" rx="2" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
          <line x1="31" y1="23" x2="31" y2="29" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="29.5" cy="35" r="1" fill="#451A03" />
          <circle cx="32.5" cy="35" r="1" fill="#451A03" />
          {/* 30m Ribbon */}
          <rect x="12" y="36" width="24" height="7" rx="3.5" fill="#0369A1" />
          <text x="24" y="41.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">30 MIN</text>
        </svg>
      );

    // 3. One Hour Club (1 hr) -> Wise Cartoon Owl with Golden Monocle & Graduation Cap
    case 'one_hour_club':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Purple Badge Base */}
          <circle cx="24" cy="24" r="22" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          {/* Owl Body */}
          <ellipse cx="24" cy="26" rx="13" ry="14" fill="#8B5CF6" />
          <ellipse cx="24" cy="29" rx="8" ry="9" fill="#EDE9FE" />
          {/* Giant Cartoon Eyes */}
          <circle cx="18" cy="21" r="5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
          <circle cx="30" cy="21" r="5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
          <circle cx="19" cy="21" r="2.5" fill="#1E1B4B" />
          <circle cx="29" cy="21" r="2.5" fill="#1E1B4B" />
          <circle cx="18" cy="19.5" r="0.9" fill="#FFFFFF" />
          <circle cx="28" cy="19.5" r="0.9" fill="#FFFFFF" />
          {/* Beak */}
          <polygon points="24,24 21,28 27,28" fill="#F59E0B" />
          {/* Monocle on right eye */}
          <circle cx="30" cy="21" r="5.5" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="35" y1="23" x2="39" y2="31" stroke="#F59E0B" strokeWidth="1.2" />
          {/* Scholar Cap */}
          <polygon points="24,7 13,12 24,16 35,12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1" />
          <line x1="33" y1="12" x2="35" y2="17" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="35" cy="18" r="1.2" fill="#F59E0B" />
        </svg>
      );

    // 4. Marathon (2 hrs) -> Speedy Cartoon Cheetah with Gold Medallion & Winged Shoes
    case 'marathon':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Orange Badge Base */}
          <circle cx="24" cy="24" r="22" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          {/* Cheetah Face */}
          <circle cx="24" cy="22" r="13" fill="#F97316" />
          {/* Ears */}
          <circle cx="14" cy="12" r="4" fill="#F97316" />
          <circle cx="14" cy="12" r="2" fill="#431407" />
          <circle cx="34" cy="12" r="4" fill="#F97316" />
          <circle cx="34" cy="12" r="2" fill="#431407" />
          {/* Headband */}
          <rect x="11" y="15" width="26" height="4.5" rx="2" fill="#EF4444" />
          <circle cx="24" cy="17" r="1.5" fill="#FEF08A" />
          {/* Cheetah Spots */}
          <circle cx="15" cy="21" r="1.2" fill="#431407" />
          <circle cx="33" cy="21" r="1.2" fill="#431407" />
          <circle cx="24" cy="12" r="1.2" fill="#431407" />
          {/* Snout & Tear lines */}
          <ellipse cx="24" cy="26" rx="5" ry="3.5" fill="#FFEDD5" />
          <polygon points="24,24 22,26 26,26" fill="#431407" />
          <path d="M19 23L21 27M29 23L27 27" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
          {/* Determined Eyes */}
          <ellipse cx="19" cy="20" rx="2.5" ry="2" fill="#FFFFFF" />
          <circle cx="20" cy="20" r="1.5" fill="#431407" />
          <ellipse cx="29" cy="20" rx="2.5" ry="2" fill="#FFFFFF" />
          <circle cx="28" cy="20" r="1.5" fill="#431407" />
          {/* Gold Medal 2H */}
          <circle cx="24" cy="37" r="6" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <text x="24" y="39.5" textAnchor="middle" fill="#78350F" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">2H</text>
        </svg>
      );

    // 5. Room Legend (5 hrs) -> Royal Lion with Golden Crown & Sunglasses (VIP Mascot)
    case 'room_legend':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Gold Radiant Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
          {/* Big Fluffy Lion Mane */}
          <circle cx="24" cy="25" r="15" fill="#EA580C" />
          {/* Lion Face */}
          <circle cx="24" cy="26" r="9.5" fill="#FDE047" />
          {/* Sunglasses */}
          <rect x="15" y="22" width="7.5" height="5" rx="1.5" fill="#1E293B" stroke="#D97706" strokeWidth="1" />
          <rect x="25.5" y="22" width="7.5" height="5" rx="1.5" fill="#1E293B" stroke="#D97706" strokeWidth="1" />
          <line x1="22.5" y1="24" x2="25.5" y2="24" stroke="#D97706" strokeWidth="1.5" />
          <line x1="16" y1="23" x2="19" y2="26" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
          {/* Snout */}
          <ellipse cx="24" cy="30" rx="3.5" ry="2.5" fill="#FEF08A" />
          <polygon points="24,28 22.5,29.5 25.5,29.5" fill="#78350F" />
          <path d="M22 31C23 32 25 32 26 31" stroke="#78350F" strokeWidth="1.2" strokeLinecap="round" />
          {/* Golden Crown with Ruby */}
          <polygon points="17,14 19,7 24,11 29,7 31,14" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
          <circle cx="24" cy="9.5" r="1.5" fill="#EF4444" />
          <circle cx="19" cy="8" r="1" fill="#3B82F6" />
          <circle cx="29" cy="8" r="1" fill="#10B981" />
        </svg>
      );

    // 6. First Message -> Cute Cartoon Carrier Pigeon with Love Letter
    case 'first_message':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Sky Blue Badge */}
          <circle cx="24" cy="24" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Pigeon Body */}
          <ellipse cx="22" cy="26" rx="12" ry="10" fill="#94A3B8" />
          <circle cx="30" cy="18" r="7.5" fill="#CBD5E1" />
          {/* Big Pigeon Eye */}
          <circle cx="32" cy="17" r="3.2" fill="#FFFFFF" />
          <circle cx="33" cy="17" r="1.8" fill="#0F172A" />
          <circle cx="32.5" cy="16" r="0.7" fill="#FFFFFF" />
          {/* Orange Beak */}
          <polygon points="37,18 43,20 37,22" fill="#F97316" />
          {/* Postman Cap */}
          <path d="M25 14C27 9 36 9 38 14Z" fill="#2563EB" />
          <rect x="24" y="13" width="16" height="2" rx="1" fill="#1E3A8A" />
          {/* Wing with heart */}
          <ellipse cx="18" cy="27" rx="7" ry="5" fill="#64748B" />
          {/* Love Letter in Beak */}
          <rect x="33" y="22" width="11" height="8" rx="1.5" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1" />
          <path d="M33 22L38.5 27L44 22" stroke="#E11D48" strokeWidth="1" />
          <path d="M38.5 27C38.5 27 36.5 25 36.5 24C36.5 23 37.5 23 38.5 24C39.5 23 40.5 23 40.5 24C40.5 25 38.5 27 38.5 27Z" fill="#E11D48" />
        </svg>
      );

    // 7. Chatterbox -> Chatty Cartoon Parrot Shouting with Megaphone
    case 'chatterbox':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Yellow Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
          {/* Red Parrot Body */}
          <ellipse cx="20" cy="26" rx="11" ry="12" fill="#EF4444" />
          <circle cx="20" cy="17" r="8.5" fill="#EF4444" />
          {/* Big White Eye Patch */}
          <circle cx="23" cy="16" r="4.5" fill="#FFFFFF" />
          <circle cx="24" cy="16" r="2.2" fill="#0F172A" />
          <circle cx="23.5" cy="15" r="0.8" fill="#FFFFFF" />
          {/* Golden Curved Beak */}
          <path d="M26 15C32 15 34 22 28 24C26 21 26 17 26 15Z" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
          {/* Green Head Feathers */}
          <path d="M14 12C12 7 18 7 18 11" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" />
          <path d="M18 10C18 5 24 5 22 10" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          {/* Golden Megaphone */}
          <polygon points="28,24 41,18 41,32 28,26" fill="#F59E0B" stroke="#78350F" strokeWidth="1.2" />
          <rect x="26" y="23.5" width="4" height="3" rx="1" fill="#DC2626" />
          {/* Soundwaves */}
          <path d="M43 21C45 23 45 27 43 29" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    // 8. Friendly Face -> Two Duolingo-style Mascots Hugging happily (Social Butterfly)
    case 'friendly_face':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Pink Heart Badge */}
          <circle cx="24" cy="24" r="22" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2" />
          {/* Left Character (Purple Hair Girl) */}
          <circle cx="18" cy="24" r="9" fill="#FCD34D" />
          <path d="M10 24C10 16 22 15 24 22C19 21 13 22 10 24Z" fill="#A855F7" />
          <circle cx="16" cy="23" r="1.5" fill="#451A03" />
          <path d="M15 27C17 29 19 28 20 27" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
          {/* Right Character (Brown Hair Boy Hugging) */}
          <circle cx="30" cy="20" r="8.5" fill="#FCD34D" />
          <path d="M24 16C26 12 36 13 37 18C33 16 28 16 24 16Z" fill="#78350F" />
          {/* Boy Happy Face */}
          <ellipse cx="28" cy="20" rx="1.5" ry="1.8" fill="#451A03" />
          <ellipse cx="33" cy="20" rx="1.5" ry="1.8" fill="#451A03" />
          <path d="M28 24C30 26 33 26 34 24" stroke="#451A03" strokeWidth="1.4" strokeLinecap="round" />
          {/* Hugging Arms */}
          <path d="M22 28C26 31 33 30 35 27" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="19" cy="30" r="2" fill="#F43F5E" opacity="0.7" />
        </svg>
      );

    // 9. Conversation King -> Frog Prince with Royal Crown & Telephone
    case 'conversation_king':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Emerald Badge */}
          <circle cx="24" cy="24" r="22" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          {/* Frog Head */}
          <ellipse cx="24" cy="27" rx="14" ry="11" fill="#22C55E" />
          {/* Frog Big Eyes */}
          <circle cx="16" cy="18" r="5.5" fill="#22C55E" />
          <circle cx="16" cy="18" r="4" fill="#FFFFFF" />
          <circle cx="17" cy="18" r="2.2" fill="#0F172A" />
          <circle cx="16.5" cy="17" r="0.8" fill="#FFFFFF" />

          <circle cx="32" cy="18" r="5.5" fill="#22C55E" />
          <circle cx="32" cy="18" r="4" fill="#FFFFFF" />
          <circle cx="31" cy="18" r="2.2" fill="#0F172A" />
          <circle cx="31.5" cy="17" r="0.8" fill="#FFFFFF" />
          {/* Big Wide Smile */}
          <path d="M14 27C17 34 31 34 34 27" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="13" cy="26" r="2" fill="#F43F5E" opacity="0.6" />
          <circle cx="35" cy="26" r="2" fill="#F43F5E" opacity="0.6" />
          {/* Royal Crown */}
          <polygon points="20,12 21,7 24,10 27,7 28,12" fill="#FBBF24" stroke="#B45309" strokeWidth="1" />
          {/* Red Retro Telephone handset */}
          <path d="M10 33C14 30 34 30 38 33" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    // 10. Group Energy -> Cartoon Disco Bear DJ with Glow Glasses & Turntable
    case 'group_energy':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Violet Disco Badge */}
          <circle cx="24" cy="24" r="22" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
          {/* Disco Ball Top */}
          <circle cx="24" cy="11" r="5" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
          <line x1="24" y1="2" x2="24" y2="6" stroke="#64748B" strokeWidth="1.5" />
          {/* DJ Cat Head */}
          <circle cx="24" cy="27" r="11" fill="#3B82F6" />
          {/* Cat Ears */}
          <polygon points="15,19 14,12 20,17" fill="#3B82F6" />
          <polygon points="33,19 34,12 28,17" fill="#3B82F6" />
          {/* Neon Star Glow Glasses */}
          <polygon points="18,22 20,27 15,24 21,24 16,27" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
          <polygon points="30,22 32,27 27,24 33,24 28,27" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
          {/* Big DJ Headphones */}
          <path d="M12 26C12 17 36 17 36 26" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="10" y="24" width="4" height="7" rx="2" fill="#EF4444" />
          <rect x="34" y="24" width="4" height="7" rx="2" fill="#EF4444" />
          {/* Happy Mouth */}
          <path d="M21 31C23 34 25 34 27 31" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    // 11. First Kiss -> Cute Cartoon Cupid with Heart Bow & Angel Halo
    case 'first_kiss':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Rose Pink Badge */}
          <circle cx="24" cy="24" r="22" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
          {/* Angel Wings */}
          <path d="M10 18C6 14 6 24 14 26" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
          <path d="M38 18C42 14 42 24 34 26" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
          {/* Cupid Face */}
          <circle cx="24" cy="24" r="11" fill="#FCD34D" />
          {/* Golden Curls */}
          <circle cx="17" cy="16" r="3" fill="#F59E0B" />
          <circle cx="24" cy="14" r="3.5" fill="#F59E0B" />
          <circle cx="31" cy="16" r="3" fill="#F59E0B" />
          {/* Big Cute Anime Eyes */}
          <ellipse cx="20" cy="23" rx="2.5" ry="3" fill="#0F172A" />
          <circle cx="19.5" cy="22" r="1" fill="#FFFFFF" />
          <ellipse cx="28" cy="23" rx="2.5" ry="3" fill="#0F172A" />
          <circle cx="27.5" cy="22" r="1" fill="#FFFFFF" />
          {/* Kissy Lips */}
          <path d="M23 29C23.5 28 24.5 28 25 29C24.5 30 23.5 30 23 29Z" fill="#E11D48" stroke="#9F1239" strokeWidth="1" />
          {/* Rosy Cheeks */}
          <circle cx="17" cy="26" r="2.2" fill="#FB7185" />
          <circle cx="31" cy="26" r="2.2" fill="#FB7185" />
          {/* Golden Halo */}
          <ellipse cx="24" cy="11" rx="8" ry="2.5" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
        </svg>
      );

    // 12. Soft Heart -> Cute Fluffy Bunny Hugging Giant Glowing Heart
    case 'soft_heart':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Pastel Pink Badge */}
          <circle cx="24" cy="24" r="22" fill="#FDF2F8" stroke="#DB2777" strokeWidth="2" />
          {/* Bunny Ears */}
          <ellipse cx="18" cy="12" rx="3.5" ry="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <ellipse cx="18" cy="12" rx="2" ry="5.5" fill="#F472B6" />
          <ellipse cx="30" cy="12" rx="3.5" ry="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <ellipse cx="30" cy="12" rx="2" ry="5.5" fill="#F472B6" />
          {/* Bunny Head */}
          <circle cx="24" cy="23" r="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="20" cy="21" r="1.8" fill="#451A03" />
          <circle cx="28" cy="21" r="1.8" fill="#451A03" />
          <polygon points="24,23.5 22.5,25 25.5,25" fill="#F43F5E" />
          <path d="M22 26C23 27.5 25 27.5 26 26" stroke="#451A03" strokeWidth="1" strokeLinecap="round" />
          {/* Giant Plush Heart Hugged */}
          <path
            d="M24 40C24 40 12 32 12 24C12 20 15 17 19 17C21.5 17 23 18.5 24 20C25 18.5 26.5 17 29 17C33 17 36 20 36 24C36 32 24 40 24 40Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="1.5"
          />
          {/* Bunny Hug Paws */}
          <circle cx="16" cy="27" r="2.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="32" cy="27" r="2.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        </svg>
      );

    // 13. Kiss Storm -> Playful Cartoon Cloud Mascot blowing flying kiss hearts
    case 'kiss_storm':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Light Violet Badge */}
          <circle cx="24" cy="24" r="22" fill="#EDE9FE" stroke="#8B5CF6" strokeWidth="2" />
          {/* Fluffy Cartoon Cloud */}
          <path
            d="M14 26C11 26 9 23 11 20C10 16 14 13 18 15C20 11 28 11 30 15C34 13 38 16 37 20C39 23 37 26 34 26Z"
            fill="#FFFFFF"
            stroke="#8B5CF6"
            strokeWidth="1.5"
          />
          {/* Cloud Face with Winking Eye & Kiss Mouth */}
          <path d="M19 19C20 18 22 18 23 19" stroke="#451A03" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="29" cy="19" rx="1.8" ry="2.2" fill="#451A03" />
          <circle cx="28.5" cy="18" r="0.7" fill="#FFFFFF" />
          <path d="M24 23C25 22 26 22 25 24" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          {/* Flying Kiss Hearts Shower */}
          <path d="M12 32C12 32 9 29 9 27C9 25.5 10.5 24.5 12 25.5C13.5 24.5 15 25.5 15 27C15 29 12 32 12 32Z" fill="#F43F5E" />
          <path d="M24 38C24 38 19 33 19 30C19 28 21 26.5 23 28C25 26.5 27 28 27 30C27 33 24 38 24 38Z" fill="#E11D48" />
          <path d="M36 34C36 34 33 31 33 29C33 27.5 34.5 26.5 36 27.5C37.5 26.5 39 27.5 39 29C39 31 36 34 36 34Z" fill="#FB7185" />
        </svg>
      );

    // 14. Most Admired -> Glamorous Cartoon Fox with Star Glasses & Flashbulbs
    case 'most_admired':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Gold Sparkling Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          {/* Fox Head */}
          <polygon points="12,18 24,34 36,18" fill="#EA580C" />
          <polygon points="12,18 10,9 18,15" fill="#EA580C" />
          <polygon points="12,16 11,11 16,15" fill="#FFFFFF" />
          <polygon points="36,18 38,9 30,15" fill="#EA580C" />
          <polygon points="36,16 37,11 32,15" fill="#FFFFFF" />
          {/* White Fox Cheeks */}
          <polygon points="12,18 24,34 18,25" fill="#FFFFFF" />
          <polygon points="36,18 24,34 30,25" fill="#FFFFFF" />
          <circle cx="24" cy="33" r="2" fill="#0F172A" />
          {/* Diamond Star Sunglasses */}
          <polygon points="18,17 21,23 15,19 22,19 16,23" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
          <polygon points="30,17 33,23 27,19 34,19 28,23" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
          {/* Paparazzi Flash Star */}
          <path d="M38 7L39 10L42 11L39 12L38 15L37 12L34 11L37 10L38 7Z" fill="#F59E0B" />
          <path d="M9 10L10 12L12 13L10 14L9 16L8 14L6 13L8 12L9 10Z" fill="#F59E0B" />
        </svg>
      );

    // 15. Admire Master -> Magical Cartoon Wizard Cat casting Golden Sparkles
    case 'admire_master':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Deep Purple Arcane Badge */}
          <circle cx="24" cy="24" r="22" fill="#F3E8FF" stroke="#7E22CE" strokeWidth="2" />
          {/* Wizard Cat Face */}
          <circle cx="24" cy="27" r="10" fill="#475569" />
          <polygon points="16,20 14,13 20,18" fill="#475569" />
          <polygon points="32,20 34,13 28,18" fill="#475569" />
          {/* Glowing Green Cat Eyes */}
          <ellipse cx="20" cy="26" rx="2.5" ry="3" fill="#4ADE80" />
          <circle cx="20" cy="26" r="1" fill="#0F172A" />
          <ellipse cx="28" cy="26" rx="2.5" ry="3" fill="#4ADE80" />
          <circle cx="28" cy="26" r="1" fill="#0F172A" />
          <polygon points="24,29 23,30.5 25,30.5" fill="#F472B6" />
          {/* Tall Wizard Hat with Stars */}
          <polygon points="14,18 24,4 34,18" fill="#6B21A8" stroke="#FBBF24" strokeWidth="1.2" />
          <ellipse cx="24" cy="18" rx="12" ry="2.5" fill="#581C87" />
          <circle cx="24" cy="11" r="1.5" fill="#FDE047" />
          {/* Magic Wand in Paw */}
          <line x1="32" y1="36" x2="40" y2="24" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M40 24L41 21L43 23L41 24L40 27L39 24L37 23L39 21L40 24Z" fill="#FDE047" />
        </svg>
      );

    // 16. Streak Starter (3-day) -> Cute Spunky Fire Spirit Mascot (Duolingo Flame)
    case 'streak_starter':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Orange Flame Badge */}
          <circle cx="24" cy="24" r="22" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          {/* Flame Body */}
          <path
            d="M24 6C24 12 32 15 34 22C36 28 32 36 24 38C16 36 12 28 14 22C16 15 24 12 24 6Z"
            fill="url(#streakFlameGrad1)"
          />
          {/* Inner Golden Glow */}
          <path
            d="M24 18C24 22 28 24 29 28C30 31 28 35 24 36C20 35 18 31 19 28C20 24 24 22 24 18Z"
            fill="#FEF08A"
          />
          {/* Cute Big Cartoon Eyes */}
          <ellipse cx="20" cy="26" rx="2" ry="2.8" fill="#431407" />
          <circle cx="19.5" cy="25" r="0.8" fill="#FFFFFF" />
          <ellipse cx="28" cy="26" rx="2" ry="2.8" fill="#431407" />
          <circle cx="27.5" cy="25" r="0.8" fill="#FFFFFF" />
          {/* Happy Open Smile */}
          <path d="M21 31C22 34 26 34 27 31" fill="#DC2626" stroke="#431407" strokeWidth="1" />
          {/* 3 Days Badge Pill */}
          <rect x="16" y="36" width="16" height="7" rx="3.5" fill="#EA580C" />
          <text x="24" y="41.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">3 🔥</text>
          <defs>
            <linearGradient id="streakFlameGrad1" x1="24" y1="6" x2="24" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" />
              <stop offset="0.5" stopColor="#F97316" />
              <stop offset="1" stopColor="#DC2626" />
            </linearGradient>
          </defs>
        </svg>
      );

    // 17. Weekly Flame (7-day) -> Cartoon Dragon Cub with Flame Breath
    case 'weekly_flame':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Amber Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          {/* Baby Dragon Head */}
          <ellipse cx="22" cy="24" rx="12" ry="11" fill="#10B981" />
          {/* Horns */}
          <polygon points="16,14 13,8 19,12" fill="#F59E0B" />
          <polygon points="26,13 29,7 29,12" fill="#F59E0B" />
          {/* Snout */}
          <ellipse cx="27" cy="27" rx="6" ry="4.5" fill="#34D399" />
          <circle cx="29" cy="26" r="1" fill="#065F46" />
          <circle cx="31" cy="26" r="1" fill="#065F46" />
          {/* Big Cartoon Eye */}
          <circle cx="18" cy="21" r="4.5" fill="#FFFFFF" />
          <circle cx="19" cy="21" r="2.5" fill="#0F172A" />
          <circle cx="18.5" cy="20" r="0.9" fill="#FFFFFF" />
          {/* Fire Breath with Heart */}
          <path d="M33 27C37 25 43 26 44 29C43 32 37 31 33 29Z" fill="#F97316" />
          <path d="M36 28C39 27 42 27.5 42 29C42 30.5 39 30 36 28Z" fill="#FEF08A" />
          {/* "7" Medal */}
          <circle cx="14" cy="35" r="5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.2" />
          <text x="14" y="37.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">7</text>
        </svg>
      );

    // 18. Monthly Fire (30-day) -> Super Fireball Mascot with Flaming Sunglasses
    case 'monthly_fire':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Red Magma Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          {/* Blazing Flame Mascot */}
          <path
            d="M24 4C28 10 37 14 38 23C39 32 33 40 24 40C15 40 9 32 10 23C11 14 20 10 24 4Z"
            fill="url(#fireGrad30)"
          />
          {/* Cool Black Sunglasses */}
          <polygon points="14,21 22,21 21,26 15,26" fill="#18181B" stroke="#FDE047" strokeWidth="1" />
          <polygon points="26,21 34,21 33,26 27,26" fill="#18181B" stroke="#FDE047" strokeWidth="1" />
          <line x1="22" y1="23" x2="26" y2="23" stroke="#FDE047" strokeWidth="1.5" />
          {/* Smug Cartoon Grin */}
          <path d="M20 31C23 34 27 33 29 30" stroke="#451A03" strokeWidth="1.8" strokeLinecap="round" />
          {/* "30" Golden Flame Emblem */}
          <rect x="14" y="35" width="20" height="7" rx="3.5" fill="#B91C1C" stroke="#FDE047" strokeWidth="1" />
          <text x="24" y="40.5" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontWeight="900" fontFamily="sans-serif">30 DAYS</text>
          <defs>
            <linearGradient id="fireGrad30" x1="24" y1="4" x2="24" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FBBF24" />
              <stop offset="0.4" stopColor="#F97316" />
              <stop offset="1" stopColor="#991B1B" />
            </linearGradient>
          </defs>
        </svg>
      );

    // 19. Unstoppable (100-day) -> Glorious Flaming Phoenix with Crown & Diamond 100
    case 'unstoppable_streak':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Golden Sunburst Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
          {/* Phoenix Wings */}
          <path d="M24 24C14 12 6 15 6 25C6 33 16 35 24 35" fill="#EA580C" />
          <path d="M24 24C34 12 42 15 42 25C42 33 32 35 24 35" fill="#EA580C" />
          {/* Golden Head & Crest */}
          <circle cx="24" cy="20" r="8" fill="#FBBF24" />
          <polygon points="24,8 21,14 27,14" fill="#DC2626" />
          <polygon points="24,18 29,22 24,24" fill="#B45309" />
          {/* Eyes */}
          <circle cx="21" cy="19" r="1.8" fill="#0F172A" />
          <circle cx="20.5" cy="18.5" r="0.7" fill="#FFFFFF" />
          {/* Diamond "100" Crest */}
          <polygon points="24,31 31,36 24,42 17,36" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.2" />
          <text x="24" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="5.5" fontWeight="900" fontFamily="sans-serif">100</text>
        </svg>
      );

    // 20. Profile Perfect -> Cartoon Hamster with Beret Snapping Polaroid Picture
    case 'profile_perfect':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Teal Pastel Badge */}
          <circle cx="24" cy="24" r="22" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          {/* Hamster Head */}
          <ellipse cx="24" cy="25" rx="12" ry="10" fill="#F59E0B" />
          {/* Ears */}
          <circle cx="15" cy="16" r="3.5" fill="#F59E0B" />
          <circle cx="15" cy="16" r="2" fill="#F472B6" />
          <circle cx="33" cy="16" r="3.5" fill="#F59E0B" />
          <circle cx="33" cy="16" r="2" fill="#F472B6" />
          {/* Artist Red Beret */}
          <ellipse cx="22" cy="16" rx="8" ry="4" fill="#EF4444" />
          <circle cx="22" cy="12" r="1.2" fill="#EF4444" />
          {/* Cute Face */}
          <ellipse cx="19" cy="24" rx="1.6" ry="2" fill="#451A03" />
          <ellipse cx="29" cy="24" rx="1.6" ry="2" fill="#451A03" />
          <ellipse cx="24" cy="26" rx="4" ry="3" fill="#FEF3C7" />
          <circle cx="24" cy="25" r="1.2" fill="#451A03" />
          {/* Retro Camera held in paws */}
          <rect x="17" y="28" width="14" height="10" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1" />
          <circle cx="24" cy="33" r="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
          <circle cx="28.5" cy="30" r="1" fill="#FACC15" />
        </svg>
      );

    // 21. New Look -> Stylish Cartoon Peacock / Flamingo checking outfit in mirror
    case 'new_look':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Violet Badge */}
          <circle cx="24" cy="24" r="22" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
          {/* Flamingo Head */}
          <circle cx="22" cy="23" r="9" fill="#F472B6" />
          {/* Curved Neck */}
          <path d="M22 31C22 37 28 38 31 35" stroke="#F472B6" strokeWidth="6" strokeLinecap="round" />
          {/* Big Trendy Sunglasses */}
          <rect x="14" y="20" width="7" height="5" rx="1.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
          <rect x="23" y="20" width="7" height="5" rx="1.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
          <line x1="21" y1="22" x2="23" y2="22" stroke="#38BDF8" strokeWidth="1" />
          {/* Yellow Beak with Black Tip */}
          <path d="M28 24C34 24 35 28 33 30C30 30 28 27 28 24Z" fill="#FDE047" />
          <polygon points="32,27 34,28 33,30" fill="#0F172A" />
          {/* Sparkly Bow Tie */}
          <polygon points="18,34 24,37 18,40" fill="#38BDF8" />
          <polygon points="30,34 24,37 30,40" fill="#38BDF8" />
          <circle cx="24" cy="37" r="1.5" fill="#FDE047" />
        </svg>
      );

    // 22. Frame Collector -> Cartoon Squirrel peering through an ornate golden picture frame
    case 'frame_collector':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Sky Blue Badge */}
          <circle cx="24" cy="24" r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Squirrel Head inside frame */}
          <circle cx="24" cy="24" r="9" fill="#EA580C" />
          <circle cx="16" cy="18" r="3" fill="#EA580C" />
          <circle cx="32" cy="18" r="3" fill="#EA580C" />
          <ellipse cx="20" cy="23" rx="1.8" ry="2.2" fill="#451A03" />
          <ellipse cx="28" cy="23" rx="1.8" ry="2.2" fill="#451A03" />
          <polygon points="24,25.5 22.5,27 25.5,27" fill="#451A03" />
          {/* Ornate Golden Frame Overlay */}
          <rect x="10" y="10" width="28" height="28" rx="4" fill="none" stroke="#FBBF24" strokeWidth="3" />
          {/* Corner Gem Studs */}
          <circle cx="10" cy="10" r="2" fill="#EF4444" />
          <circle cx="38" cy="10" r="2" fill="#EF4444" />
          <circle cx="10" cy="38" r="2" fill="#EF4444" />
          <circle cx="38" cy="38" r="2" fill="#EF4444" />
        </svg>
      );

    // 23. Style Icon -> Fabulous Fashion Cat with Boa & Runway Spotlights
    case 'style_icon':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Magenta Glamour Badge */}
          <circle cx="24" cy="24" r="22" fill="#FDF2F8" stroke="#DB2777" strokeWidth="2" />
          {/* White Cat Head */}
          <circle cx="24" cy="24" r="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <polygon points="16,18 14,11 21,16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <polygon points="16,17 15,13 19,16" fill="#F472B6" />
          <polygon points="32,18 34,11 27,16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <polygon points="32,17 33,13 29,16" fill="#F472B6" />
          {/* Blue Eyes & Whiskers */}
          <ellipse cx="20" cy="23" rx="2" ry="2.5" fill="#38BDF8" />
          <circle cx="19.5" cy="22" r="0.8" fill="#FFFFFF" />
          <ellipse cx="28" cy="23" rx="2" ry="2.5" fill="#38BDF8" />
          <circle cx="27.5" cy="22" r="0.8" fill="#FFFFFF" />
          <polygon points="24,25.5 23,27 25,27" fill="#F43F5E" />
          {/* Pink Feather Boa */}
          <path d="M12 34C16 38 32 38 36 34" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
          {/* Golden Crown Tiara */}
          <polygon points="20,15 22,11 24,14 26,11 28,15" fill="#FBBF24" />
        </svg>
      );

    // 24. Bronze Climber -> Brave Mountain Explorer Mascot with Bronze Pickaxe
    case 'bronze_climber':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Earth Tone Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          {/* Explorer Boy Face */}
          <circle cx="24" cy="25" r="10" fill="#FCD34D" />
          {/* Explorer Pith Helmet */}
          <path d="M12 21C12 13 36 13 36 21Z" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
          <ellipse cx="24" cy="21" rx="14" ry="2" fill="#92400E" />
          {/* Determined Face */}
          <circle cx="20" cy="25" r="1.8" fill="#451A03" />
          <circle cx="28" cy="25" r="1.8" fill="#451A03" />
          <path d="M21 29C23 31 25 31 27 29" stroke="#451A03" strokeWidth="1.5" strokeLinecap="round" />
          {/* Bronze Shield Badge */}
          <polygon points="24,33 30,36 24,43 18,36" fill="#D97706" stroke="#78350F" strokeWidth="1.2" />
          <text x="24" y="39.5" textAnchor="middle" fill="#FFFFFF" fontSize="5.5" fontWeight="900" fontFamily="sans-serif">BRONZE</text>
        </svg>
      );

    // 25. Gold Member -> Golden Retriever Mascot in Shiny Golden Tuxedo
    case 'gold_member':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Gold Radiant Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
          {/* Golden Retriever Head */}
          <ellipse cx="24" cy="24" rx="12" ry="11" fill="#FBBF24" />
          {/* Big Droopy Golden Ears */}
          <ellipse cx="12" cy="23" rx="4" ry="8" fill="#D97706" />
          <ellipse cx="36" cy="23" rx="4" ry="8" fill="#D97706" />
          {/* Snout */}
          <ellipse cx="24" cy="27" rx="5" ry="3.5" fill="#FEF08A" />
          <polygon points="24,25 22,26.5 26,26.5" fill="#451A03" />
          <path d="M24 26.5V29M22 29C23 30.5 25 30.5 26 29" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
          {/* Big Gentle Eyes */}
          <circle cx="19" cy="21" r="2.2" fill="#451A03" />
          <circle cx="18.5" cy="20" r="0.8" fill="#FFFFFF" />
          <circle cx="29" cy="21" r="2.2" fill="#451A03" />
          <circle cx="28.5" cy="20" r="0.8" fill="#FFFFFF" />
          {/* Gold Ingot Trophy */}
          <polygon points="16,36 32,36 34,42 14,42" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
          <text x="24" y="40.5" textAnchor="middle" fill="#78350F" fontSize="5.5" fontWeight="900" fontFamily="sans-serif">GOLD</text>
        </svg>
      );

    // 26. Royal Status -> Royal King Penguin with Velvet Crown & Ermine Cape
    case 'royal_status':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Royal Purple Badge */}
          <circle cx="24" cy="24" r="22" fill="#F3E8FF" stroke="#6B21A8" strokeWidth="2" />
          {/* Penguin Head */}
          <ellipse cx="24" cy="26" rx="12" ry="13" fill="#0F172A" />
          <ellipse cx="24" cy="29" rx="8" ry="9" fill="#FFFFFF" />
          {/* Golden Feather Cheeks */}
          <path d="M14 22C16 18 20 22 18 26" fill="#F59E0B" />
          <path d="M34 22C32 18 28 22 30 26" fill="#F59E0B" />
          {/* Eyes & Orange Beak */}
          <circle cx="20" cy="23" r="1.8" fill="#0F172A" />
          <circle cx="28" cy="23" r="1.8" fill="#0F172A" />
          <polygon points="24,24 21,27 27,27" fill="#F97316" />
          {/* Imperial Velvet Crown */}
          <polygon points="16,14 18,6 24,10 30,6 32,14" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
          <rect x="16" y="14" width="16" height="3" rx="1" fill="#7E22CE" />
          <circle cx="24" cy="8" r="1.5" fill="#EF4444" />
        </svg>
      );

    // 27. Top 50 -> Athletic Wolf Mascot wearing Gold #50 Championship Medal
    case 'top_50':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Indigo Arena Badge */}
          <circle cx="24" cy="24" r="22" fill="#E0E7FF" stroke="#4338CA" strokeWidth="2" />
          {/* Wolf Head */}
          <polygon points="12,18 24,33 36,18" fill="#475569" />
          <polygon points="12,18 11,8 19,15" fill="#475569" />
          <polygon points="13,16 12,11 17,15" fill="#94A3B8" />
          <polygon points="36,18 37,8 29,15" fill="#475569" />
          <polygon points="35,16 36,11 31,15" fill="#94A3B8" />
          {/* White Snout */}
          <polygon points="12,18 24,33 18,24" fill="#F8FAFC" />
          <polygon points="36,18 24,33 30,24" fill="#F8FAFC" />
          <circle cx="24" cy="32" r="2" fill="#0F172A" />
          {/* Fierce Gold Eyes */}
          <polygon points="17,19 22,21 19,23" fill="#FBBF24" />
          <polygon points="31,19 26,21 29,23" fill="#FBBF24" />
          {/* #50 Championship Ribbon */}
          <circle cx="24" cy="38" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
          <text x="24" y="40.5" textAnchor="middle" fill="#78350F" fontSize="6" fontWeight="900" fontFamily="sans-serif">#50</text>
        </svg>
      );

    // 28. Podium -> Champion Golden Bear Mascot Lifting Huge Gold Cup on #1 Step
    case 'podium':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
          {/* Radiant Sunburst Badge */}
          <circle cx="24" cy="24" r="22" fill="#FEF08A" stroke="#EAB308" strokeWidth="2" />
          {/* Champion Mascot */}
          <circle cx="24" cy="24" r="10" fill="#92400E" />
          <circle cx="16" cy="17" r="3.5" fill="#92400E" />
          <circle cx="16" cy="17" r="2" fill="#FDE68A" />
          <circle cx="32" cy="17" r="3.5" fill="#92400E" />
          <circle cx="32" cy="17" r="2" fill="#FDE68A" />
          {/* Happy Face */}
          <ellipse cx="20" cy="23" rx="1.6" ry="2" fill="#451A03" />
          <ellipse cx="28" cy="23" rx="1.6" ry="2" fill="#451A03" />
          <ellipse cx="24" cy="26" rx="4" ry="2.8" fill="#FDE68A" />
          <polygon points="24,24.5 22.5,26 25.5,26" fill="#451A03" />
          <path d="M22 27C23 28.5 25 28.5 26 27" stroke="#451A03" strokeWidth="1.2" strokeLinecap="round" />
          {/* Golden Trophy Lifted Overhead */}
          <path d="M18 6H30V12C30 15 27 17 24 17C21 17 18 15 18 12V6Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
          <path d="M15 8H18V11H15C14 11 13 10 13 9.5C13 9 14 8 15 8Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.8" />
          <path d="M33 8H30V11H33C34 11 35 10 35 9.5C35 9 34 8 33 8Z" fill="#F59E0B" stroke="#B45309" strokeWidth="0.8" />
          <rect x="21" y="17" width="6" height="3" fill="#B45309" />
          {/* #1 Star on Trophy */}
          <path d="M24 8.5L25 10.5L27 10.8L25.5 12L26 14L24 13L22 14L22.5 12L21 10.8L23 10.5L24 8.5Z" fill="#FFFFFF" />
        </svg>
      );
  }
}
