export type FrameCategory = 'all' | 'popular' | 'animated' | 'seasonal' | 'basic';

export interface ProfileFrame {
  id: string;
  name: string;
  price: number; // in Hearts
  icon?: string;
  description: string;
  category: 'popular' | 'animated' | 'seasonal' | 'basic';
  isAnimated?: boolean;
  animClass?: string;
  rarity?: 'Standard' | 'Rare' | 'Epic' | 'Legendary';
  gradient?: string;
  shadow?: string;
  badge?: string;
  badgePosition?: string;
  isLockedTier?: boolean;
  tierRequirement?: string;
}

export const PROFILE_FRAME_CATEGORIES: { id: FrameCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Sets', icon: '✨' },
  { id: 'popular', label: 'Season Set', icon: '🔥' },
  { id: 'animated', label: 'Animated', icon: '⚡' },
  { id: 'seasonal', label: 'Prestige', icon: '👑' },
  { id: 'basic', label: 'Arcade', icon: '🎮' },
];

export const PROFILE_FRAMES: ProfileFrame[] = [
  // 1. Cyber Wings / Heart Wing
  {
    id: 'cyber_wings',
    name: 'Cyber Heart',
    price: 500,
    description: 'Electric cyber wings with pulsing heart monitor and ruby crystal.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-neon',
    rarity: 'Epic',
  },
  // 2. Casino Roulette
  {
    id: 'casino_roulette',
    name: 'Vegas Roulette',
    price: 500,
    description: 'High roller casino roulette wheel with gold rim and lucky chips.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 3. Poker Spades
  {
    id: 'poker_spades',
    name: 'Poker Royal',
    price: 500,
    description: 'Royal flush playing cards border with aces of spades and hearts.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 4. Mystic Night
  {
    id: 'mystic_night',
    name: 'Midnight Moon',
    price: 500,
    description: 'Celestial sapphire night sky with golden crescent moon and stars.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-frost',
    rarity: 'Epic',
  },
  // 5. Sun Swirl
  {
    id: 'sun_swirl',
    name: 'Solar Sunrise',
    price: 500,
    description: 'Golden radiant sun spiral framed by fluffy sky clouds.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Epic',
  },
  // 6. Neon Stage
  {
    id: 'neon_stage',
    name: 'Disco Starlight',
    price: 500,
    description: 'Vibrant neon purple disco dancefloor with musical rhythm notes.',
    category: 'animated',
    isAnimated: true,
    animClass: 'frame-anim-rainbow',
    rarity: 'Epic',
  },
  // 7. Heavy Metal (Iconic Rock Guitar & Chains - Equipped on OBERON)
  {
    id: 'heavy_metal',
    name: 'Rock Heavy Metal',
    price: 500,
    description: 'Steel motorcycle chains, lightning bolts, red flying-V guitars and flame!',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-fire',
    rarity: 'Legendary',
  },
  // 8. Candy Swirl
  {
    id: 'candy_swirl',
    name: 'Sugar Lollipop',
    price: 500,
    description: 'Sweet yellow and pink candy cane rope with swirl lollipop.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-heartbeat',
    rarity: 'Rare',
  },
  // 9. Peppermint Ribbon
  {
    id: 'peppermint_ribbon',
    name: 'Peppermint Ribbon',
    price: 500,
    description: 'Red and white striped holiday peppermint ribbon with marshmallows.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-heartbeat',
    rarity: 'Rare',
  },
  // 10. Jungle Vines
  {
    id: 'jungle_vines',
    name: 'Amazon Vines',
    price: 500,
    description: 'Lush tropical rainforest vines and blooming emerald lotus.',
    category: 'basic',
    isAnimated: true,
    animClass: 'frame-anim-neon',
    rarity: 'Rare',
  },
  // 11. Palace Oasis
  {
    id: 'palace_oasis',
    name: 'Sultan Palace',
    price: 500,
    description: 'Teal architectural minarets and polished golden palace dome.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 12. Violet Crystal
  {
    id: 'violet_crystal',
    name: 'Royal Amethyst',
    price: 500,
    description: 'Gothic faceted royal amethyst gemstones and mystic purple sheen.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-glitch',
    rarity: 'Legendary',
  },
  // 13. Cyber Hex
  {
    id: 'cyber_hex',
    name: 'Cyber Delta',
    price: 500,
    description: 'Futuristic cyan cybernetic circuit frame with pulsing core.',
    category: 'animated',
    isAnimated: true,
    animClass: 'frame-anim-neon',
    rarity: 'Epic',
  },
  // 14. Pharaoh Wings
  {
    id: 'pharaoh_wings',
    name: 'Pharaoh Scarab',
    price: 500,
    description: 'Ancient Egyptian winged gold crown adorned with royal lapis.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 15. Ruby Cross
  {
    id: 'ruby_cross',
    name: 'Imperial Ruby',
    price: 500,
    description: 'Pure 24K gold sunburst medallion centered with 4 ruby petals.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 16. Baroque Shell
  {
    id: 'baroque_shell',
    name: 'Golden Scallop',
    price: 500,
    description: 'Ornate gilded ocean shell with lustrous golden pearl.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 17. Crimson Gladiator
  {
    id: 'crimson_gladiator',
    name: 'Gladiator Crest',
    price: 500,
    description: 'Spiked crimson gladiator warrior shield with ruby hexagon core.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-fire',
    rarity: 'Legendary',
  },
  // 18. Frozen Crystal
  {
    id: 'frozen_crystal',
    name: 'Glacier Star',
    price: 500,
    description: 'Sub-zero frozen ice glacier shards with glowing frost star.',
    category: 'animated',
    isAnimated: true,
    animClass: 'frame-anim-frost',
    rarity: 'Epic',
  },
  // 19. Magma Crown
  {
    id: 'magma_crown',
    name: 'Obsidian Magma',
    price: 500,
    description: 'Black volcanic rock forged with blazing molten magma crown.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-fire',
    rarity: 'Legendary',
  },
  // 20. Angelic Wings
  {
    id: 'angelic_wings',
    name: 'Seraphim Wings',
    price: 500,
    description: 'Heavenly golden wings, white feathers, and glowing starlight halo.',
    category: 'seasonal',
    isAnimated: true,
    animClass: 'frame-anim-gold',
    rarity: 'Legendary',
  },
  // 21. Gothic Dark Knight
  {
    id: 'gothic_dark_knight',
    name: 'Dark Onyx Knight',
    price: 500,
    description: 'Dark forged steel armor, dragon wings, and glowing blood ruby.',
    category: 'popular',
    isAnimated: true,
    animClass: 'frame-anim-fire',
    rarity: 'Legendary',
  },
  // 22. Locked Tier 1 (Pyramid)
  {
    id: 'locked_pyramid',
    name: 'Season Elite Tier',
    price: 0,
    description: 'Reach Level 25 in Table Lounges to unlock this exclusive frame.',
    category: 'basic',
    isLockedTier: true,
    tierRequirement: 'Lvl 25',
  },
  // 23. Locked Tier 2 (Diamond)
  {
    id: 'locked_diamond',
    name: 'Master Diamond Tier',
    price: 0,
    description: 'Reach VIP League rank to unlock this diamond cosmetic frame.',
    category: 'basic',
    isLockedTier: true,
    tierRequirement: 'VIP League',
  },
];
