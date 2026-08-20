import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Flame, Reply, X, Bookmark } from 'lucide-react';
import { PrivateConversation, PrivateMessage } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { TikTokStreakBadge, TikTokStreakIcon, ChatSendIcon } from './GameIcons';
import { useLanguage } from '../utils/i18n';
import { translateText, detectLanguageLocally } from '../utils/translator';
import { DEFAULT_AVATARS } from '../data/mockData';
import {
  TikTokStreakModal,
  STREAK_MILESTONES,
  isStreakMilestone,
  formatStreakNumber,
} from './TikTokStreakModal';
import { TikTokStreakDetailsModal } from './TikTokStreakDetailsModal';
import { TikTokMessageMenuModal } from './TikTokMessageMenuModal';

function formatTikTokTime(timestamp: number): string {
  if (!timestamp || isNaN(timestamp)) return '';
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();

  if (diffMs < 0) return 'Just now';

  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);

  // Less than 1 minute -> "Just now"
  if (diffMin < 1) {
    return 'Just now';
  }

  // Less than 60 minutes -> "1m ago", "14m ago", etc.
  if (diffMin < 60) {
    return `${diffMin}m ago`;
  }

  // Same calendar day -> "1h ago", "14h ago", etc.
  const isSameDay =
    now.getDate() === date.getDate() &&
    now.getMonth() === date.getMonth() &&
    now.getFullYear() === date.getFullYear();

  if (isSameDay) {
    return `${diffHour}h ago`;
  }

  // Yesterday
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    yesterday.getDate() === date.getDate() &&
    yesterday.getMonth() === date.getMonth() &&
    yesterday.getFullYear() === date.getFullYear();

  if (isYesterday || (diffHour >= 24 && diffHour < 48 && diffMs < 48 * 3600 * 1000)) {
    return 'Yesterday';
  }

  // Earlier dates: e.g. "5 Aug", "14 May"
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = date.getDate();
  const month = months[date.getMonth()];

  if (now.getFullYear() === date.getFullYear()) {
    return `${day} ${month}`;
  }

  return `${day} ${month} ${date.getFullYear()}`;
}

interface PrivateMessagesViewProps {
  conversations: PrivateConversation[];
  activeConversationId?: string;
  userReadStatusEnabled?: boolean;
  onToggleUserReadStatus?: () => void;
  onTogglePartnerReadStatus?: (convId: string) => void;
  onSelectConversation: (convId: string) => void;
  onSendMessage: (convId: string, text: string, replyTo?: { id: string; text: string; senderName: string }) => void;
  onAddReaction?: (convId: string, messageId: string, emoji: string) => void;
  onDeleteMessage?: (convId: string, messageId: string) => void;
  onToggleSaveMessage?: (convId: string, messageId: string) => void;
  onForwardMessage?: (fromConvId: string, toConvId: string, text: string) => void;
  onDeleteConversation?: (convId: string) => void;
  onBlockUser?: (convId: string, partnerId: string) => void;
  onUnblockUser?: (convId: string, partnerId: string) => void;
  onUpdateStreak?: (convId: string, newStreak: number) => void;
  onRestoreStreak?: (convId: string) => void;
}

export const PrivateMessagesView: React.FC<PrivateMessagesViewProps> = ({
  conversations,
  activeConversationId,
  userReadStatusEnabled = true,
  onToggleUserReadStatus,
  onTogglePartnerReadStatus,
  onSelectConversation,
  onSendMessage,
  onAddReaction,
  onDeleteMessage,
  onToggleSaveMessage,
  onForwardMessage,
  onDeleteConversation,
  onBlockUser,
  onUnblockUser,
  onUpdateStreak,
  onRestoreStreak,
}) => {
  const { t, language } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [replyingTo, setReplyingTo] = useState<{ id: string; text: string; senderName: string } | null>(null);
  // Map of message ID -> translated text
  const [translatedMap, setTranslatedMap] = useState<Record<string, string>>({});
  // Map of message ID -> boolean (true = user explicitly wants original text shown)
  const [showOriginalMap, setShowOriginalMap] = useState<Record<string, boolean>>({});
  const [selectedMsgMenu, setSelectedMsgMenu] = useState<PrivateMessage | null>(null);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showBlockConfirm, setShowBlockConfirm] = useState(false);
  const [blockedConvs, setBlockedConvs] = useState<Record<string, boolean>>({});
  const [mutedConvs, setMutedConvs] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // TikTok Streak Modal State
  const [streakModalState, setStreakModalState] = useState<{
    isOpen: boolean;
    type: 'started' | 'milestone' | 'lost';
    streakDays: number;
    partnerName: string;
    partnerAvatar?: string;
  }>({
    isOpen: false,
    type: 'started',
    streakDays: 1,
    partnerName: '',
  });

  // Streak Details Modal (when tapping streak badge or banner)
  const [showStreakDetails, setShowStreakDetails] = useState(false);

  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const longPressTriggeredRef = useRef(false);
  const prevStreaksByConvIdRef = useRef<Record<string, number>>({});

  // Seed existing conversations' streak values so viewing them does not trigger false celebrations
  useEffect(() => {
    conversations.forEach((c) => {
      if (prevStreaksByConvIdRef.current[c.id] === undefined) {
        prevStreaksByConvIdRef.current[c.id] = c.streakDays;
      }
    });
  }, [conversations]);

  const activeConv = conversations.find((c) => c.id === activeConversationId);

  // Determine blocked state for active conversation
  const activeIsBlockedByMe = Boolean(activeConv && (activeConv.isBlockedByMe || blockedConvs[activeConv.id]));
  const activeIsBlockedByPartner = Boolean(activeConv && activeConv.isBlockedByPartner && !activeIsBlockedByMe);
  const activeIsBlocked = activeIsBlockedByMe || activeIsBlockedByPartner;

  // Masked or real display data
  const activeDisplayName = activeIsBlocked ? 'User not found' : (activeConv?.partnerName || 'User');
  const activeDisplayAvatar = activeIsBlocked
    ? (activeConv?.partnerGender === 'Girl' ? DEFAULT_AVATARS.Girl : DEFAULT_AVATARS.Boy)
    : (activeConv?.partnerAvatar || (activeConv?.partnerGender === 'Girl' ? DEFAULT_AVATARS.Girl : DEFAULT_AVATARS.Boy));

  // Check for streak milestones, start, and streak loss ONLY when streak really changes
  useEffect(() => {
    if (!activeConv || activeIsBlocked) return;

    const convId = activeConv.id;
    const curr = activeConv.streakDays;
    const prev = prevStreaksByConvIdRef.current[convId];

    // If conversation was not initialized yet, record it and do not trigger
    if (prev === undefined) {
      prevStreaksByConvIdRef.current[convId] = curr;
      return;
    }

    // Only trigger celebration when the streak truly increases or changes
    if (prev !== curr) {
      // Detect streak start (from 0 to 1)
      if (prev === 0 && curr === 1) {
        setStreakModalState({
          isOpen: true,
          type: 'started',
          streakDays: 1,
          partnerName: activeDisplayName,
          partnerAvatar: activeDisplayAvatar,
        });
      }
      // Detect milestone reached (e.g. 10, 50, 100, 200, 300, 400, etc.)
      else if (curr > 1 && isStreakMilestone(curr) && prev < curr) {
        setStreakModalState({
          isOpen: true,
          type: 'milestone',
          streakDays: curr,
          partnerName: activeDisplayName,
          partnerAvatar: activeDisplayAvatar,
        });
      }
      // Detect streak lost (from > 0 to 0)
      else if (prev > 0 && curr === 0) {
        setStreakModalState({
          isOpen: true,
          type: 'lost',
          streakDays: prev,
          partnerName: activeDisplayName,
          partnerAvatar: activeDisplayAvatar,
        });
      }

      prevStreaksByConvIdRef.current[convId] = curr;
    }
  }, [activeConv?.id, activeConv?.streakDays, activeIsBlocked, activeDisplayName, activeDisplayAvatar]);

  // Auto-translate messages across all conversations into active language
  useEffect(() => {
    let isMounted = true;
    const newMap: Record<string, string> = {};

    const runTranslations = async () => {
      for (const conv of conversations) {
        for (const m of conv.messages) {
          if (m.senderId !== 'user') {
            const detected = detectLanguageLocally(m.text);
            if (detected === language) {
              newMap[m.id] = m.text;
            } else {
              const res = await translateText(m.id, m.text, language);
              if (res && res.translatedText) {
                newMap[m.id] = res.translatedText;
              }
            }
          }
        }
      }
      if (isMounted) {
        setTranslatedMap((prev) => ({ ...prev, ...newMap }));
      }
    };

    runTranslations();

    return () => {
      isMounted = false;
    };
  }, [conversations, language]);

  const isLongPressActiveRef = useRef<boolean>(false);
  const chatInputRef = useRef<HTMLInputElement | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversationId || activeIsBlocked) return;
    soundFX.playClick();
    triggerHaptic('medium');
    onSendMessage(activeConversationId, inputText.trim(), replyingTo || undefined);
    setInputText('');
    setReplyingTo(null);
  };

  const handleUnblock = () => {
    if (!activeConv) return;
    soundFX.playClick();
    triggerHaptic('light');
    setBlockedConvs((prev) => ({
      ...prev,
      [activeConv.id]: false,
    }));
    if (onUnblockUser) {
      onUnblockUser(activeConv.id, activeConv.partnerId);
    }
    triggerToast('Unblocked user');
  };

  const handleConfirmBlock = () => {
    if (!activeConv) return;
    setShowBlockConfirm(false);
    soundFX.playClick();
    triggerHaptic('heavy');
    setBlockedConvs((prev) => ({
      ...prev,
      [activeConv.id]: true,
    }));
    if (onBlockUser) {
      onBlockUser(activeConv.id, activeConv.partnerId);
    }
    triggerToast('Blocked user');
  };

  const handleMsgTouchStart = (e: React.TouchEvent, msg: PrivateMessage) => {
    longPressTriggeredRef.current = false;
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (e.touches && e.touches.length > 0) {
      startPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    longPressTimerRef.current = setTimeout(() => {
      longPressTriggeredRef.current = true;
      soundFX.playClick();
      triggerHaptic('selection');
      setSelectedMsgMenu(msg);
    }, 480);
  };

  const handleMsgTouchMove = (e: React.TouchEvent) => {
    if (!startPosRef.current || !e.touches || e.touches.length === 0) return;
    const dx = Math.abs(e.touches[0].clientX - startPosRef.current.x);
    const dy = Math.abs(e.touches[0].clientY - startPosRef.current.y);
    if (dx > 10 || dy > 10) {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = null;
      }
    }
  };

  const handleMsgTouchEnd = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    startPosRef.current = null;
  };

  const handleMsgMouseDown = (e: React.MouseEvent, msg: PrivateMessage) => {
    if (e.button !== 0) return; // Left click only
    longPressTriggeredRef.current = false;
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    startPosRef.current = { x: e.clientX, y: e.clientY };
    longPressTimerRef.current = setTimeout(() => {
      longPressTriggeredRef.current = true;
      soundFX.playClick();
      triggerHaptic('selection');
      setSelectedMsgMenu(msg);
    }, 480);
  };

  const handleMsgMouseMove = (e: React.MouseEvent) => {
    if (!startPosRef.current) return;
    const dx = Math.abs(e.clientX - startPosRef.current.x);
    const dy = Math.abs(e.clientY - startPosRef.current.y);
    if (dx > 10 || dy > 10) {
      if (longPressTimerRef.current) {
        clearTimeout(longPressTimerRef.current);
        longPressTimerRef.current = null;
      }
    }
  };

  const handleMsgMouseUp = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    startPosRef.current = null;
  };

  const handleMsgClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (longPressTriggeredRef.current) {
      longPressTriggeredRef.current = false;
    }
    // Regular short tap does not open long-press menu
  };

  const handleMsgContextMenu = (e: React.MouseEvent, msg: PrivateMessage) => {
    e.preventDefault();
    e.stopPropagation();
    soundFX.playClick();
    triggerHaptic('selection');
    setSelectedMsgMenu(msg);
  };

  const handleTranslateToggle = async (msg: PrivateMessage) => {
    soundFX.playClick();
    triggerHaptic('light');

    const isShowingOriginal = Boolean(showOriginalMap[msg.id]);
    if (!isShowingOriginal && translatedMap[msg.id]) {
      // Toggle to show original text
      setShowOriginalMap((prev) => ({ ...prev, [msg.id]: true }));
      return;
    }

    if (isShowingOriginal) {
      // Toggle back to show translated text
      setShowOriginalMap((prev) => ({ ...prev, [msg.id]: false }));
      return;
    }

    // If not yet translated, fetch translation and show
    try {
      const res = await translateText(msg.id, msg.text, language);
      let translated = res.translatedText;
      if (!translated || translated === msg.text) {
        const altLang = language === 'en' ? 'es' : 'en';
        const altRes = await translateText(msg.id, msg.text, altLang);
        translated = altRes.translatedText || `[Translated] ${msg.text}`;
      }
      setTranslatedMap((prev) => ({ ...prev, [msg.id]: translated }));
      setShowOriginalMap((prev) => ({ ...prev, [msg.id]: false }));
    } catch {
      // Silent error handling
    }
  };

  const handleCopyMessage = (msg: PrivateMessage) => {
    soundFX.playClick();
    triggerHaptic('light');
    const isShowingOriginal = Boolean(showOriginalMap[msg.id]);
    const textToCopy = (!isShowingOriginal && translatedMap[msg.id]) ? translatedMap[msg.id] : msg.text;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(textToCopy);
    }
  };

  const handleDeleteMessage = (msgId: string, alsoDeleteForPartner: boolean) => {
    if (!activeConv) return;
    if (onDeleteMessage) {
      onDeleteMessage(activeConv.id, msgId);
    }
    triggerToast(alsoDeleteForPartner ? `Deleted for you and ${activeConv.partnerName}` : 'Message deleted');
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#687C97] text-white select-none overflow-hidden relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#203247] text-white text-xs px-4 py-2 rounded-full shadow-2xl z-50 border-2 border-white/80 font-black tracking-wide"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conversation List View */}
      {!activeConv ? (
        <div className="flex-1 overflow-y-auto px-3.5 py-2 space-y-1 bg-[#687C97]">
          {/* Header */}
          <div className="flex items-center justify-between pt-1 pb-3 px-1">
            <h2
              className="text-xl font-black text-white tracking-wider uppercase drop-shadow"
              style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
            >
              {t('messages_title', 'MESSAGES')}
            </h2>
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-[#203247] text-[#38BDF8] border border-white/20 font-black px-3 py-1 rounded-full shadow-sm">
                {conversations.length} {t('chats_count', 'CHATS')}
              </span>
            </div>
          </div>

          {/* DM Chat List */}
          <div className="space-y-2">
            {conversations.map((conv) => {
              const isBlockedByMe = Boolean(conv.isBlockedByMe || blockedConvs[conv.id]);
              const isBlockedByPartner = Boolean(conv.isBlockedByPartner && !isBlockedByMe);
              const isBlocked = isBlockedByMe || isBlockedByPartner;

              const displayName = isBlocked ? 'User not found' : conv.partnerName;
              const displayAvatar = isBlocked
                ? (conv.partnerGender === 'Girl' ? DEFAULT_AVATARS.Girl : DEFAULT_AVATARS.Boy)
                : conv.partnerAvatar;

              const lastMsg = conv.messages.length > 0 ? conv.messages[conv.messages.length - 1] : null;

              let previewText = '';

              if (isBlockedByMe) {
                previewText = 'You blocked this account';
              } else if (isBlockedByPartner) {
                previewText = 'User not found';
              } else {
                previewText = conv.isOnline
                  ? t('active_now', 'Active now')
                  : conv.statusText && conv.statusText !== 'Active now'
                  ? conv.statusText
                  : conv.lastActive && conv.lastActive !== 'Offline'
                  ? conv.lastActive.startsWith('Last seen') || conv.lastActive.startsWith('Active')
                    ? conv.lastActive
                    : `Last seen ${conv.lastActive}`
                  : 'Last seen recently';

                if (lastMsg) {
                  if (lastMsg.senderId === 'user') {
                    const convBothReadStatusEnabled =
                      (userReadStatusEnabled !== false) && (conv.partnerReadStatusEnabled !== false);
                    const isSeen = lastMsg.status === 'read' && convBothReadStatusEnabled;
                    const statusText = isSeen ? 'Seen' : 'Sent';
                    previewText = `You: ${lastMsg.text} · ${statusText}`;
                  } else {
                    // Show translated text in preview if available
                    previewText = translatedMap[lastMsg.id] || lastMsg.text;
                  }
                }
              }

              const isUnread = !isBlocked && conv.unreadCount > 0;

              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('light');
                    onSelectConversation(conv.id);
                  }}
                  className="py-2.5 px-3 flex items-center space-x-3 bg-[#DCEBFF] hover:bg-white border-2 border-white rounded-2xl shadow-[0_3px_8px_rgba(0,0,0,0.15)] transition-all cursor-pointer active:scale-[0.98]"
                >
                  {/* Avatar */}
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <img
                      src={displayAvatar}
                      alt={displayName}
                      className="w-full h-full rounded-full object-cover border-2 border-white shadow-sm bg-zinc-800"
                      referrerPolicy="no-referrer"
                    />
                    {!isBlocked && conv.isOnline && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#22C55E] rounded-full border-2 border-white shadow-sm" />
                    )}
                  </div>

                  {/* Middle Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center space-x-1.5">
                      <h4 className="text-sm font-black text-[#1C3252] truncate tracking-tight">
                        {displayName}
                      </h4>

                      {/* Clean Inline Streak Badge (Hidden when blocked) */}
                      {!isBlocked && conv.streakDays > 0 && (
                        <TikTokStreakBadge streak={conv.streakDays} size="md" />
                      )}
                    </div>

                    <p className={`text-xs truncate mt-0.5 leading-tight ${
                      isUnread ? 'text-[#0F172A] font-black' : 'text-[#486581] font-semibold'
                    }`}>
                      {previewText}
                    </p>
                  </div>

                  {/* Right: Timestamp & Unread Dot */}
                  <div className="flex flex-col items-end space-y-1 flex-shrink-0 pl-1">
                    {lastMsg && (
                      <span className="text-[10.5px] text-[#627D98] font-bold">
                        {formatTikTokTime(lastMsg.timestamp)}
                      </span>
                    )}
                    {isUnread && (
                      <div className="w-3 h-3 bg-[#22C55E] rounded-full border-2 border-white shadow-sm flex-shrink-0" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Active Chat View */
        <div className="flex-1 flex flex-col h-full relative bg-[#687C97]">
          {/* Header */}
          <div className="p-3 bg-gradient-to-b from-[#485B74] to-[#37475C] border-b-2 border-[#263547] shadow-md flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  setShowMoreMenu(false);
                  onSelectConversation('');
                }}
                aria-label="Back"
                className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#283e58] border border-white/30 text-white flex items-center justify-center cursor-pointer transition-transform active:scale-95 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.8] text-white" />
              </button>

              <div className="flex items-center space-x-2.5">
                <div className="relative w-9 h-9 flex-shrink-0">
                  <img
                    src={activeDisplayAvatar}
                    alt={activeDisplayName}
                    className="w-full h-full rounded-full object-cover border-2 border-white bg-zinc-800 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  {!activeIsBlocked && activeConv.isOnline && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#22C55E] rounded-full border-2 border-white shadow-sm" />
                  )}
                </div>

                <div>
                  <h4 className="text-sm font-black text-white flex items-center space-x-1.5">
                    <span>{activeDisplayName}</span>
                    {!activeIsBlocked && activeConv.streakDays > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playClick();
                          triggerHaptic('light');
                          setShowStreakDetails(true);
                        }}
                        className="inline-flex items-center hover:opacity-80 transition-opacity cursor-pointer active:scale-95"
                        title={`${activeConv.streakDays}-day streak · Tap for details`}
                      >
                        <TikTokStreakBadge streak={activeConv.streakDays} size="sm" />
                      </button>
                    )}
                  </h4>
                  {!activeIsBlocked && (
                    <p className="text-[11px] font-bold flex items-center leading-none mt-0.5 text-zinc-300">
                      {activeConv.isOnline ? (
                        <span className="text-[#4ADE80] font-black">{t('active_now', 'Active now')}</span>
                      ) : (
                        <span className="text-zinc-300">
                          {activeConv.statusText && activeConv.statusText !== 'Active now'
                            ? activeConv.statusText
                            : activeConv.lastActive && activeConv.lastActive !== 'Offline'
                            ? activeConv.lastActive.startsWith('Last seen')
                              ? activeConv.lastActive
                              : `Last seen ${activeConv.lastActive}`
                            : 'Last seen recently'}
                        </span>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Top-Right Menu "..." */}
            <div className="relative">
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className="w-8 h-8 rounded-xl bg-[#203247] hover:bg-[#283e58] border border-white/30 text-white flex items-center justify-center cursor-pointer transition-transform active:scale-95 shadow-sm"
                aria-label="Chat options"
                title="Options"
              >
                <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </button>

              <AnimatePresence>
                {showMoreMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowMoreMenu(false)}
                    />

                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: -4 }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      className="absolute right-0 top-10 w-48 bg-[#203247] border-2 border-white/80 rounded-2xl shadow-2xl py-1 z-50 overflow-hidden"
                    >
                      {!activeIsBlocked && (
                        <>
                          <button
                            onClick={() => {
                              setShowMoreMenu(false);
                              soundFX.playClick();
                              triggerHaptic('light');
                              setShowStreakDetails(true);
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between"
                          >
                            <span className="flex items-center space-x-1.5">
                              <TikTokStreakIcon className="w-4 h-4" />
                              <span>Streak details</span>
                            </span>
                          </button>

                          <div className="h-[1px] bg-white/10 mx-3" />

                          <button
                            onClick={() => {
                              const isCurrentlyMuted = !mutedConvs[activeConv.id];
                              setMutedConvs((prev) => ({
                                ...prev,
                                [activeConv.id]: !isCurrentlyMuted,
                              }));
                              setShowMoreMenu(false);
                              soundFX.playClick();
                              triggerHaptic('light');
                              triggerToast(
                                isCurrentlyMuted
                                  ? `Unmuted ${activeDisplayName}`
                                  : `Muted notifications from ${activeDisplayName}`
                              );
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between"
                          >
                            <span>{mutedConvs[activeConv.id] ? 'Unmute messages' : 'Mute messages'}</span>
                          </button>

                          <div className="h-[1px] bg-white/10 mx-3" />

                          <button
                            onClick={() => {
                              setShowMoreMenu(false);
                              soundFX.playClick();
                              triggerHaptic('light');
                              if (onToggleUserReadStatus) {
                                onToggleUserReadStatus();
                              }
                              triggerToast(
                                userReadStatusEnabled
                                  ? 'Read status turned off'
                                  : 'Read status turned on'
                              );
                            }}
                            className="w-full text-left px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between"
                          >
                            <span>Read status</span>
                            <span className="text-xs text-amber-300 font-black">
                              {userReadStatusEnabled ? 'On' : 'Off'}
                            </span>
                          </button>

                          <div className="h-[1px] bg-white/10 mx-3" />
                        </>
                      )}

                      {activeIsBlockedByMe ? (
                        <button
                          onClick={() => {
                            setShowMoreMenu(false);
                            handleUnblock();
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <span>Unblock</span>
                        </button>
                      ) : !activeIsBlockedByPartner ? (
                        <button
                          onClick={() => {
                            setShowMoreMenu(false);
                            soundFX.playClick();
                            triggerHaptic('medium');
                            setShowBlockConfirm(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-xs font-bold text-[#FF4D6D] hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <span>Block</span>
                        </button>
                      ) : null}

                      <div className="h-[1px] bg-white/10 mx-3" />

                      <button
                        onClick={() => {
                          setShowMoreMenu(false);
                          soundFX.playClick();
                          triggerHaptic('medium');
                          triggerToast(`Reported ${activeDisplayName}`);
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-zinc-300 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <span>Report</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Subway Surfers In-Conversation Streak Top Banner */}
          {!activeIsBlocked && activeConv.streakDays > 0 && (
            <div
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                setShowStreakDetails(true);
              }}
              className="mx-3 my-2 py-2 px-3.5 rounded-2xl bg-[#DCEBFF] border-2 border-white shadow-md flex items-center justify-between cursor-pointer transition-all active:scale-[0.99] group text-[#1C3252]"
            >
              <div className="flex items-center space-x-2.5">
                <motion.div
                  animate={{ scale: [1, 1.15, 1], rotate: [0, -3, 3, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <TikTokStreakIcon className="w-6 h-6 filter drop-shadow" />
                </motion.div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs font-black text-[#1C3252] tracking-tight">
                      {formatStreakNumber(activeConv.streakDays)}-Day Streak
                    </span>
                    <span className="text-[10px] font-black text-white bg-[#FF5000] px-2 py-0.5 rounded-full flex items-center space-x-0.5 shadow-xs">
                      <span>ACTIVE</span>
                      <Flame className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <p className="text-[11px] text-[#486581] font-bold leading-tight mt-0.5">
                    Send a message daily to keep your flame burning
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-[#0284C7] font-black">
                <span className="text-xs">VIEW</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </div>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-gradient-to-b from-[#485B74] to-[#37475C]">
            {/* In-Feed Streak Notification Pill */}
            {!activeIsBlocked && activeConv.streakDays > 0 && (
              <div className="my-2 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('light');
                    setShowStreakDetails(true);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#203247] hover:bg-[#283e58] border-2 border-white/70 text-center shadow-md flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <TikTokStreakIcon className="w-4 h-4" />
                  <span className="text-[11px] font-black text-amber-300">
                    {activeConv.streakDays === 1
                      ? `🔥 You and ${activeDisplayName} started a streak!`
                      : `🔥 ${formatStreakNumber(activeConv.streakDays)}-day streak active with ${activeDisplayName}`}
                  </span>
                </button>
              </div>
            )}

            {activeConv.messages.map((m) => {
              const isSelf = m.senderId === 'user';
              const isShowingOriginal = Boolean(showOriginalMap[m.id]);
              const displayText = (!isSelf && !isShowingOriginal && translatedMap[m.id]) ? translatedMap[m.id] : m.text;

              const reactionList = m.reactions ? Object.values(m.reactions) : [];
              const uniqueReactions = Array.from(new Set(reactionList));

              const activeBothReadStatusEnabled =
                (userReadStatusEnabled !== false) && (activeConv.partnerReadStatusEnabled !== false);
              const isSeen = m.status === 'read' && activeBothReadStatusEnabled;

              return (
                <div
                  key={m.id}
                  onTouchStart={(e) => handleMsgTouchStart(e, m)}
                  onTouchMove={handleMsgTouchMove}
                  onTouchEnd={handleMsgTouchEnd}
                  onTouchCancel={handleMsgTouchEnd}
                  onMouseDown={(e) => handleMsgMouseDown(e, m)}
                  onMouseMove={handleMsgMouseMove}
                  onMouseUp={handleMsgMouseUp}
                  onClick={handleMsgClick}
                  onContextMenu={(e) => handleMsgContextMenu(e, m)}
                  className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'} cursor-pointer group select-none`}
                >
                  <div
                    className={`max-w-[80%] px-[14px] py-[10px] rounded-2xl text-xs leading-snug relative transition-all active:scale-[0.98] ${
                      isSelf
                        ? 'bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white border-2 border-white/80 rounded-tr-sm shadow-[0_3px_10px_rgba(34,197,94,0.35)] font-bold'
                        : 'bg-[#DCEBFF] text-[#1C3252] border-2 border-white rounded-tl-sm shadow-[0_3px_10px_rgba(0,0,0,0.15)] font-semibold'
                    }`}
                  >
                    {/* Reply quote banner */}
                    {m.replyTo && (
                      <div className="mb-2 px-2.5 py-1 rounded-xl bg-black/20 border-l-[3px] border-white text-[11px] leading-snug">
                        <span className="font-black text-amber-300 block">
                          {m.replyTo.senderName}
                        </span>
                        <span className="opacity-90 truncate block text-white font-medium">
                          {m.replyTo.text}
                        </span>
                      </div>
                    )}

                    <span>{displayText}</span>

                    {/* Reactions display */}
                    {uniqueReactions.length > 0 && (
                      <div
                        className={`absolute -bottom-2.5 ${
                          isSelf ? 'right-2' : 'left-2'
                        } flex items-center bg-[#203247] border-2 border-white/80 rounded-full px-1.5 py-0.5 shadow-lg space-x-0.5 z-10`}
                      >
                        {uniqueReactions.map((emoji) => (
                          <span key={emoji} className="text-xs leading-none">
                            {emoji}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Message status line */}
                  <div className="flex items-center space-x-1 mt-1 px-1 text-[10px] text-zinc-300 font-bold">
                    <span>{formatTikTokTime(m.timestamp)}</span>
                    {isSelf && (
                      <span className={isSeen ? 'text-[#4ADE80] font-black' : 'text-zinc-300 font-medium'}>
                        · {isSeen ? 'Seen' : 'Sent'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Replying Banner */}
          {replyingTo && (
            <div className="px-4 py-2 bg-[#203247] border-t-2 border-[#1E2B3A] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Reply className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-xs font-bold text-white">
                  Replying to <span className="text-[#38BDF8] font-black">{replyingTo.senderName}</span>: "{replyingTo.text}"
                </span>
              </div>
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Block User Confirmation Dialog */}
          <AnimatePresence>
            {showBlockConfirm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="w-full max-w-[310px] bg-[#203247] border-2 border-white rounded-3xl overflow-hidden shadow-2xl text-center"
                >
                  <div className="pt-6 pb-5 px-6">
                    <h3 className="text-[17px] font-black text-white mb-2 leading-snug uppercase">
                      Block {activeConv.partnerName}?
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
                      They will not be able to message you or find your profile.
                    </p>
                  </div>

                  <div className="h-[2px] bg-white/20 w-full" />

                  <div className="grid grid-cols-2 divide-x-2 divide-white/20">
                    <button
                      type="button"
                      onClick={() => {
                        setShowBlockConfirm(false);
                        soundFX.playClick();
                      }}
                      className="py-3 text-xs font-black text-white hover:bg-white/10 transition-colors cursor-pointer uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmBlock}
                      className="py-3 text-xs font-black text-[#EF4444] hover:bg-white/10 transition-colors cursor-pointer uppercase"
                    >
                      Block
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Bottom Area */}
          {activeIsBlockedByMe ? (
            <div className="p-4 bg-[#203247] border-t-2 border-[#1E2B3A] text-center flex flex-col items-center">
              <h4 className="text-sm font-black text-white mb-1 uppercase">
                You blocked this account
              </h4>
              <p className="text-xs text-zinc-300 max-w-[280px] leading-relaxed mb-3 font-semibold">
                You will not be able to message this person until you unblock them.
              </p>
              <div className="flex items-center space-x-3 w-full max-w-[320px]">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('medium');
                    if (onDeleteConversation) {
                      onDeleteConversation(activeConv.id);
                    }
                    onSelectConversation('');
                    triggerToast('Deleted chat');
                  }}
                  className="flex-1 py-2 px-3 rounded-2xl bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-black text-xs transition-colors cursor-pointer active:scale-95 shadow-md uppercase"
                >
                  Delete chat
                </button>
                <button
                  type="button"
                  onClick={handleUnblock}
                  className="flex-1 py-2 px-3 rounded-2xl bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white font-black text-xs transition-colors cursor-pointer active:scale-95 shadow-md uppercase"
                >
                  Unblock
                </button>
              </div>
            </div>
          ) : activeIsBlockedByPartner ? (
            <div className="p-4 bg-[#203247] border-t-2 border-[#1E2B3A] text-center flex flex-col items-center">
              <h4 className="text-sm font-black text-white mb-1 uppercase">
                You cannot message this account
              </h4>
              <div className="flex items-center space-x-3 w-full max-w-[320px] mt-2">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('medium');
                    if (onDeleteConversation) {
                      onDeleteConversation(activeConv.id);
                    }
                    onSelectConversation('');
                    triggerToast('Deleted chat');
                  }}
                  className="w-full py-2 px-3 rounded-2xl bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white font-black text-xs transition-colors cursor-pointer active:scale-95 shadow-md uppercase"
                >
                  Delete chat
                </button>
              </div>
            </div>
          ) : (
            /* Message Input Bar exactly like TikTok */
            <form onSubmit={handleSend} className="p-3 bg-[#263547] border-t-2 border-[#1E2B3A]">
              <div className="relative flex items-center w-full bg-[#1A2533] focus-within:bg-[#151E2A] rounded-full border border-white/20 pl-4 pr-1.5 py-1.5 transition-colors shadow-inner">
                <input
                  ref={chatInputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    replyingTo
                      ? `Reply to ${replyingTo.senderName}...`
                      : t('write_message_dm', 'Write a message here')
                  }
                  className="flex-1 bg-transparent text-xs font-semibold text-white placeholder-[#829AB1] focus:outline-none pr-2"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    inputText.trim()
                      ? 'bg-[#22C55E] text-white hover:bg-[#16A34A] cursor-pointer shadow-md active:scale-95'
                      : 'bg-zinc-700/50 text-zinc-400 cursor-not-allowed opacity-50'
                  }`}
                  title={t('send', 'Send')}
                >
                  <ChatSendIcon className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TIKTOK MESSAGE CONTEXT MENU (Reaction Bar + Reply, Forward, Copy, Translate / Show original, Delete, Report) */}
      {activeConv && (
        <TikTokMessageMenuModal
          isOpen={Boolean(selectedMsgMenu)}
          message={selectedMsgMenu}
          conversation={activeConv}
          allConversations={conversations.filter((c) => c.id !== activeConv.id)}
          isTranslated={Boolean(selectedMsgMenu && !showOriginalMap[selectedMsgMenu.id] && translatedMap[selectedMsgMenu.id])}
          onClose={() => setSelectedMsgMenu(null)}
          onSelectReaction={(msgId, emoji) => {
            if (onAddReaction) {
              onAddReaction(activeConv.id, msgId, emoji);
            }
          }}
          onReply={(msg) => {
            const senderName = msg.senderId === 'user' ? 'You' : activeDisplayName;
            setReplyingTo({
              id: msg.id,
              text: msg.text,
              senderName,
            });
            chatInputRef.current?.focus();
            triggerToast(`Replying to ${senderName}`);
          }}
          onForward={(targetConvId, text) => {
            const targetConv = conversations.find((c) => c.id === targetConvId);
            if (onForwardMessage) {
              onForwardMessage(activeConv.id, targetConvId, text);
            } else {
              onSendMessage(targetConvId, text);
            }
            triggerToast(targetConv ? `Forwarded to ${targetConv.partnerName}` : 'Forwarded message');
          }}
          onCopy={(msg) => {
            handleCopyMessage(msg);
          }}
          onTranslateToggle={(msg) => {
            handleTranslateToggle(msg);
          }}
          onDelete={(msgId, alsoDeleteForPartner) => {
            handleDeleteMessage(msgId, alsoDeleteForPartner);
          }}
          onReport={(msgId, reason) => {
            triggerToast(`Report submitted: ${reason}`);
          }}
        />
      )}

      {/* Global TikTok Streak Celebration / Start / Lost Modal */}
      <TikTokStreakModal
        isOpen={streakModalState.isOpen}
        type={streakModalState.type}
        streakDays={streakModalState.streakDays}
        partnerName={streakModalState.partnerName}
        partnerAvatar={streakModalState.partnerAvatar}
        onClose={() => setStreakModalState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* In-Chat Streak Details & Milestone Explorer Modal */}
      {activeConv && (
        <TikTokStreakDetailsModal
          isOpen={showStreakDetails}
          streakDays={activeConv.streakDays}
          partnerName={activeDisplayName}
          partnerAvatar={activeDisplayAvatar}
          onClose={() => setShowStreakDetails(false)}
          onTestMilestone={(milestone) => {
            setShowStreakDetails(false);
            if (onUpdateStreak) {
              onUpdateStreak(activeConv.id, milestone);
            }
            setStreakModalState({
              isOpen: true,
              type: milestone === 1 ? 'started' : 'milestone',
              streakDays: milestone,
              partnerName: activeDisplayName,
              partnerAvatar: activeDisplayAvatar,
            });
          }}
          onTestStreakLost={() => {
            setShowStreakDetails(false);
            const prev = activeConv.streakDays > 0 ? activeConv.streakDays : 10;
            if (onUpdateStreak) {
              onUpdateStreak(activeConv.id, 0);
            }
            setStreakModalState({
              isOpen: true,
              type: 'lost',
              streakDays: prev,
              partnerName: activeDisplayName,
              partnerAvatar: activeDisplayAvatar,
            });
          }}
          onRestoreStreak={() => {
            if (onRestoreStreak) {
              onRestoreStreak(activeConv.id);
            } else if (onUpdateStreak) {
              onUpdateStreak(activeConv.id, 1);
            }
            setShowStreakDetails(false);
            setStreakModalState({
              isOpen: true,
              type: 'started',
              streakDays: 1,
              partnerName: activeDisplayName,
              partnerAvatar: activeDisplayAvatar,
            });
          }}
        />
      )}
    </div>
  );
};


