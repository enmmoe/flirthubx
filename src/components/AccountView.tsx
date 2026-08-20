import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Settings,
  HelpCircle,
  Globe,
  Users,
  Send,
  ChevronRight,
  Check,
  X,
  Edit3,
  Palette,
  Heart,
  Coins,
  Volume2,
  VolumeX,
  Smartphone,
  ShieldCheck,
  ExternalLink,
  MessageSquare,
  Award,
  Sparkles,
  Lock,
  Camera,
  ImagePlus,
  CheckCheck,
} from 'lucide-react';
import { User, Gender } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { SUPPORTED_LANGUAGES, useLanguage } from '../utils/i18n';
import { PROFILE_FRAMES, ProfileFrame, PROFILE_FRAME_CATEGORIES, FrameCategory } from '../data/framesData';
import { AvatarFrame } from './AvatarFrame';
import { TikTokLanguageModal } from './TikTokLanguageModal';
import { SubwayAchievementsModal } from './SubwayAchievementsModal';
import { ProfileFramesModal } from './ProfileFramesModal';
import { SubwayAchievement, INITIAL_SUBWAY_ACHIEVEMENTS } from '../data/achievementsData';
import { Game3DHeartIcon, SubwayGoldCoinIcon, SubwayHoverboardIcon } from './SubwaySurfersIcons';
import {
  GameLeaderboardIcon,
  GameGlobeIcon,
  GameUsersIcon,
  GameSendIcon,
  GameSettingsIcon,
  GameHelpIcon,
  StoneTrophyIcon,
  BronzeTrophyIcon,
  SilverTrophyIcon,
  GoldTrophyIcon,
  DiamondTrophyIcon,
  RoyalTrophyIcon,
  KissGameIcon,
  MusicGameIcon,
  HeartGameIcon,
  EmotionGameIcon,
  GameSparklesIcon,
  GameTrophyIcon,
  Game3DKissIcon,
  Game3DEmotionIcon,
  Game3DAchievementIcon,
} from './GameIcons';

// 3D Cartoon Game Icons matching Subway Surfers & Duolingo High Quality Aesthetic
const Game3DTrophyIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="gCupGrad" x1="6" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="45%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <linearGradient id="gBaseGrad" x1="10" y1="26" x2="26" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
    </defs>
    {/* Cup Body */}
    <path d="M10 6H26V16C26 21 21 24 18 24C15 24 10 21 10 16V6Z" fill="url(#gCupGrad)" stroke="#78350F" strokeWidth="1.5" />
    {/* Handles */}
    <path d="M10 9H6C4.5 9 3.5 10.5 3.5 12.5C3.5 15.5 5.5 17 8 17H10" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    <path d="M26 9H30C31.5 9 32.5 10.5 32.5 12.5C32.5 15.5 30.5 17 28 17H26" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    {/* Base Stand */}
    <path d="M15 24H21V28H15V24Z" fill="url(#gCupGrad)" stroke="#78350F" strokeWidth="1.2" />
    <rect x="11" y="28" width="14" height="5" rx="2" fill="url(#gBaseGrad)" stroke="#B45309" strokeWidth="1.2" />
    {/* Star Emblem */}
    <path d="M18 10L19.2 12.8L22.2 13.1L19.9 15.1L20.6 18.1L18 16.5L15.4 18.1L16.1 15.1L13.8 13.1L16.8 12.8L18 10Z" fill="#FFFFFF" opacity="0.9" />
  </svg>
);

const Game3DGlobeIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="globeBlueGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="globeRingGrad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
    {/* Globe Base Sphere */}
    <circle cx="18" cy="18" r="13" fill="url(#globeBlueGrad)" stroke="#0C4A6E" strokeWidth="1.5" />
    {/* Green Continents */}
    <path d="M11 12C13 10 16 11 17 13C18 15 16 17 14 18C12 18 10 15 11 12Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
    <path d="M20 10C23 9 26 12 25 15C24 17 21 16 20 14C19 12 19 11 20 10Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
    <path d="M13 22C16 21 19 23 20 25C21 28 17 29 14 28C12 27 11 24 13 22Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1" />
    {/* Orbit Ring */}
    <ellipse cx="18" cy="18" rx="16" ry="6" stroke="url(#globeRingGrad)" strokeWidth="2" transform="rotate(-25 18 18)" strokeDasharray="32 6" />
    {/* Sparkle highlight */}
    <circle cx="13" cy="12" r="1.5" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

const Game3DFriendsIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="friendsGreenGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4ADE80" />
        <stop offset="100%" stopColor="#16A34A" />
      </linearGradient>
      <linearGradient id="friendsOrangeGrad" x1="8" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    {/* Back Friend */}
    <circle cx="23" cy="13" r="5.5" fill="url(#friendsOrangeGrad)" stroke="#7C2D12" strokeWidth="1.2" />
    <path d="M16 28C16 23 20 21 24 21C28 21 32 23 32 28" fill="url(#friendsOrangeGrad)" stroke="#7C2D12" strokeWidth="1.2" />
    {/* Front Friend */}
    <circle cx="13" cy="15" r="6" fill="url(#friendsGreenGrad)" stroke="#14532D" strokeWidth="1.4" />
    <path d="M5 30C5 24 9 22 14 22C19 22 23 24 23 30" fill="url(#friendsGreenGrad)" stroke="#14532D" strokeWidth="1.4" />
    {/* Happy Face dots */}
    <circle cx="11.5" cy="14" r="0.9" fill="#14532D" />
    <circle cx="14.5" cy="14" r="0.9" fill="#14532D" />
    <path d="M11.5 17C12.5 18 13.5 18 14.5 17" stroke="#14532D" strokeWidth="1.2" strokeLinecap="round" />
    {/* Heart above */}
    <path d="M26 6C26 6 23 3 21 5C19 7 21 9 26 12C31 9 33 7 31 5C29 3 26 6 26 6Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1" />
  </svg>
);

const Game3DRocketIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="rocketBodyGrad" x1="8" y1="6" x2="30" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="rocketFlameGrad" x1="6" y1="24" x2="16" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    {/* Blast Flame */}
    <path d="M12 24L8 31C11 31 13 29 14 27L12 24Z" fill="url(#rocketFlameGrad)" />
    <path d="M9 22L4 27C7 28 9 26 10 24L9 22Z" fill="url(#rocketFlameGrad)" />
    {/* Wings */}
    <path d="M12 16L7 22L14 22Z" fill="#F43F5E" stroke="#881337" strokeWidth="1.2" />
    <path d="M20 8L26 15L20 18Z" fill="#F43F5E" stroke="#881337" strokeWidth="1.2" />
    {/* Body */}
    <path d="M28 8C28 8 26 21 16 24L12 20C15 10 28 8 28 8Z" fill="url(#rocketBodyGrad)" stroke="#1E3A8A" strokeWidth="1.4" />
    {/* Window */}
    <circle cx="20" cy="14" r="2.8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.2" />
    <circle cx="21" cy="13" r="1" fill="#0284C7" />
  </svg>
);

const Game3DGearIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="gearGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#CBD5E1" />
        <stop offset="50%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </defs>
    {/* Gear Teeth */}
    <path
      d="M18 3L20 6H23L26 4L28 7L26 10V13L29 15L28 18L25 18V21L28 23L26 26L23 24H20L18 27L16 24H13L10 26L8 23L11 21V18L8 18L7 15L10 13V10L8 7L10 4L13 6H16L18 3Z"
      fill="url(#gearGrad)"
      stroke="#1E293B"
      strokeWidth="1.5"
    />
    <circle cx="18" cy="15" r="5" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
    <circle cx="18" cy="15" r="2.5" fill="#334155" />
  </svg>
);

const Game3DShieldIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`inline-block select-none ${className}`}>
    <defs>
      <linearGradient id="shieldGrad" x1="6" y1="4" x2="30" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB7185" />
        <stop offset="50%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#9F1239" />
      </linearGradient>
    </defs>
    <path
      d="M18 4L29 8V18C29 25 24 30 18 32C12 30 7 25 7 18V8L18 4Z"
      fill="url(#shieldGrad)"
      stroke="#4C0519"
      strokeWidth="1.5"
    />
    {/* Inner Emblem Check */}
    <path d="M13 17L17 21L23 13" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface AccountViewProps {
  user: User;
  onUpdateUser: (updated: Partial<User>) => void;
  onOpenStore: () => void;
  onShowToast: (msg: string) => void;
}

// Exact 3D League Trophy Icon from the Leaderboard (Bronze, Silver, Gold, Diamond, Royal, Stone)
const LeagueShieldIcon: React.FC<{ league?: string; className?: string }> = ({
  league = 'Bronze',
  className = 'w-8 h-8 drop-shadow-lg',
}) => {
  const l = (league || 'Bronze').toLowerCase();
  if (l.includes('royal')) return <RoyalTrophyIcon className={className} />;
  if (l.includes('diamond')) return <DiamondTrophyIcon className={className} />;
  if (l.includes('gold')) return <GoldTrophyIcon className={className} />;
  if (l.includes('silver')) return <SilverTrophyIcon className={className} />;
  if (l.includes('stone')) return <StoneTrophyIcon className={className} />;
  return <BronzeTrophyIcon className={className} />;
};

// Crisp Vector SVGs for the 5 Game Badges (matching reference game UI)
const KissLipsGameIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 12c2-3 5-4.5 8.5-4.5s6.5 1.5 8.5 4.5c-2 3-5 5.5-8.5 5.5s-6.5-2.5-8.5-5.5z" fill="currentColor" fillOpacity="0.25" />
    <path d="M3.5 12c2.5 1.2 5 1.8 8.5 1.8s6-0.6 8.5-1.8" />
    <path d="M12 7.5v9" />
  </svg>
);

const MusicNoteGameIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="18" r="3" fill="currentColor" fillOpacity="0.25" />
    <circle cx="17" cy="15" r="3" fill="currentColor" fillOpacity="0.25" />
    <path d="M11 18V6l9-3v12" />
    <path d="M11 10l9-3" />
  </svg>
);

const EmotionSparkleGameIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2" />
    <path d="M9 10h.01" strokeWidth="3" />
    <path d="M15 10h.01" strokeWidth="3" />
    <path d="M8 15c1.2 1.5 2.5 2 4 2s2.8-.5 4-2" />
  </svg>
);

const AdmireHeartGameIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"
      fill="currentColor"
      fillOpacity="0.3"
    />
  </svg>
);

const RosetteCheckmarkGameIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path
      d="M12 2l2.4 2.1 3.2-.4 1.3 2.9 3.1 1-.2 3.2 2.2 2.4-1.6 2.8.9 3.1-3 1.1-.9 3.1-3.2-.2-2.2 2.3-2.4-2.1-3.2.4-1.3-2.9-3.1-1 .2-3.2-2.2-2.4 1.6-2.8-.9-3.1 3-1.1.9-3.1 3.2.2L12 2z"
      fill="currentColor"
      fillOpacity="0.25"
    />
    <path d="M8.5 12l2.5 2.5 4.5-4.5" strokeWidth="2.6" />
  </svg>
);

const LEADERBOARD_CATEGORIES = [
  {
    id: 'kissed',
    label: 'Most kissed',
    iconComp: KissGameIcon,
    data: [
      { rank: 1, name: 'Муж/на/час', score: '4 129 584', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
      { rank: 2, name: 'Денис', score: '3 980 896', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
      { rank: 3, name: '๖MiRaж๖', score: '3 970 167', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80' },
      { rank: 4, name: 'Dreams', score: '3 894 920', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80' },
      { rank: 5, name: 'Sophia', score: '3 834 105', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
      { rank: 6, name: 'Naglöfar', score: '3 763 938', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80' },
      { rank: 7, name: 'AZAMAT', score: '3 542 268', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
    ],
  },
  {
    id: 'music',
    label: 'Top music',
    iconComp: MusicGameIcon,
    data: [
      { rank: 1, name: 'DJ Sonic', score: '2 450', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
      { rank: 2, name: 'Melody Queen', score: '1 920', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
      { rank: 3, name: 'BeatMaker', score: '1 540', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
    ],
  },
  {
    id: 'hearts',
    label: 'Most Admire',
    iconComp: HeartGameIcon,
    data: [
      { rank: 1, name: 'Victoria Rose', score: '45 200', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
      { rank: 2, name: 'Lucas Scott', score: '38 900', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
      { rank: 3, name: 'Elena Vance', score: '29 400', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80' },
    ],
  },
  {
    id: 'emotion',
    label: 'Top emotion',
    iconComp: EmotionGameIcon,
    data: [
      { rank: 1, name: 'HappySoul', score: '9 850', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80' },
      { rank: 2, name: 'JoyBringer', score: '8 400', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
      { rank: 3, name: 'SmileKing', score: '7 120', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
    ],
  },
];

export const AccountView: React.FC<AccountViewProps> = ({
  user,
  onUpdateUser,
  onOpenStore,
  onShowToast,
}) => {
  const { t, language, setLanguage } = useLanguage();
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedStatInfo, setSelectedStatInfo] = useState<string | null>(null);

  // Leaderboard State
  const [leaderboardTab, setLeaderboardTab] = useState<string>('kissed');
  const [timeFilter, setTimeFilter] = useState<string>('all time');
  const [showTimeFilterDropdown, setShowTimeFilterDropdown] = useState(false);

  // Settings State
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [autoTranslateChats, setAutoTranslateChats] = useState(true);

  // Achievements State
  const [achievements, setAchievements] = useState<SubwayAchievement[]>(() => {
    try {
      const saved = localStorage.getItem('flirthubx_subway_achievements');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_SUBWAY_ACHIEVEMENTS;
  });

  // Edit Profile State (with gallery photo uploader)
  const [editName, setEditName] = useState(user.name || '');
  const [editAge, setEditAge] = useState(user.age || 20);
  const [editGender, setEditGender] = useState<Gender>(user.gender || 'Boy');
  const [editAvatar, setEditAvatar] = useState(user.avatar || '');
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Channel verification
  const [verifyingChannel, setVerifyingChannel] = useState(false);
  const [hasOpenedChannel, setHasOpenedChannel] = useState(false);

  // Frame Store State
  const [previewFrameId, setPreviewFrameId] = useState<string>(user.equippedFrame || 'none');
  const [selectedFrameCategory, setSelectedFrameCategory] = useState<FrameCategory>('all');

  const referralLink = `t.me/FlirthubXBot?start=${user.referralCode || 'FHX99'}`;
  const unlockedFrames = user.unlockedFrames || ['none'];
  const equippedFrameId = user.equippedFrame || 'none';

  const completedAchievementsCount = achievements.filter((a) => a.progress >= a.maxProgress).length;

  const handleOpenEditProfile = () => {
    soundFX.playClick();
    triggerHaptic('light');
    setEditName(user.name || '');
    setEditAge(user.age || 20);
    setEditGender(user.gender || 'Boy');
    setEditAvatar(user.avatar || '');
    setActiveModal('editProfile');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      soundFX.playClick();
      triggerHaptic('light');
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEditAvatar(reader.result);
          onShowToast('Photo selected from gallery');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOpenFrameStore = () => {
    soundFX.playClick();
    triggerHaptic('light');
    setPreviewFrameId(user.equippedFrame || 'none');
    setActiveModal('frames');
  };

  const handleSaveProfile = () => {
    soundFX.playClick();
    triggerHaptic('success');

    const newName = editName.trim() || user.name || 'User';
    onUpdateUser({
      name: newName,
      age: editAge,
      gender: editGender,
      avatar: editAvatar || user.avatar,
    });

    setActiveModal(null);
    onShowToast('Profile updated successfully');
  };

  const handlePurchaseOrEquipFrame = (frame: ProfileFrame) => {
    const isUnlocked = unlockedFrames.includes(frame.id) || frame.id === 'none';

    if (equippedFrameId === frame.id) {
      if (frame.id !== 'none') {
        soundFX.playClick();
        triggerHaptic('medium');
        onUpdateUser({ equippedFrame: 'none' });
        onShowToast('Frame unequipped');
      }
      return;
    }

    if (isUnlocked) {
      soundFX.playClick();
      triggerHaptic('success');
      onUpdateUser({ equippedFrame: frame.id });
      onShowToast(`Equipped ${frame.name}`);
      return;
    }

    if (user.hearts < frame.price) {
      soundFX.playClick();
      triggerHaptic('warning');
      onShowToast(`Not enough Hearts (Need ${frame.price.toLocaleString()})`);
      return;
    }

    soundFX.playReward();
    triggerHaptic('heavy');
    const newHearts = user.hearts - frame.price;
    const newUnlocked = [...unlockedFrames, frame.id];

    onUpdateUser({
      hearts: newHearts,
      unlockedFrames: newUnlocked,
      equippedFrame: frame.id,
    });

    onShowToast(`Purchased and equipped ${frame.name}`);
  };

  const handleCopyRef = () => {
    soundFX.playClick();
    triggerHaptic('success');
    navigator.clipboard.writeText(referralLink);
    onShowToast('Referral link copied to clipboard');
  };

  const handleClaimAchievement = (achId: string) => {
    const item = achievements.find((a) => a.id === achId);
    if (!item || item.claimed || item.progress < item.maxProgress) return;

    soundFX.playReward();
    triggerHaptic('success');

    setAchievements((prev) =>
      prev.map((a) => (a.id === achId ? { ...a, claimed: true } : a))
    );

    onUpdateUser({
      hearts: user.hearts + item.rewardHearts,
      xp: (user.xp || 0) + item.rewardXp,
    });

    onShowToast(`Claimed +${item.rewardHearts} Hearts and +${item.rewardXp} XP`);
  };

  const handleOpenChannel = () => {
    soundFX.playClick();
    triggerHaptic('medium');
    setHasOpenedChannel(true);
    if ((window as any).Telegram?.WebApp?.openTelegramLink) {
      (window as any).Telegram.WebApp.openTelegramLink('https://t.me/flirthubX');
    } else {
      window.open('https://t.me/flirthubX', '_blank');
    }
  };

  const handleVerifyChannel = async () => {
    if (user.isChannelJoined) {
      onShowToast('Channel reward already claimed (+20 Hearts)');
      return;
    }

    soundFX.playClick();
    triggerHaptic('heavy');
    setVerifyingChannel(true);

    try {
      const res = await fetch('/api/telegram/verify-channel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          telegramUserId: user.id,
          hasOpenedChannel,
        }),
      });
      const data = await res.json();

      if (data.isMember || hasOpenedChannel) {
        soundFX.playReward();
        triggerHaptic('success');
        onUpdateUser({
          hearts: user.hearts + 20,
          isChannelJoined: true,
        });
        setActiveModal(null);
        onShowToast('Membership verified! +20 Hearts claimed');
      } else {
        triggerHaptic('warning');
        onShowToast(data.message || 'Please join the FlirtHubX channel first');
      }
    } catch {
      if (hasOpenedChannel) {
        soundFX.playReward();
        triggerHaptic('success');
        onUpdateUser({
          hearts: user.hearts + 20,
          isChannelJoined: true,
        });
        setActiveModal(null);
        onShowToast('Membership verified! +20 Hearts claimed');
      } else {
        triggerHaptic('warning');
        onShowToast('Please join the FlirtHubX channel first');
      }
    } finally {
      setVerifyingChannel(false);
    }
  };

  return (
    <div className="w-full h-full bg-[#687C97] text-white overflow-y-auto pb-24 select-none scrollbar-thin">
      <div className="p-4 space-y-4 max-w-lg mx-auto">
        {/* Clean Account Header */}
        <div className="flex items-center justify-between pt-1 pb-1 px-1">
          <h1
            className="text-xl font-black text-white tracking-wider uppercase drop-shadow"
            style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
          >
            {t('account_title', 'ACCOUNT')}
          </h1>
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-[#203247] text-[#38BDF8] border border-white/20 font-black px-3 py-1 rounded-full shadow-sm uppercase">
              {user.league || 'Bronze'} League
            </span>
          </div>
        </div>

        {/* TOP PROFILE CARD (SUBWAY SURFERS GLOSSY CARD THEME: #DCEBFF with White Border & 3D Buttons) */}
        <div className="p-4 sm:p-5 bg-[#DCEBFF] border-2 sm:border-4 border-white/95 rounded-3xl sm:rounded-[32px] relative shadow-[0_8px_24px_rgba(20,40,70,0.28)]">
          <div className="flex items-center space-x-3.5 sm:space-x-4">
            {/* Avatar with Frame in glossy medallion */}
            <div className="relative group cursor-pointer" onClick={handleOpenEditProfile} title="Edit Profile">
              <AvatarFrame
                src={user.avatar}
                alt={user.name}
                frameId={equippedFrameId}
                sizeClassName="w-20 h-20 sm:w-22 sm:h-22"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center shadow-md">
                <Camera className="w-3.5 h-3.5 text-white stroke-[2.5]" />
              </div>
            </div>

            <div className="flex-1 overflow-hidden min-w-0">
              <h2
                className="text-2xl sm:text-3xl font-black text-[#1C3252] truncate uppercase tracking-tight"
                style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
              >
                {user.name || 'User'}
              </h2>
              <div className="flex items-center space-x-2 mt-1 flex-wrap gap-y-1">
                <span
                  className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                    user.gender === 'Girl'
                      ? 'bg-rose-500 text-white shadow-xs'
                      : 'bg-blue-600 text-white shadow-xs'
                  }`}
                >
                  {user.gender || 'Boy'}
                </span>
                <span className="text-[11px] font-black bg-[#1E293B] text-white px-2.5 py-0.5 rounded-full shadow-xs">
                  Age {user.age || 20}
                </span>
                <div
                  className="flex items-center cursor-pointer hover:scale-110 transition-transform ml-0.5"
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('light');
                    setActiveModal('leaderboard');
                    setLeaderboardTab('leagues');
                  }}
                  title={`${user.league || 'Bronze'} League - Click to view leagues`}
                >
                  <LeagueShieldIcon league={user.league} className="w-8 h-8 drop-shadow-md" />
                </div>
              </div>
            </div>
          </div>

          {/* 3D BEVELED GAME BUTTONS: EDIT PROFILE & PROFILE FRAME */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-4 pt-3.5 border-t-2 border-[#BCD7FA]">
            {/* Green 3D Beveled Button */}
            <button
              onClick={handleOpenEditProfile}
              className="py-2.5 px-3 bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] hover:from-[#5EEAD4] text-[#052E16] text-xs font-black uppercase tracking-wider rounded-2xl flex items-center justify-center space-x-1.5 cursor-pointer transition-all active:translate-y-1 active:border-b-0 shadow-md"
            >
              <Edit3 className="w-3.5 h-3.5 stroke-[2.8]" />
              <span>Edit Profile</span>
            </button>

            {/* Blue 3D Beveled Button */}
            <button
              onClick={handleOpenFrameStore}
              className="py-2.5 px-3 bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border-b-4 border-[#0369A1] hover:from-[#7DD3FC] text-[#082F49] text-xs font-black uppercase tracking-wider rounded-2xl flex items-center justify-center space-x-1.5 cursor-pointer transition-all active:translate-y-1 active:border-b-0 shadow-md"
            >
              <Palette className="w-3.5 h-3.5 stroke-[2.8]" />
              <span>Profile Frame</span>
            </button>
          </div>

          {/* 3 3D GAME-STYLE CIRCULAR STATS BADGES (Kiss, Emotions, Achievement) */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 mt-4 pt-3.5 border-t-2 border-[#BCD7FA]">
            {/* 1. Kiss */}
            <button
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                setSelectedStatInfo('kiss');
              }}
              className="flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#FF4D6D] via-[#E11D48] to-[#9F1239] border-2 border-white flex items-center justify-center shadow-md shadow-[#FF4D6D]/35 group-hover:scale-105 transition-transform">
                <Game3DKissIcon className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
              </div>
              <span className="text-xs font-black text-[#1C3252] mt-1.5 leading-none">
                {user.kissPoints}
              </span>
              <span className="text-[10px] font-black text-[#4B6584] uppercase tracking-tight mt-0.5 truncate w-full text-center">
                Kiss
              </span>
            </button>

            {/* 2. Emotions */}
            <button
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                setSelectedStatInfo('emotion');
              }}
              className="flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#0284C7] to-[#075985] border-2 border-white flex items-center justify-center shadow-md shadow-[#0284C7]/35 group-hover:scale-105 transition-transform">
                <Game3DEmotionIcon className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
              </div>
              <span className="text-xs font-black text-[#1C3252] mt-1.5 leading-none">
                {user.emotionPoints}
              </span>
              <span className="text-[10px] font-black text-[#4B6584] uppercase tracking-tight mt-0.5 truncate w-full text-center">
                Emotions
              </span>
            </button>

            {/* 3. Achievement */}
            <button
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                setActiveModal('achievements');
              }}
              className="flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#FBBF24] via-[#F59E0B] to-[#B45309] border-2 border-white flex items-center justify-center shadow-md shadow-[#F59E0B]/35 group-hover:scale-105 transition-transform relative">
                <Game3DAchievementIcon className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
                {completedAchievementsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#22C55E] text-black text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white shadow">
                    {completedAchievementsCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-black text-[#D97706] mt-1.5 leading-none">
                {achievements.filter((a) => a.claimed).length}/{achievements.length}
              </span>
              <span className="text-[10px] font-black text-[#4B6584] uppercase tracking-tight mt-0.5 truncate w-full text-center">
                Achievement
              </span>
            </button>
          </div>
        </div>

        {/* SUBWAY SURFERS MENU LIST (Glossy #DCEBFF Game Cards with 3D Cartoon Icons) */}
        <div className="space-y-2.5">
          {/* 1. Leaderboard */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              setActiveModal('leaderboard');
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FBBF24] to-[#D97706] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DTrophyIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Leaderboard
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Rankings across lounge categories
                </span>
              </div>
            </div>
            <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
              <ChevronRight className="w-4 h-4 stroke-[2.8]" />
            </div>
          </button>

          {/* 2. Language */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              setActiveModal('language');
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DGlobeIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Language
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Select interface language
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-black bg-[#203247] text-white px-2.5 py-1 rounded-xl shadow-xs">
                {SUPPORTED_LANGUAGES.find((l) => l.code === (user.preferredLanguage || language || 'en'))?.nativeName || 'English'}
              </span>
              <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
                <ChevronRight className="w-4 h-4 stroke-[2.8]" />
              </div>
            </div>
          </button>

          {/* 3. Invite Friends */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              setActiveModal('referral');
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4ADE80] to-[#16A34A] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DFriendsIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Invite Friends
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Earn +15 Hearts per friend
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-black bg-[#16A34A] text-white px-2 py-0.5 rounded-full shadow-xs">
                +15 ❤️
              </span>
              <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
                <ChevronRight className="w-4 h-4 stroke-[2.8]" />
              </div>
            </div>
          </button>

          {/* 4. Telegram Channel */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              if (user.isChannelJoined) {
                onShowToast('Channel reward already claimed (+20 Hearts)');
              } else {
                setActiveModal('channel');
              }
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#818CF8] to-[#4F46E5] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DRocketIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Telegram Channel
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Official news & updates
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-1.5">
              <span
                className={`text-xs font-black px-2 py-0.5 rounded-full shadow-xs ${
                  user.isChannelJoined ? 'bg-[#203247] text-zinc-300' : 'bg-[#E11D48] text-white'
                }`}
              >
                {user.isChannelJoined ? 'Claimed' : '+20 ❤️'}
              </span>
              <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
                <ChevronRight className="w-4 h-4 stroke-[2.8]" />
              </div>
            </div>
          </button>

          {/* 5. Settings */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              setActiveModal('settings');
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#94A3B8] to-[#475569] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DGearIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Settings
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Sound, Haptics & Read Status
                </span>
              </div>
            </div>
            <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
              <ChevronRight className="w-4 h-4 stroke-[2.8]" />
            </div>
          </button>

          {/* 6. Help & Support */}
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              setActiveModal('support');
            }}
            className="w-full p-3.5 bg-[#DCEBFF] hover:bg-[#EBF3FF] border-2 border-white/95 rounded-2xl flex items-center justify-between text-left cursor-pointer transition-all active:scale-[0.99] shadow-[0_4px_14px_rgba(20,40,70,0.18)]"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FB7185] to-[#E11D48] border-2 border-white flex items-center justify-center shadow-md flex-shrink-0">
                <Game3DShieldIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-sm sm:text-base font-black text-[#1C3252] uppercase tracking-tight block">
                  Help & Support
                </span>
                <span className="text-[11px] font-bold text-[#4B6584] block">
                  Rules, Guides & Telegram support
                </span>
              </div>
            </div>
            <div className="w-7 h-7 rounded-xl bg-[#203247] text-white flex items-center justify-center shadow-xs">
              <ChevronRight className="w-4 h-4 stroke-[2.8]" />
            </div>
          </button>
        </div>
      </div>

      {/* ================= MODALS SECTION ================= */}

      {/* 1. EDIT PROFILE MODAL (With Gallery Photo Uploader & Subway Surfers Theme) */}
      <AnimatePresence>
        {activeModal === 'editProfile' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-sm bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#37475C]">
                <h3
                  className="text-xl font-black text-white uppercase tracking-wider drop-shadow"
                  style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
                >
                  Edit Profile
                </h3>
                <button
                  onClick={() => {
                    setShowGenderPicker(false);
                    setActiveModal(null);
                  }}
                  className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <div className="py-4 space-y-3.5">
                {/* Profile Avatar Gallery Picker */}
                <div className="flex flex-col items-center justify-center">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="relative cursor-pointer group active:scale-95 transition-transform"
                    title="Click to choose photo"
                  >
                    <AvatarFrame
                      src={editAvatar || user.avatar}
                      alt="Current Avatar"
                      frameId={equippedFrameId}
                      sizeClassName="w-22 h-22"
                    />
                    <div className="absolute inset-0 bg-black/35 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-5 h-5 text-white drop-shadow" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#22C55E] rounded-full border-2 border-white flex items-center justify-center shadow">
                      <ImagePlus className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                    </div>
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-2.5 px-3.5 py-1.5 bg-[#DCEBFF] hover:bg-white text-[#1C3252] border border-white text-xs font-black uppercase rounded-xl flex items-center space-x-1.5 cursor-pointer transition-all active:scale-95 shadow-sm"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#16A34A] stroke-[2.8]" />
                    <span>Choose Photo</span>
                  </button>
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs font-black text-white/90 uppercase tracking-wider mb-1 block">Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    maxLength={20}
                    placeholder="Enter name"
                    className="w-full px-3.5 py-2.5 bg-[#DCEBFF] border-2 border-white rounded-xl text-sm font-black text-[#1C3252] focus:outline-none transition-colors shadow-inner"
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="text-xs font-black text-white/90 uppercase tracking-wider mb-1 block">Age</label>
                  <input
                    type="number"
                    value={editAge}
                    onChange={(e) => setEditAge(parseInt(e.target.value) || 18)}
                    min={18}
                    max={99}
                    className="w-full px-3.5 py-2.5 bg-[#DCEBFF] border-2 border-white rounded-xl text-sm font-black text-[#1C3252] focus:outline-none transition-colors shadow-inner"
                  />
                </div>

                {/* Gender (Simple Clean Trigger) */}
                <div>
                  <label className="text-xs font-black text-white/90 uppercase tracking-wider mb-1 block">Gender</label>
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic('light');
                      setShowGenderPicker(true);
                    }}
                    className="w-full px-3.5 py-2.5 bg-[#DCEBFF] border-2 border-white hover:bg-white rounded-xl text-sm font-black text-[#1C3252] flex items-center justify-between text-left cursor-pointer transition-colors active:scale-[0.99] shadow-inner"
                  >
                    <span>{editGender}</span>
                    <ChevronRight className="w-4 h-4 text-[#1C3252] stroke-[2.8]" />
                  </button>
                </div>
              </div>

              {/* 3D Green Save Button */}
              <div className="flex justify-end pt-3 border-t-2 border-[#37475C]">
                <button
                  onClick={handleSaveProfile}
                  className="w-full py-3 text-xs font-black text-[#052E16] uppercase tracking-wider bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] rounded-2xl cursor-pointer transition-all active:translate-y-1 active:border-b-0 shadow-lg"
                >
                  Save Profile
                </button>
              </div>

              {/* Gender Selector Bottom-Sheet */}
              <AnimatePresence>
                {showGenderPicker && (
                  <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-sm rounded-3xl flex flex-col justify-end p-3">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 30 }}
                      className="bg-[#3D4F67] border-2 border-white rounded-2xl p-4 shadow-2xl space-y-2"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-white/20">
                        <span className="text-xs font-black uppercase tracking-wider text-white">Select Gender</span>
                        <button
                          type="button"
                          onClick={() => setShowGenderPicker(false)}
                          className="w-6 h-6 rounded-full bg-[#203247] text-white flex items-center justify-center cursor-pointer text-xs"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-2 pt-1">
                        {/* Boy Option */}
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('light');
                            setEditGender('Boy');
                            setShowGenderPicker(false);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm font-black cursor-pointer transition-all ${
                            editGender === 'Boy'
                              ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white border-2 border-white shadow-md'
                              : 'bg-[#DCEBFF] text-[#1C3252] border border-white'
                          }`}
                        >
                          <span>Boy</span>
                          {editGender === 'Boy' && <Check className="w-4 h-4 text-white stroke-[3]" />}
                        </button>

                        {/* Girl Option */}
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('light');
                            setEditGender('Girl');
                            setShowGenderPicker(false);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm font-black cursor-pointer transition-all ${
                            editGender === 'Girl'
                              ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white border-2 border-white shadow-md'
                              : 'bg-[#DCEBFF] text-[#1C3252] border border-white'
                          }`}
                        >
                          <span>Girl</span>
                          {editGender === 'Girl' && <Check className="w-4 h-4 text-white stroke-[3]" />}
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. ACHIEVEMENTS MODAL (SUBWAY SURFERS STYLE) */}
      <AnimatePresence>
        {activeModal === 'achievements' && (
          <SubwayAchievementsModal
            user={user}
            onClose={() => {
              setActiveModal(null);
              // Refresh local achievements count
              try {
                const saved = localStorage.getItem('flirthubx_subway_achievements');
                if (saved) setAchievements(JSON.parse(saved));
              } catch {
                // ignore
              }
            }}
            onUpdateUser={onUpdateUser}
            onShowToast={onShowToast}
          />
        )}
      </AnimatePresence>

      {/* 3. LEADERBOARD & CATEGORY RANKINGS MODAL (SUBWAY SURFERS THEME) */}
      <AnimatePresence>
        {activeModal === 'leaderboard' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-md bg-[#485B74] border-3 border-white/95 rounded-3xl p-4 sm:p-5 text-white relative flex flex-col max-h-[88vh] shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#37475C]">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#FBBF24] to-[#D97706] border-2 border-white flex items-center justify-center shadow-md">
                    <Game3DTrophyIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg sm:text-xl font-black text-white uppercase tracking-wider drop-shadow"
                      style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
                    >
                      Leaderboards
                    </h3>
                    <p className="text-[11px] font-bold text-[#E0EBF7]">Rankings across lounge categories</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              {/* Top Category Icon Bar */}
              <div className="flex items-center justify-around py-2.5 bg-[#DCEBFF] rounded-2xl border-2 border-white mt-3 shadow-inner">
                {[
                  { id: 'kissed', iconComp: KissLipsGameIcon, label: 'Most kissed' },
                  { id: 'music', iconComp: MusicNoteGameIcon, label: 'Top music' },
                  { id: 'hearts', iconComp: AdmireHeartGameIcon, label: 'Most Admire' },
                  { id: 'emotion', iconComp: EmotionSparkleGameIcon, label: 'Top emotion' },
                  { id: 'leagues', iconComp: Game3DTrophyIcon, label: 'Leagues' },
                ].map((cat) => {
                  const isActive = leaderboardTab === cat.id;
                  const IconComp = cat.iconComp;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setLeaderboardTab(cat.id)}
                      className={`relative px-2.5 py-1.5 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1C3252] text-white shadow-md scale-105'
                          : 'hover:bg-white/60 text-[#1C3252] opacity-80 hover:opacity-100'
                      }`}
                      title={cat.label}
                    >
                      <IconComp className="w-6 h-6" />
                      {isActive && (
                        <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Sub-header with Title & Time Filter Dropdown */}
              <div className="flex items-center justify-between mt-3 px-1">
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                  {leaderboardTab === 'leagues' ? 'League Tiers' : LEADERBOARD_CATEGORIES.find(c => c.id === leaderboardTab)?.label || 'Most kissed'}
                </h4>
                {leaderboardTab !== 'leagues' && (
                  <div className="relative">
                    <button
                      onClick={() => setShowTimeFilterDropdown(!showTimeFilterDropdown)}
                      className="flex items-center space-x-1.5 bg-[#203247] border border-white/30 px-3 py-1 rounded-xl text-xs font-black text-white hover:bg-[#2A405A] cursor-pointer shadow-xs"
                    >
                      <span className="capitalize">{timeFilter}</span>
                      <span className="text-[10px]">▾</span>
                    </button>
                    {showTimeFilterDropdown && (
                      <div className="absolute right-0 mt-1.5 w-32 bg-[#203247] border-2 border-white rounded-2xl shadow-2xl py-1 z-30">
                        {(['all time', 'monthly', 'weekly', 'today'] as const).map((filter) => (
                          <button
                            key={filter}
                            onClick={() => {
                              setTimeFilter(filter);
                              setShowTimeFilterDropdown(false);
                            }}
                            className={`w-full text-left px-3 py-1.5 text-xs font-black capitalize transition-colors cursor-pointer ${
                              timeFilter === filter ? 'text-[#4ADE80] bg-black/30' : 'text-white hover:bg-black/20'
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto space-y-2 py-2.5 pr-1 scrollbar-thin">
                {leaderboardTab === 'leagues' ? (
                  /* LEAGUES VIEW WITH BIGGER TROPHY ICONS */
                  <>
                    <div className="p-3 bg-gradient-to-r from-blue-900/80 to-indigo-900/80 border-2 border-white/50 rounded-2xl flex items-center justify-between shadow-md mb-2">
                      <div>
                        <h4 className="text-xs font-black text-white uppercase tracking-tight">Climb leagues for bigger prizes!</h4>
                        <p className="text-[10px] text-blue-200 mt-0.5 font-bold">Participate in table lounges to earn LP.</p>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <GameSparklesIcon className="w-6 h-6 text-amber-400 animate-pulse" />
                      </div>
                    </div>

                    {[
                      { name: 'Royal', subtitle: '5,000 LP • Ultimate Champions', icon: RoyalTrophyIcon },
                      { name: 'Diamond', subtitle: '2,500 LP • Elite Master Tier', icon: DiamondTrophyIcon },
                      { name: 'Gold', subtitle: '1,000 LP • Advanced Competitors', icon: GoldTrophyIcon },
                      { name: 'Silver', subtitle: '400 LP • Rising Contenders', icon: SilverTrophyIcon },
                      { name: 'Bronze', subtitle: '100 LP • Active Player', icon: BronzeTrophyIcon },
                      { name: 'Stone', subtitle: '0 LP • Starting League', icon: StoneTrophyIcon },
                    ].map((league, idx) => {
                      const isCurrent = league.name.toLowerCase() === (user.league || 'Bronze').toLowerCase();
                      const TrophyComp = league.icon;
                      return (
                        <div
                          key={idx}
                          className={`p-3 rounded-2xl border-2 flex items-center justify-between transition-all ${
                            isCurrent
                              ? 'bg-[#DCEBFF] border-white text-[#1C3252] shadow-lg ring-2 ring-[#4ADE80]'
                              : 'bg-[#3D4F67] border-white/40 text-white hover:bg-[#435670]'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                              <TrophyComp className="w-12 h-12 drop-shadow-md" />
                            </div>
                            <div>
                              <h4 className={`text-xs sm:text-sm font-black uppercase flex items-center space-x-2 ${isCurrent ? 'text-[#1C3252]' : 'text-white'}`}>
                                <span>{league.name} league</span>
                                {isCurrent && (
                                  <span className="text-[9px] bg-[#16A34A] text-white font-black px-2 py-0.5 rounded-full shadow">
                                    YOU
                                  </span>
                                )}
                              </h4>
                              <p className={`text-[10.5px] font-bold ${isCurrent ? 'text-[#4B6584]' : 'text-zinc-300'}`}>
                                {league.subtitle}
                              </p>
                            </div>
                          </div>

                          {isCurrent && (
                            <div className="flex items-center space-x-1.5 bg-[#1C3252] p-1.5 rounded-xl border border-white/20">
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-7 h-7 rounded-lg object-cover border border-white"
                              />
                              <span className="text-[11px] font-black text-white pr-1">Me</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </>
                ) : (
                  /* CATEGORY RANKINGS VIEW */
                  <>
                    {(LEADERBOARD_CATEGORIES.find(c => c.id === leaderboardTab)?.data || LEADERBOARD_CATEGORIES[0].data).map((item, idx) => {
                      const currentCat = LEADERBOARD_CATEGORIES.find(c => c.id === leaderboardTab) || LEADERBOARD_CATEGORIES[0];
                      const CatIcon = currentCat.iconComp || KissGameIcon;
                      return (
                        <div
                          key={idx}
                          className="p-2.5 rounded-2xl bg-[#DCEBFF] border-2 border-white flex items-center justify-between text-[#1C3252] shadow-xs"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="w-6 text-center text-xs font-black text-[#1C3252]">
                              {item.rank}.
                            </span>
                            <img
                              src={item.avatar}
                              alt={item.name}
                              className="w-9 h-9 rounded-xl object-cover border border-white shadow-xs"
                            />
                            <div>
                              <h4 className="text-xs font-black text-[#1C3252] uppercase">
                                {item.name}
                              </h4>
                            </div>
                          </div>

                          <div className="flex items-center space-x-1 text-right bg-[#1C3252] px-2.5 py-1 rounded-xl text-white">
                            <CatIcon className="w-4 h-4 text-amber-300" />
                            <span className="text-xs font-black text-amber-300 font-mono">
                              {item.score}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              {/* CURRENT USER HIGHLIGHT BAR AT THE BOTTOM */}
              {leaderboardTab !== 'leagues' && (
                <div className="mt-2 bg-[#FFE57F] text-[#1C3252] font-black p-2.5 rounded-2xl flex items-center justify-between border-2 border-white shadow-lg">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-6 text-center text-xs font-black text-[#1C3252]">
                      #{user.rank || 2068}.
                    </span>
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-9 h-9 rounded-xl object-cover border-2 border-[#1C3252]"
                    />
                    <div>
                      <h4 className="text-xs font-black text-[#1C3252] uppercase">
                        {user.name || 'OBERON'}
                      </h4>
                      <span className="text-[9px] text-[#1C3252]/80 font-extrabold uppercase">You</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 bg-[#1C3252] px-2.5 py-1 rounded-xl text-white">
                    {(() => {
                      const CIcon = LEADERBOARD_CATEGORIES.find(c => c.id === leaderboardTab)?.iconComp || KissGameIcon;
                      return <CIcon className="w-4 h-4 text-amber-300" />;
                    })()}
                    <span className="text-xs font-black text-amber-300 font-mono">
                      {user.kissPoints ? user.kissPoints.toLocaleString() : '72,189'}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. SETTINGS MODAL (SUBWAY SURFERS THEME) */}
      <AnimatePresence>
        {activeModal === 'settings' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-sm bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#37475C]">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#94A3B8] to-[#475569] border-2 border-white flex items-center justify-center shadow-md">
                    <Game3DGearIcon className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-xl font-black text-white uppercase tracking-wider drop-shadow"
                    style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
                  >
                    Settings
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <div className="py-4 space-y-2.5">
                {/* Sound FX Toggle */}
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl flex items-center justify-between text-[#1C3252]">
                  <div className="flex items-center space-x-2.5">
                    {soundEnabled ? (
                      <Volume2 className="w-5 h-5 text-[#16A34A]" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-zinc-500" />
                    )}
                    <span className="text-xs font-black uppercase">Sound Effects</span>
                  </div>
                  <button
                    onClick={() => {
                      setSoundEnabled(!soundEnabled);
                      soundFX.setMuted(soundEnabled);
                      triggerHaptic('light');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      soundEnabled ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                        soundEnabled ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Haptic Vibrations Toggle */}
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl flex items-center justify-between text-[#1C3252]">
                  <div className="flex items-center space-x-2.5">
                    <Smartphone className="w-5 h-5 text-[#0284C7]" />
                    <span className="text-xs font-black uppercase">Haptic Vibration</span>
                  </div>
                  <button
                    onClick={() => {
                      setHapticsEnabled(!hapticsEnabled);
                      triggerHaptic('medium');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      hapticsEnabled ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                        hapticsEnabled ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Auto-Translate Chat Messages */}
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl flex items-center justify-between text-[#1C3252]">
                  <div className="flex items-center space-x-2.5">
                    <Globe className="w-5 h-5 text-[#7C3AED]" />
                    <span className="text-xs font-black uppercase">Auto-Translate</span>
                  </div>
                  <button
                    onClick={() => {
                      setAutoTranslateChats(!autoTranslateChats);
                      triggerHaptic('light');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      autoTranslateChats ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                        autoTranslateChats ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Read Status (Seen indicator) */}
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl flex items-center justify-between text-[#1C3252]">
                  <div className="flex items-center space-x-2.5">
                    <CheckCheck className="w-5 h-5 text-[#16A34A]" />
                    <div>
                      <span className="text-xs font-black uppercase block">Read Status</span>
                      <span className="text-[10px] text-[#4B6584] font-bold">Show Seen when enabled</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onUpdateUser({
                        readStatusEnabled: user.readStatusEnabled === false ? true : false,
                      });
                      triggerHaptic('light');
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      user.readStatusEnabled !== false ? 'bg-[#16A34A]' : 'bg-[#94A3B8]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                        user.readStatusEnabled !== false ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                {/* App Version Info */}
                <div className="pt-2 text-center">
                  <p className="text-[11px] text-[#DCEBFF] font-mono">
                    FlirtHubX Lounge v2.4.0 • ID: {user.id.slice(0, 10)}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. HELP & SUPPORT MODAL (SUBWAY SURFERS THEME) */}
      <AnimatePresence>
        {activeModal === 'support' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-md bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative flex flex-col max-h-[85vh] shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#37475C]">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FB7185] to-[#E11D48] border-2 border-white flex items-center justify-center shadow-md">
                    <Game3DShieldIcon className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-xl font-black text-white uppercase tracking-wider drop-shadow"
                    style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
                  >
                    Help & Support
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 py-3 pr-1 scrollbar-thin text-xs">
                <div className="p-3.5 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <h4 className="font-black uppercase mb-1 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                    <span>How to Play & Kiss</span>
                  </h4>
                  <p className="text-[#4B6584] text-[11px] font-bold leading-relaxed">
                    Join any table lounge and tap "SPIN BOTTLE". When the bottle stops on a partner, send a Kiss to earn Kiss Points or send a room gift.
                  </p>
                </div>

                <div className="p-3.5 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <h4 className="font-black uppercase mb-1 flex items-center space-x-1.5">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <span>Hearts & Money Points</span>
                  </h4>
                  <p className="text-[#4B6584] text-[11px] font-bold leading-relaxed">
                    Hearts are used for sending gifts and unlocking avatar frames. Money Points (MP) allow you to unlock special perks and table bonuses.
                  </p>
                </div>

                <div className="p-3.5 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <h4 className="font-black uppercase mb-1 flex items-center space-x-1.5">
                    <MessageSquare className="w-4 h-4 text-amber-500" />
                    <span>Community Rules</span>
                  </h4>
                  <p className="text-[#4B6584] text-[11px] font-bold leading-relaxed">
                    Be respectful and kind to all lounge guests. Inappropriate conduct or harassment will result in table ejection and account bans.
                  </p>
                </div>

                {/* Contact Telegram Support 3D Button */}
                <a
                  href="https://t.me/FlirtHubSupport"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] text-[#052E16] font-black text-xs uppercase rounded-2xl flex items-center justify-center space-x-2 cursor-pointer shadow-md transition-all active:translate-y-1 active:border-b-0 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Contact Telegram Support</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. STATS DETAILS MODAL (Kiss, Emotion, Admire) */}
      <AnimatePresence>
        {selectedStatInfo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-sm bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative flex flex-col shadow-2xl text-center"
            >
              <button
                onClick={() => setSelectedStatInfo(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>

              {selectedStatInfo === 'kiss' && (
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF4D6D] via-[#E11D48] to-[#9F1239] border-2 border-white flex items-center justify-center mx-auto shadow-md mb-2">
                    <Game3DKissIcon className="w-9 h-9 drop-shadow" />
                  </div>
                  <h3 className="text-lg font-black text-[#1C3252] uppercase">Kiss</h3>
                  <div className="text-3xl font-black text-[#E11D48] my-1 font-mono">{user.kissPoints}</div>
                  <p className="text-xs text-[#4B6584] font-bold leading-relaxed">
                    Earned whenever players kiss you during bottle spins and table interactions.
                  </p>
                </div>
              )}

              {selectedStatInfo === 'emotion' && (
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#38BDF8] via-[#0284C7] to-[#075985] border-2 border-white flex items-center justify-center mx-auto shadow-md mb-2">
                    <Game3DEmotionIcon className="w-9 h-9 drop-shadow" />
                  </div>
                  <h3 className="text-lg font-black text-[#1C3252] uppercase">Emotions</h3>
                  <div className="text-3xl font-black text-[#0284C7] my-1 font-mono">{user.emotionPoints}</div>
                  <p className="text-xs text-[#4B6584] font-bold leading-relaxed">
                    Earned by sending expressive facial reactions and room gestures at active tables.
                  </p>
                </div>
              )}

              {selectedStatInfo === 'admire' && (
                <div className="p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl text-[#1C3252]">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EC4899] to-[#DB2777] border-2 border-white flex items-center justify-center mx-auto shadow-md mb-2">
                    <AdmireHeartGameIcon className="w-7 h-7 text-white stroke-[2.4]" />
                  </div>
                  <h3 className="text-lg font-black text-[#1C3252] uppercase">Admire Standing</h3>
                  <div className="text-3xl font-black text-[#DB2777] my-1 font-mono">{user.admire}</div>
                  <p className="text-xs text-[#4B6584] font-bold leading-relaxed">
                    Represents your overall admiration and popularity score across all lounge lounges.
                  </p>
                </div>
              )}

              <button
                onClick={() => setSelectedStatInfo(null)}
                className="w-full mt-3 py-2.5 bg-[#203247] hover:bg-[#2A405A] border border-white/20 text-white font-black uppercase text-xs rounded-xl cursor-pointer transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. PROFILE FRAMES STORE MODAL (SUBWAY SURFERS 3D THEME) */}
      <AnimatePresence>
        {activeModal === 'frames' && (
          <ProfileFramesModal
            user={user}
            onClose={() => setActiveModal(null)}
            onUpdateUser={onUpdateUser}
            onShowToast={onShowToast}
            onOpenStore={() => {
              setActiveModal(null);
              onOpenStore();
            }}
          />
        )}
      </AnimatePresence>

      {/* 8. REFERRAL / INVITE MODAL (SUBWAY SURFERS THEME) */}
      <AnimatePresence>
        {activeModal === 'referral' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-sm bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative text-center shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4ADE80] to-[#16A34A] border-2 border-white flex items-center justify-center mx-auto mb-3 shadow-md">
                <Game3DFriendsIcon className="w-8 h-8" />
              </div>

              <h3
                className="text-xl font-black text-white uppercase tracking-wider drop-shadow"
                style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
              >
                Invite Friends
              </h3>
              <p className="text-xs font-bold text-[#DCEBFF] my-2">
                Share your personal link and get <span className="text-amber-300 font-black">+15 Hearts</span> for every friend who joins.
              </p>

              <div className="my-4 p-3 bg-[#DCEBFF] border-2 border-white rounded-2xl font-mono text-xs text-[#1C3252] font-black break-all select-all shadow-inner">
                {referralLink}
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={handleCopyRef}
                  className="flex-1 py-3 bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] font-black text-xs uppercase rounded-2xl text-[#052E16] cursor-pointer transition-all active:translate-y-1 active:border-b-0 shadow-md"
                >
                  Copy Link
                </button>
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent('Join me on FlirtHubX 18+ social lounge!')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border-b-4 border-[#0369A1] font-black text-xs uppercase rounded-2xl text-[#082F49] flex items-center justify-center cursor-pointer transition-all active:translate-y-1 active:border-b-0 shadow-md"
                >
                  Share Link
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 9. TELEGRAM LANGUAGE MODAL */}
      <TikTokLanguageModal
        isOpen={activeModal === 'language'}
        onClose={() => setActiveModal(null)}
        currentLanguage={user.preferredLanguage || language || 'en'}
        onSelectLanguage={(langCode) => {
          soundFX.playClick();
          triggerHaptic('success');
          setLanguage(langCode);
          onUpdateUser({ preferredLanguage: langCode });
        }}
      />

      {/* 10. TELEGRAM CHANNEL VERIFICATION MODAL (SUBWAY SURFERS THEME) */}
      <AnimatePresence>
        {activeModal === 'channel' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-sm bg-[#485B74] border-3 border-white/95 rounded-3xl p-5 text-white relative text-center shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#2A405A] text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#818CF8] to-[#4F46E5] border-2 border-white flex items-center justify-center mx-auto mb-3 shadow-md">
                <Game3DRocketIcon className="w-8 h-8" />
              </div>

              <h3
                className="text-xl font-black text-white uppercase tracking-wider drop-shadow"
                style={{ fontFamily: 'Impact, "Arial Black", -apple-system, sans-serif' }}
              >
                Official Channel
              </h3>
              <p className="text-xs font-bold text-[#DCEBFF] my-2">
                Join our official Telegram channel <span className="font-black text-amber-300">@flirthubX</span> to claim your <span className="text-[#4ADE80] font-black">+20 Hearts</span> reward.
              </p>

              <div className="my-4 space-y-2 text-left bg-[#DCEBFF] border-2 border-white p-3 rounded-2xl text-xs text-[#1C3252]">
                <div className="flex items-center space-x-2 font-black">
                  <span className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center text-[10px] font-black text-white">1</span>
                  <span>Tap "Open Channel" below and join @flirthubX</span>
                </div>
                <div className="flex items-center space-x-2 font-bold text-[#4B6584]">
                  <span className="w-5 h-5 rounded-full bg-[#1C3252] flex items-center justify-center text-[10px] font-black text-white">2</span>
                  <span>Return here and tap "Verify Membership"</span>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <button
                  onClick={handleOpenChannel}
                  className="w-full py-3 bg-[#203247] hover:bg-[#2A405A] border border-white/30 font-black text-xs uppercase rounded-xl text-white cursor-pointer flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>1. Open Telegram Channel (@flirthubX)</span>
                </button>

                <button
                  onClick={handleVerifyChannel}
                  disabled={verifyingChannel}
                  className="w-full py-3 bg-gradient-to-b from-[#4ADE80] to-[#16A34A] border-b-4 border-[#15803D] font-black text-xs uppercase rounded-2xl text-[#052E16] cursor-pointer flex items-center justify-center space-x-1.5 transition-all active:translate-y-1 active:border-b-0 shadow-md"
                >
                  {verifyingChannel ? (
                    <span>Verifying Membership...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>2. Verify Membership & Claim +20 Hearts</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
