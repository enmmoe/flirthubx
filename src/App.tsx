import React, { useState, useEffect, useRef } from 'react';
import { User, Room, RoomPlayer, ActiveTab, ChatMessage, Gift, PrivateConversation, StoryProgress } from './types';
import { INITIAL_ROOMS, INITIAL_CONVERSATIONS, DEFAULT_AVATARS } from './data/mockData';
import { initTelegramWebApp, triggerHaptic } from './utils/telegram';
import { soundFX } from './utils/audio';
import { detectLanguageLocally } from './utils/translator';
import { useLanguage } from './utils/i18n';

import { LoadingScreen } from './components/LoadingScreen';
import { OnboardingModal } from './components/OnboardingModal';
import { AvatarSelectionModal } from './components/AvatarSelectionModal';
import { DailyRewardModal } from './components/DailyRewardModal';
import { TopBar } from './components/TopBar';
import { RoomView } from './components/RoomView';
import { PlayerProfileModal } from './components/PlayerProfileModal';
import { GiftModal } from './components/GiftModal';
import { GiftAnimationCanvas, FlyingGiftEvent } from './components/GiftAnimationCanvas';
import { EmotionModal } from './components/EmotionModal';
import { RoomSelectorModal } from './components/RoomSelectorModal';
import { PremiumStoreModal } from './components/PremiumStoreModal';
import { SpinTheBottleModal } from './components/SpinTheBottleModal';
import { PrivateMessagesView } from './components/PrivateMessagesView';
import { AccountView } from './components/AccountView';
import { StoryView } from './components/StoryView';
import { BottomNav } from './components/BottomNav';
import { NotificationToast } from './components/NotificationToast';

import heroImg from './assets/images/flirthubx_hero_1786442009374.jpg';

const STORAGE_KEY = 'flirthubx_user_v1';
const STORY_PROGRESS_KEY = 'flirthubx_story_progress_v1';

export default function App() {
  const { language, setLanguage, t } = useLanguage();

  // App Lifecycle States
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showAvatarSelection, setShowAvatarSelection] = useState(false);
  const [showDailyReward, setShowDailyReward] = useState(false);
  const [dailyResetOccurred, setDailyResetOccurred] = useState(false);

  // User State
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return {
      id: `user-${Date.now()}`,
      name: '',
      age: 0,
      gender: 'Girl',
      avatar: DEFAULT_AVATARS['Girl'],
      level: 1,
      xp: 50,
      maxXp: 200,
      hearts: 3140,
      moneyPoints: 5842,
      kissPoints: 0,
      emotionPoints: 0,
      admire: 0,
      league: 'Bronze',
      rank: 99,
      referralCode: `FHX${Math.floor(1000 + Math.random() * 9000)}`,
      referralCount: 0,
      streakDays: 1,
      lastClaimTimestamp: 0,
      isChannelJoined: false,
      inventory: [],
      relationships: [],
      guests: [
        {
          userId: 'bot-1',
          name: 'Elena',
          avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
          timestamp: Date.now() - 3600000,
        },
      ],
    };
  });

  // Navigation & Active Room
  const [activeTab, setActiveTab] = useState<ActiveTab>('game');
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [currentRoomId, setCurrentRoomId] = useState<string>('table-001');

  // Modals & Panels
  const [selectedPlayer, setSelectedPlayer] = useState<RoomPlayer | Partial<User> | null>(null);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showEmotionModal, setShowEmotionModal] = useState(false);
  const [showRoomSelector, setShowRoomSelector] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [showSpinBottleModal, setShowSpinBottleModal] = useState(false);

  // Private Conversations State
  const [conversations, setConversations] = useState<PrivateConversation[]>(INITIAL_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string>('');
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(['user-partner-blocked']);

  // Toast & Flying Animations
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [flyingEvents, setFlyingEvents] = useState<FlyingGiftEvent[]>([]);

  // Story Progress State
  const [storyProgress, setStoryProgress] = useState<Record<string, StoryProgress>>(() => {
    const saved = localStorage.getItem(STORY_PROGRESS_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback
      }
    }
    return {};
  });

  // Persist Story Progress
  useEffect(() => {
    localStorage.setItem(STORY_PROGRESS_KEY, JSON.stringify(storyProgress));
  }, [storyProgress]);

  // Central XP & Level Progression Engine (Strong Room <-> Story Loop)
  const awardUserXp = (amount: number, reason?: string) => {
    if (amount <= 0) return;
    setUser((prev) => {
      let nextLevel = prev.level;
      let nextXp = prev.xp + amount;
      let nextMaxXp = prev.maxXp;

      let leveledUp = false;
      while (nextXp >= nextMaxXp) {
        nextXp -= nextMaxXp;
        nextLevel += 1;
        nextMaxXp += 150;
        leveledUp = true;
      }

      if (leveledUp) {
        soundFX.playLevelUp();
        triggerHaptic('success');
        showToast(`🎉 LEVEL UP! Reached Level ${nextLevel}! New Story Chapters Unlocked!`);
      }

      return {
        ...prev,
        level: nextLevel,
        xp: nextXp,
        maxXp: nextMaxXp,
      };
    });
  };

  // Complete Story Chapter & Claim Rewards Handler
  const handleUpdateStoryProgress = (
    storyId: string,
    chapterId: string,
    endingTitle: string,
    rewards: {
      xp: number;
      hearts: number;
      moneyPoints: number;
      badgeId?: string;
      badgeName?: string;
      frameId?: string;
      frameName?: string;
    }
  ) => {
    // 1. Update Story Progress Record
    setStoryProgress((prev) => {
      const existing = prev[storyId] || {
        storyId,
        completedChapters: [],
        currentChapterId: chapterId,
        unlockedEndings: [],
        relationshipStats: { affection: 0, boldness: 0, charm: 0 },
        flags: [],
        lastPlayedTimestamp: Date.now(),
      };

      const nextCompleted = Array.from(new Set([...existing.completedChapters, chapterId]));
      const nextEndings = endingTitle
        ? Array.from(new Set([...existing.unlockedEndings, endingTitle]))
        : existing.unlockedEndings;

      return {
        ...prev,
        [storyId]: {
          ...existing,
          completedChapters: nextCompleted,
          unlockedEndings: nextEndings,
          lastPlayedTimestamp: Date.now(),
        },
      };
    });

    // 2. Credit Rewards & XP to User Profile
    setUser((prev) => {
      const nextHearts = prev.hearts + (rewards.hearts || 0);
      const nextMoney = prev.moneyPoints + (rewards.moneyPoints || 0);
      const nextFrames =
        rewards.frameId && !prev.unlockedFrames?.includes(rewards.frameId)
          ? [...(prev.unlockedFrames || []), rewards.frameId]
          : prev.unlockedFrames || [];

      let nextLevel = prev.level;
      let nextXp = prev.xp + (rewards.xp || 0);
      let nextMaxXp = prev.maxXp;
      let leveledUp = false;

      while (nextXp >= nextMaxXp) {
        nextXp -= nextMaxXp;
        nextLevel += 1;
        nextMaxXp += 150;
        leveledUp = true;
      }

      if (leveledUp) {
        soundFX.playLevelUp();
        showToast(`🎉 LEVEL UP! You reached Level ${nextLevel}! New Chapters Unlocked!`);
      } else {
        showToast(`🏆 Story Complete! Claimed +${rewards.xp} XP & +${rewards.hearts} Hearts!`);
      }

      return {
        ...prev,
        hearts: nextHearts,
        moneyPoints: nextMoney,
        unlockedFrames: nextFrames,
        level: nextLevel,
        xp: nextXp,
        maxXp: nextMaxXp,
      };
    });
  };

  // WebSocket reference
  const wsRef = useRef<WebSocket | null>(null);

  // Initialize Telegram WebApp SDK and Simulated Loading
  useEffect(() => {
    initTelegramWebApp();

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Save User State locally and synchronize permanently with backend
  useEffect(() => {
    if (user.name) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      try {
        fetch('/api/user/sync-stats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            kissPoints: user.kissPoints,
            hearts: user.hearts,
            admire: user.admire,
          }),
        }).catch(() => {
          // Ignore network errors in local dev
        });
      } catch {
        // Ignore
      }
    }
  }, [user]);

  // Connect WebSocket to Express Server
  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;

    try {
      const socket = new WebSocket(wsUrl);
      wsRef.current = socket;

      socket.onopen = () => {
        socket.send(JSON.stringify({ type: 'join_room', roomId: currentRoomId }));
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'chat_message' && data.roomId === currentRoomId) {
            setRooms((prev) =>
              prev.map((r) =>
                r.id === currentRoomId
                  ? { ...r, chatMessages: [...r.chatMessages, data.message] }
                  : r
              )
            );
          } else if (data.type === 'gift_sent') {
            triggerGiftAnimation(data.evt);
          }
        } catch {
          // Ignore
        }
      };
    } catch {
      // Ignore websocket errors in offline dev
    }

    return () => {
      wsRef.current?.close();
    };
  }, [currentRoomId]);

  // Handle Start Game Click on Loading Screen
  const handleStartGame = async () => {
    setHasStarted(true);
    if (!user.name || user.age < 18) {
      setShowOnboarding(true);
    } else {
      checkDailyReward();
    }
  };

  // Handle Account Setup Completion
  const handleOnboardingComplete = (data: { name: string; age: number; gender: User['gender'] }) => {
    const avatarUrl = DEFAULT_AVATARS[data.gender];
    setUser((prev) => ({
      ...prev,
      name: data.name,
      age: data.age,
      gender: data.gender,
      avatar: avatarUrl,
    }));
    setRooms((prevRooms) =>
      prevRooms.map((r) => ({
        ...r,
        players: r.players.map((p, idx) =>
          idx === 0 || p.id === user.id || p.id === 'p-self' || p.id === 'p-boy'
            ? {
                ...p,
                name: data.name,
                age: data.age,
                gender: data.gender,
                avatar: avatarUrl,
              }
            : p
        ),
      }))
    );
    setShowOnboarding(false);
    setShowAvatarSelection(true);
  };

  // Handle Avatar Selection Completion
  const handleAvatarSelected = (avatarUrl: string) => {
    setUser((prev) => ({ ...prev, avatar: avatarUrl }));
    setRooms((prevRooms) =>
      prevRooms.map((r) => ({
        ...r,
        players: r.players.map((p, idx) =>
          idx === 0 || p.id === user.id || p.id === 'p-self' || p.id === 'p-boy'
            ? {
                ...p,
                avatar: avatarUrl,
              }
            : p
        ),
      }))
    );
    setShowAvatarSelection(false);
    checkDailyReward();
  };

  // Check Daily Login Reward via Server API
  const checkDailyReward = async () => {
    try {
      const res = await fetch('/api/user/daily-reward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lastClaimTimestamp: user.lastClaimTimestamp,
          streakDays: user.streakDays,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setDailyResetOccurred(Boolean(data.resetOccurred));
        setShowDailyReward(true);
      }
    } catch {
      // Fallback local check
      const ONE_DAY_MS = 24 * 60 * 60 * 1000;
      if (Date.now() - user.lastClaimTimestamp >= ONE_DAY_MS) {
        setShowDailyReward(true);
      }
    }
  };

  // Claim Daily Opening Reward
  const handleClaimDailyReward = (awardedMoneyPoints: number) => {
    const nextStreak = dailyResetOccurred ? 1 : (user.streakDays % 7) + 1;
    setUser((prev) => ({
      ...prev,
      moneyPoints: prev.moneyPoints + awardedMoneyPoints,
      streakDays: nextStreak,
      lastClaimTimestamp: Date.now(),
    }));

    setShowDailyReward(false);
    showToast(`🎁 Daily reward claimed! +${awardedMoneyPoints} 💰 Money Points`);
  };

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Trigger Flying Gift Animation Canvas
  const triggerGiftAnimation = (evt: FlyingGiftEvent) => {
    setFlyingEvents((prev) => [...prev, evt]);
  };

  // Current Active Room
  const currentRoom = rooms.find((r) => r.id === currentRoomId) || rooms[0];

  // Room Chat Action
  const handleSendRoomChatMessage = (text: string) => {
    const origLang = detectLanguageLocally(text);
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      senderName: user.name,
      senderGender: user.gender,
      senderAvatar: user.avatar,
      text,
      originalText: text,
      originalLanguage: origLang,
      timestamp: Date.now(),
      type: 'chat',
    };

    setRooms((prev) =>
      prev.map((r) =>
        r.id === currentRoomId ? { ...r, chatMessages: [...r.chatMessages, newMsg] } : r
      )
    );

    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          type: 'chat_message',
          roomId: currentRoomId,
          senderId: user.id,
          senderName: user.name,
          senderGender: user.gender,
          senderAvatar: user.avatar,
          text,
        })
      );
    }
  };

  // Send Gift Handler
  const handleSendGift = (gift: Gift, recipient: RoomPlayer | Partial<User>) => {
    setUser((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - gift.heartCost),
    }));
    awardUserXp(35, 'Gift sent');

    const evt: FlyingGiftEvent = {
      id: `gift-evt-${Date.now()}`,
      senderName: user.name,
      recipientName: recipient.name || 'Player',
      giftIcon: gift.icon,
      giftName: gift.name,
      animationType: gift.animationType,
    };

    triggerGiftAnimation(evt);

    // Chat log
    handleSendRoomChatMessage(`Sent ${gift.name} to ${recipient.name}.`);
    showToast(`Sent ${gift.name} to ${recipient.name}. (+35 XP)`);
  };

  // Send Kiss Handler (Quiet point update, awards XP)
  const handleSendKiss = (recipient: RoomPlayer | Partial<User>) => {
    setUser((prev) => ({ ...prev, kissPoints: prev.kissPoints + 1 }));
    awardUserXp(10, 'Kiss sent');

    // Update recipient kiss points in room
    setRooms((prev) =>
      prev.map((r) =>
        r.id === currentRoomId
          ? {
              ...r,
              players: r.players.map((p) =>
                p.id === recipient.id ? { ...p, kissPoints: (p.kissPoints || 0) + 1 } : p
              ),
            }
          : r
      )
    );

    soundFX.playKiss();
    triggerHaptic('success');
    handleSendRoomChatMessage(`Kissed ${recipient.name}.`);
  };

  // Handle Match Kiss Points Awarding (+1 Point Rules + XP)
  const handleAwardMatchKissPoints = (
    playerAId: string,
    playerBId: string,
    ptsA: number,
    ptsB: number
  ) => {
    if (ptsA > 0 && (playerAId === user.id || playerAId === 'p-self' || playerAId === 'p-boy')) {
      setUser((prev) => ({ ...prev, kissPoints: prev.kissPoints + ptsA }));
      awardUserXp(15 * ptsA, 'Spin bottle kiss match');
    }
    if (ptsB > 0 && (playerBId === user.id || playerBId === 'p-self' || playerBId === 'p-boy')) {
      setUser((prev) => ({ ...prev, kissPoints: prev.kissPoints + ptsB }));
      awardUserXp(15 * ptsB, 'Spin bottle kiss match');
    }

    // Update room players' session kiss points
    setRooms((prev) =>
      prev.map((r) =>
        r.id === currentRoomId
          ? {
              ...r,
              players: r.players.map((p) => {
                if (p.id === playerAId) {
                  return { ...p, kissPoints: (p.kissPoints || 0) + ptsA };
                }
                if (p.id === playerBId) {
                  return { ...p, kissPoints: (p.kissPoints || 0) + ptsB };
                }
                return p;
              }),
            }
          : r
      )
    );
  };

  // Automatically RESET the avatar kiss point counter back to 0 whenever a player leaves or switches to a new room
  useEffect(() => {
    setRooms((prevRooms) =>
      prevRooms.map((r) =>
        r.id === currentRoomId
          ? {
              ...r,
              players: r.players.map((p) => ({ ...p, kissPoints: 0 })),
            }
          : r
      )
    );
  }, [currentRoomId]);

  // Send Admire Handler
  const handleSendAdmire = (recipient: RoomPlayer | Partial<User>) => {
    setUser((prev) => ({ ...prev, admire: prev.admire + 1 }));
    awardUserXp(15, 'Admire sent');

    setRooms((prev) =>
      prev.map((r) =>
        r.id === currentRoomId
          ? {
              ...r,
              players: r.players.map((p) =>
                p.id === recipient.id ? { ...p, admire: p.admire + 1 } : p
              ),
            }
          : r
      )
    );

    soundFX.playReward();
    triggerHaptic('success');
    handleSendRoomChatMessage(`Admires ${recipient.name}.`);
    showToast(`Admires ${recipient.name}. (+15 XP)`);
  };

  // Kick Player Handler
  const handleKickPlayer = (target: RoomPlayer | Partial<User>) => {
    // Remove player from current room
    setRooms((prev) =>
      prev.map((r) =>
        r.id === currentRoomId
          ? { ...r, players: r.players.filter((p) => p.id !== target.id) }
          : r
      )
    );

    handleSendRoomChatMessage(`${target.name} was moved to another table.`);
    showToast(`${target.name} was moved to another table.`);
  };

  // Send Emotion Gesture Handler
  const handleSelectEmotion = (emotion: { emoji: string; label: string; actionText: string }) => {
    setUser((prev) => ({ ...prev, emotionPoints: prev.emotionPoints + 1 }));

    // Show emotion overlay on own card
    handleSendRoomChatMessage(`${user.name} ${emotion.actionText}.`);
    showToast(`${emotion.label} activated.`);
  };

  // Create New Table Handler
  const handleCreateNewTable = () => {
    const nextTableNum = rooms.length + 1;
    const newRoom: Room = {
      id: `table-00${nextTableNum}`,
      name: `Table 00${nextTableNum} - Crimson Party`,
      maxPlayers: 10,
      players: [],
      chatMessages: [],
    };

    setRooms((prev) => [...prev, newRoom]);
    setCurrentRoomId(newRoom.id);
    showToast(`✨ Created and joined ${newRoom.name}!`);
  };

  // Store Hearts / Money Points Credit
  const handleAddHearts = (amount: number) => {
    setUser((prev) => ({ ...prev, hearts: prev.hearts + amount }));
    showToast(`⭐ Purchase successful! +${amount} ❤️ Hearts added.`);
  };

  const handleAddMoneyPoints = (amount: number) => {
    setUser((prev) => ({ ...prev, moneyPoints: prev.moneyPoints + amount }));
    showToast(`⭐ Purchase successful! +${amount} 💰 Money Points added.`);
  };

  const handleClaimDailyFreeHearts = () => {
    setUser((prev) => ({
      ...prev,
      hearts: prev.hearts + 10,
      storeHeartClaimTimestamp: Date.now(),
    }));
    showToast('🎁 Store free Hearts claimed! +10 ❤️');
  };

  const activeConversationIdRef = useRef(activeConversationId);
  useEffect(() => {
    activeConversationIdRef.current = activeConversationId;
  }, [activeConversationId]);

  // Check conversation inactivity and reset streaks if no messages for 1 full day (24 hours)
  useEffect(() => {
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;
    const now = Date.now();
    setConversations((prev) =>
      prev.map((c) => {
        if (c.streakDays === 0) return c;
        const lastMsg = c.messages.length > 0 ? c.messages[c.messages.length - 1] : null;
        if (!lastMsg || now - lastMsg.timestamp >= ONE_DAY_MS) {
          return { ...c, streakDays: 0, hasFireStreak: false };
        }
        return c;
      })
    );
  }, []);

  const handleSelectConversation = (convId: string) => {
    setActiveConversationId(convId);
    if (!convId) return;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;

        const hasUnread = c.unreadCount > 0 || c.messages.some((m) => m.senderId !== 'user' && m.status !== 'read');
        if (!hasUnread) return c;

        const updatedMessages = c.messages.map((m) =>
          m.senderId !== 'user' && m.status !== 'read'
            ? { ...m, status: 'read' as const }
            : m
        );

        return {
          ...c,
          unreadCount: 0,
          messages: updatedMessages,
        };
      })
    );
  };

  // Private Messaging Handlers
  const handleBlockUser = (convId: string, partnerId: string) => {
    if (partnerId) {
      setBlockedUserIds((prev) => (prev.includes(partnerId) ? prev : [...prev, partnerId]));
    }
    if (convId) {
      setConversations((prev) =>
        prev.map((c) => (c.id === convId ? { ...c, isBlockedByMe: true } : c))
      );
    } else if (partnerId) {
      setConversations((prev) =>
        prev.map((c) => (c.partnerId === partnerId ? { ...c, isBlockedByMe: true } : c))
      );
    }
  };

  const handleUnblockUser = (convId: string, partnerId: string) => {
    if (partnerId) {
      setBlockedUserIds((prev) => prev.filter((id) => id !== partnerId));
    }
    if (convId) {
      setConversations((prev) =>
        prev.map((c) => (c.id === convId ? { ...c, isBlockedByMe: false } : c))
      );
    } else if (partnerId) {
      setConversations((prev) =>
        prev.map((c) => (c.partnerId === partnerId ? { ...c, isBlockedByMe: false } : c))
      );
    }
  };

  const handleUpdateStreak = (convId: string, newStreak: number) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              streakDays: newStreak,
              hasFireStreak: newStreak > 0,
            }
          : c
      )
    );
  };

  const handleRestoreStreak = (convId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              streakDays: c.streakDays === 0 ? 1 : c.streakDays,
              hasFireStreak: true,
            }
          : c
      )
    );
  };

  const handleSendPrivateMessage = (
    convId: string,
    text: string,
    replyTo?: { id: string; text: string; senderName: string }
  ) => {
    const now = Date.now();
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;

    let targetPartnerIsOnline = false;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;

        if (c.isOnline) {
          targetPartnerIsOnline = true;
        }

        // Find if partner has sent messages in this conversation
        const partnerHasMessaged = c.messages.some((m) => m.senderId !== 'user');

        // Find last message timestamp
        const lastMessage = c.messages.length > 0 ? c.messages[c.messages.length - 1] : null;
        const isInactiveOverOneDay = lastMessage ? now - lastMessage.timestamp >= ONE_DAY_MS : false;

        let newStreak = c.streakDays;
        if (isInactiveOverOneDay) {
          // Reset to 0 if 1 full day without talking
          newStreak = 0;
        }

        // Streak goes up when both people message each other
        if (partnerHasMessaged) {
          newStreak = newStreak === 0 ? 1 : newStreak + 1;
        }

        return {
          ...c,
          streakDays: newStreak,
          hasFireStreak: newStreak > 0,
          messages: [
            ...c.messages,
            {
              id: `pm-${now}`,
              senderId: 'user',
              recipientId: c.partnerId,
              text,
              timestamp: now,
              status: 'sent',
              replyTo,
            },
          ],
        };
      })
    );

    // If recipient is online, simulate recipient opening and reading the conversation in real time
    if (targetPartnerIsOnline) {
      setTimeout(() => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== convId) return c;
            const updatedMessages = c.messages.map((m) =>
              m.senderId === 'user' && m.status !== 'read'
                ? { ...m, status: 'read' as const }
                : m
            );
            return { ...c, messages: updatedMessages };
          })
        );
      }, 2500);

      // Recipient replies after 5 seconds
      setTimeout(() => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== convId) return c;

            const partnerReplies = [
              "Hey! Great to hear from you! 😊",
              "Sounds awesome! Let's play spin the bottle 🎉",
              "Haha definitely! How is your day going?",
              "Awesome! See you in the room! 💖",
              "Thanks for messaging me! ✨",
            ];
            const randomReply = partnerReplies[Math.floor(Math.random() * partnerReplies.length)];
            const replyTime = Date.now();

            const isCurrentlyActive = activeConversationIdRef.current === convId;

            const newMsg = {
              id: `pm-${replyTime}`,
              senderId: c.partnerId,
              recipientId: 'user',
              text: randomReply,
              timestamp: replyTime,
              status: isCurrentlyActive ? ('read' as const) : ('delivered' as const),
            };

            return {
              ...c,
              unreadCount: isCurrentlyActive ? 0 : c.unreadCount + 1,
              messages: [...c.messages, newMsg],
            };
          })
        );
      }, 5000);
    }
  };

  const handleToggleReaction = (convId: string, messageId: string, emoji: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        return {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== messageId) return m;
            const currentReaction = m.reactions?.['user'];
            const nextReactions = { ...(m.reactions || {}) };
            if (currentReaction === emoji) {
              delete nextReactions['user'];
            } else {
              nextReactions['user'] = emoji;
            }
            return {
              ...m,
              reactions: nextReactions,
            };
          }),
        };
      })
    );
  };

  const handleDeleteMessage = (convId: string, messageId: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        return {
          ...c,
          messages: c.messages.filter((m) => m.id !== messageId),
        };
      })
    );
  };

  const handleToggleSaveMessage = (convId: string, messageId: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        return {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== messageId) return m;
            return {
              ...m,
              isSaved: !m.isSaved,
            };
          }),
        };
      })
    );
  };

  const handleForwardMessage = (fromConvId: string, toConvId: string, text: string) => {
    handleSendPrivateMessage(toConvId, text);
  };

  return (
    <div className="w-screen h-screen bg-[#0c0c0e] text-white overflow-hidden flex flex-col items-center justify-center font-sans select-none relative">
      {/* 1. Loading Screen */}
      {(!hasStarted || isLoading) && (
        <LoadingScreen
          isLoading={isLoading}
          progress={progress}
          onStartGame={handleStartGame}
        />
      )}

      {/* 2. Onboarding Modal */}
      {showOnboarding && <OnboardingModal onComplete={handleOnboardingComplete} />}

      {/* 3. Avatar Selection Modal */}
      {showAvatarSelection && (
        <AvatarSelectionModal
          gender={user.gender}
          onSelectAvatar={handleAvatarSelected}
          onBack={() => {
            setShowAvatarSelection(false);
            setShowOnboarding(true);
          }}
        />
      )}

      {/* 4. Daily Reward Opening Modal */}
      {showDailyReward && (
        <DailyRewardModal
          currentStreak={user.streakDays}
          resetOccurred={dailyResetOccurred}
          onClaim={handleClaimDailyReward}
        />
      )}

      {/* Notification Toast */}
      <NotificationToast message={toastMessage} onDismiss={() => setToastMessage(null)} />

      {/* Main App Container (720x1600px Canvas) */}
      {hasStarted && user.name && (
        <div className="w-full max-w-[720px] flex-1 flex flex-col h-full overflow-hidden relative bg-black shadow-2xl">
          {/* Top Bar for Game Room (220px height) */}
          {activeTab === 'game' && (
            <TopBar
              hearts={user.hearts}
              moneyPoints={user.moneyPoints}
              league={user.league}
              tableNumber={currentRoom.id.replace('table-', '')}
              playerCount={currentRoom.players.length + 1}
              maxPlayers={currentRoom.maxPlayers}
              onOpenStore={() => setShowStoreModal(true)}
              onChangeRoom={() => setShowRoomSelector(true)}
              onOpenDailyReward={() => setShowDailyReward(true)}
            />
          )}

          {/* Flying Gift Animations Layer */}
          <GiftAnimationCanvas
            events={flyingEvents}
            onAnimationEnd={(id) => setFlyingEvents((prev) => prev.filter((e) => e.id !== id))}
          />

          {/* View Tab Content */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
            {activeTab === 'game' && (
              <RoomView
                room={currentRoom}
                user={user}
                blockedUserIds={blockedUserIds}
                onSelectPlayer={(p) => setSelectedPlayer(p)}
                onSendChatMessage={handleSendRoomChatMessage}
                onOpenEmotions={() => setShowEmotionModal(true)}
                onOpenSpinBottle={() => setShowSpinBottleModal(true)}
                onSendKiss={handleSendKiss}
                onAwardKissPoints={handleAwardMatchKissPoints}
              />
            )}

            {activeTab === 'messages' && (
              <PrivateMessagesView
                conversations={conversations}
                activeConversationId={activeConversationId}
                userReadStatusEnabled={user.readStatusEnabled !== false}
                onToggleUserReadStatus={() =>
                  setUser((prev) => ({
                    ...prev,
                    readStatusEnabled: prev.readStatusEnabled === false ? true : false,
                  }))
                }
                onTogglePartnerReadStatus={(convId) =>
                  setConversations((prev) =>
                    prev.map((c) =>
                      c.id === convId
                        ? { ...c, partnerReadStatusEnabled: c.partnerReadStatusEnabled === false ? true : false }
                        : c
                    )
                  )
                }
                onSelectConversation={handleSelectConversation}
                onSendMessage={handleSendPrivateMessage}
                onAddReaction={handleToggleReaction}
                onDeleteMessage={handleDeleteMessage}
                onToggleSaveMessage={handleToggleSaveMessage}
                onForwardMessage={handleForwardMessage}
                onDeleteConversation={(convId) => {
                  setConversations((prev) => prev.filter((c) => c.id !== convId));
                }}
                onBlockUser={handleBlockUser}
                onUnblockUser={handleUnblockUser}
                onUpdateStreak={handleUpdateStreak}
                onRestoreStreak={handleRestoreStreak}
              />
            )}

            {activeTab === 'story' && (
              <StoryView
                user={user}
                storyProgress={storyProgress}
                onUpdateStoryProgress={handleUpdateStoryProgress}
                onNavigateToRoom={() => setActiveTab('game')}
                onShowToast={showToast}
              />
            )}

            {activeTab === 'account' && (
              <AccountView
                user={user}
                onUpdateUser={(updated) => {
                  setUser((prev) => {
                    const nextUser = { ...prev, ...updated };
                    // Sync user profile updates to room table seats
                    setRooms((prevRooms) =>
                      prevRooms.map((r) => ({
                        ...r,
                        players: r.players.map((p) =>
                          p.id === nextUser.id || p.id === 'p-self' || p.id === 'p-boy' || p.seatIndex === 0
                            ? {
                                ...p,
                                id: nextUser.id,
                                name: nextUser.name,
                                avatar: nextUser.avatar,
                                age: nextUser.age,
                                gender: nextUser.gender,
                                equippedFrame: nextUser.equippedFrame || 'none',
                                frameStyle: nextUser.equippedFrame || 'none',
                              }
                            : p
                        ),
                      }))
                    );
                    return nextUser;
                  });
                }}
                onOpenStore={() => setShowStoreModal(true)}
                onShowToast={showToast}
              />
            )}
          </div>

          {/* Bottom Navigation */}
          <BottomNav
            activeTab={activeTab}
            unreadMessagesCount={conversations.reduce((sum, c) => sum + c.unreadCount, 0)}
            onTabChange={(tab) => {
              setActiveTab(tab);
              if (tab !== 'messages') setActiveConversationId('');
            }}
          />

          {/* Modals */}
          {selectedPlayer && (
            <PlayerProfileModal
              player={selectedPlayer.id === user.id ? user : selectedPlayer}
              isSelf={selectedPlayer.id === user.id}
              isBlocked={
                selectedPlayer.id
                  ? blockedUserIds.includes(selectedPlayer.id) ||
                    conversations.some(
                      (c) =>
                        c.partnerId === selectedPlayer.id &&
                        (c.isBlockedByMe || c.isBlockedByPartner)
                    )
                  : false
              }
              userHearts={user.hearts}
              onClose={() => setSelectedPlayer(null)}
              onOpenMessage={(p) => {
                setSelectedPlayer(null);
                setActiveTab('messages');
                // Create or set active conversation
                const existing = conversations.find((c) => c.partnerId === p.id);
                if (existing) {
                  setActiveConversationId(existing.id);
                } else {
                  const newConv: PrivateConversation = {
                    id: `conv-${Date.now()}`,
                    partnerId: p.id || 'bot',
                    partnerName: p.name || 'Player',
                    partnerAvatar: p.avatar || DEFAULT_AVATARS['Girl'],
                    partnerAge: p.age || 21,
                    partnerGender: p.gender || 'Girl',
                    partnerLevel: p.level || 1,
                    streakDays: 1,
                    lastActive: 'Online',
                    isOnline: true,
                    unreadCount: 0,
                    messages: [],
                  };
                  setConversations((prev) => [newConv, ...prev]);
                  setActiveConversationId(newConv.id);
                }
              }}
              onOpenGift={() => setShowGiftModal(true)}
              onSendKiss={handleSendKiss}
              onSendAdmire={handleSendAdmire}
              onKickPlayer={handleKickPlayer}
              onUnblockPlayer={(playerId) => handleUnblockUser('', playerId)}
            />
          )}

          {showGiftModal && selectedPlayer && (
            <GiftModal
              recipient={selectedPlayer}
              userLevel={user.level}
              userHearts={user.hearts}
              onClose={() => setShowGiftModal(false)}
              onSendGift={handleSendGift}
              onOpenStore={() => {
                setShowGiftModal(false);
                setShowStoreModal(true);
              }}
            />
          )}

          {showEmotionModal && (
            <EmotionModal
              userLevel={user.level}
              onClose={() => setShowEmotionModal(false)}
              onSelectEmotion={handleSelectEmotion}
            />
          )}

          {showRoomSelector && (
            <RoomSelectorModal
              rooms={rooms}
              currentRoomId={currentRoomId}
              onClose={() => setShowRoomSelector(false)}
              onSelectRoom={(id) => setCurrentRoomId(id)}
              onCreateNewTable={handleCreateNewTable}
            />
          )}

          {showStoreModal && (
            <PremiumStoreModal
              userHearts={user.hearts}
              userMoneyPoints={user.moneyPoints}
              storeHeartClaimTimestamp={user.storeHeartClaimTimestamp}
              onClose={() => setShowStoreModal(false)}
              onAddHearts={handleAddHearts}
              onAddMoneyPoints={handleAddMoneyPoints}
              onClaimDailyFreeHearts={handleClaimDailyFreeHearts}
            />
          )}

          {showSpinBottleModal && (
            <SpinTheBottleModal
              roomPlayers={[
                {
                  id: user.id,
                  name: user.name,
                  age: user.age,
                  gender: user.gender,
                  avatar: user.avatar,
                  level: user.level,
                  league: user.league,
                  kissPoints: user.kissPoints,
                  emotionPoints: user.emotionPoints,
                  admire: user.admire,
                  seatIndex: 2,
                  isOnline: true,
                },
                ...currentRoom.players,
              ]}
              currentUser={user}
              onClose={() => setShowSpinBottleModal(false)}
              onAwardKiss={(targetPlayer) => {
                handleSendKiss(targetPlayer);
              }}
              onOpenGiftForPlayer={(targetPlayer) => {
                setSelectedPlayer(targetPlayer);
                setShowGiftModal(true);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
