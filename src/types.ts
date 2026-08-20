export type Gender = 'Boy' | 'Girl' | 'Non-binary';

export interface User {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  avatar: string;
  level: number;
  xp: number;
  maxXp: number;
  hearts: number; // Spendable for gifts and room interactions
  moneyPoints: number; // Spendable for arcade features
  kissPoints: number; // Statistic
  emotionPoints: number; // Statistic
  admire: number; // Statistic
  league: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'VIP';
  rank: number;
  telegramId?: string;
  telegramUsername?: string;
  referralCode: string;
  referredBy?: string;
  referralCount: number;
  streakDays: number; // Daily opening streak (1-7)
  lastClaimTimestamp: number; // Timestamp of last daily opening claim
  storeHeartClaimTimestamp?: number; // Last daily free store heart claim
  isChannelJoined: boolean;
  inventory: string[]; // Gift IDs owned/received
  relationships: string[]; // Partner/crush user IDs
  guests: { userId: string; name: string; avatar: string; timestamp: number }[];
  preferredLanguage?: string; // Language setting e.g. 'en', 'ru', 'ar', 'tr', 'uz', 'am', 'ko', 'fr', 'es', 'pt', 'de', 'it', 'hi', 'zh', 'ja'
  isHost?: boolean;
  equippedFrame?: string; // Profile frame ID
  unlockedFrames?: string[]; // Array of purchased frame IDs
  readStatusEnabled?: boolean; // TikTok Read Status setting (default: true)
}

export interface RoomPlayer {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  avatar: string;
  level: number;
  league: string;
  kissPoints: number;
  emotionPoints: number;
  admire: number;
  seatIndex: number;
  isOnline: boolean;
  currentEmotion?: string; // Emoji/gesture currently playing
  emotionExpiry?: number;
  isHost?: boolean;
  equippedFrame?: string; // Profile frame ID e.g. 'gold_royalty', 'neon_cyber'
  badgeNumber?: number; // e.g., 36, 1, 23, 53
  frameStyle?: 'chain' | 'cyan-electric' | 'pink-rose' | 'gold-border' | 'normal' | 'gold_royalty' | 'neon_cyber' | 'flirt_flame' | 'vip_emerald' | string;
  decorationSticker?: 'teddy' | 'antlers' | 'crown' | 'fire';
  customLabel?: string; // e.g., "OBERON, 20", "TABAHI, 78"
}

export interface Gift {
  id: string;
  name: string;
  icon: string;
  heartCost: number;
  minLevel: number;
  is18Plus?: boolean;
  animationType: 'rose' | 'coffee' | 'cake' | 'teddy' | 'diamond' | 'headphones' | 'kiss' | 'phone' | 'lingerie' | 'champagne';
  description: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderGender: Gender;
  senderAvatar: string;
  text: string;
  originalText?: string;
  originalLanguage?: string;
  translations?: Record<string, string>; // targetLanguage -> translated text
  timestamp: number;
  type: 'chat' | 'gift' | 'kiss' | 'kick' | 'emotion' | 'system';
  giftInfo?: {
    giftName: string;
    giftIcon: string;
    recipientName: string;
  };
}

export interface Room {
  id: string;
  name: string;
  maxPlayers: number;
  players: RoomPlayer[];
  chatMessages: ChatMessage[];
}

export interface PrivateMessage {
  id: string;
  senderId: string;
  recipientId: string;
  text: string;
  timestamp: number;
  status: 'sent' | 'delivered' | 'read';
  reactions?: Record<string, string>; // userId -> emoji reaction
  translation?: string;
  translatedToLang?: string;
  replyTo?: {
    id: string;
    text: string;
    senderName: string;
  };
  isSaved?: boolean;
}

export interface PrivateConversation {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerAvatar: string;
  partnerAge: number;
  partnerGender: Gender;
  partnerLevel: number;
  streakDays: number;
  hasFireStreak?: boolean;
  statusText?: string;
  lastActive: string;
  isOnline: boolean;
  unreadCount: number;
  messages: PrivateMessage[];
  partnerReadStatusEnabled?: boolean; // TikTok Read Status setting for partner (default: true)
  isBlockedByMe?: boolean;
  isBlockedByPartner?: boolean;
}

export interface StorePackage {
  id: string;
  type: 'hearts' | 'money';
  starsCost: number;
  amount: number;
  bonusText?: string;
  popular?: boolean;
}

export interface KissRequest {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderGender: Gender;
  recipientId: string;
  recipientName: string;
  recipientAvatar: string;
  recipientGender: Gender;
  expiresAt: number;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
}

export type ActiveTab = 'game' | 'messages' | 'story' | 'account';

export interface StoryChoice {
  id: string;
  text: string;
  nextSceneId: string;
  requiredLevel?: number;
  statBoost?: {
    affection?: number;
    boldness?: number;
    charm?: number;
  };
  statLabel?: string; // e.g. "+2 Romance ❤️", "+2 Bold 🔥"
  flagSet?: string;
  rewards?: {
    hearts?: number;
    xp?: number;
  };
}

export interface StoryDialogue {
  id: string;
  speaker: string;
  speakerAvatar?: string;
  speakerRole?: string;
  side?: 'left' | 'right' | 'center';
  expression?: 'happy' | 'flirty' | 'blush' | 'surprised' | 'dramatic' | 'cool' | 'wink' | 'angry';
  text: string;
  audioCue?: 'kiss' | 'cheer' | 'jackpot' | 'gift' | 'message';
}

export interface StoryEndingRewards {
  xp: number;
  hearts: number;
  moneyPoints: number;
  badgeId?: string;
  badgeName?: string;
  frameId?: string;
  frameName?: string;
  emotionReward?: string;
}

export interface StoryScene {
  id: string;
  bgImage: string;
  bgTitle?: string;
  dialogues: StoryDialogue[];
  choices?: StoryChoice[];
  isEnding?: boolean;
  endingTitle?: string;
  endingGrade?: 'S' | 'A' | 'B' | 'Special' | 'Secret';
  endingBadge?: string;
  endingDescription?: string;
  endingRewards?: StoryEndingRewards;
}

export interface StoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  summary: string;
  requiredLevel: number;
  initialSceneId: string;
  scenes: Record<string, StoryScene>;
  rewards: {
    xp: number;
    hearts: number;
    moneyPoints: number;
    exclusiveReward?: string;
  };
}

export interface Story {
  id: string;
  title: string;
  tagline: string;
  coverImage: string;
  genre: 'Romance' | 'Tokyo Neon' | 'Rooftop Flirt' | 'Subway Mystery' | 'VIP Party' | 'Summer Crush';
  genreColor: string;
  difficulty: 'Casual' | 'Steamy' | 'Adventurous' | 'Dramatic';
  rating: string;
  description: string;
  requiredLevel: number;
  chapters: StoryChapter[];
  totalEndings: number;
  featuredBadge?: string;
}

export interface StoryProgress {
  storyId: string;
  completedChapters: string[];
  currentChapterId: string;
  currentSceneId?: string;
  unlockedEndings: string[];
  relationshipStats: {
    affection: number;
    boldness: number;
    charm: number;
  };
  flags: string[];
  lastPlayedTimestamp: number;
}
