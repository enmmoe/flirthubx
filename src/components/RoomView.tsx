import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Room, RoomPlayer, User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { Bottle3D } from './Bottle3D';
import { PlayerCard } from './PlayerCard';
import { EmotionGameIcon, ChatSendIcon } from './GameIcons';
import { useLanguage } from '../utils/i18n';
import { translateText, detectLanguageLocally } from '../utils/translator';

interface RoomViewProps {
  room: Room;
  user: User;
  blockedUserIds?: string[];
  onSelectPlayer: (player: RoomPlayer | Partial<User>) => void;
  onSendChatMessage: (text: string) => void;
  onOpenEmotions: () => void;
  onOpenSpinBottle: () => void;
  onSendKiss?: (recipient: RoomPlayer | Partial<User>) => void;
  onAwardKissPoints?: (playerAId: string, playerBId: string, ptsA: number, ptsB: number, logText?: string) => void;
}

interface SeatPos {
  top: string;
  left: string;
  angle: number;
}

/**
 * Seat positions matching the reference UI table layout:
 * 7 players around the table
 */
function getSeatPositions(count: number): SeatPos[] {
  if (count <= 7) {
    return [
      { top: '16%', left: '22%', angle: 220 },  // Top Left: Boy, 20
      { top: '16%', left: '78%', angle: 320 },  // Top Right: OBERON, 20
      { top: '46%', left: '16%', angle: 180 },  // Mid Left: TABAHI, 78
      { top: '78%', left: '18%', angle: 130 },  // Bottom Left: ._-AVI-_
      { top: '84%', left: '42%', angle: 100 },  // Bottom Mid-Left: ,, 19
      { top: '84%', left: '62%', angle: 80 },   // Bottom Mid-Right: xxMADHAV, 98
      { top: '78%', left: '84%', angle: 40 },   // Bottom Right: BLACK ROS, 22
    ];
  }

  // Fallback for > 7 players
  const positions: SeatPos[] = [];
  for (let i = 0; i < count; i++) {
    const theta = (i * (2 * Math.PI) / count) - (Math.PI / 2);
    const rx = 36;
    const ry = 34;
    const centerX = 50;
    const centerY = 48;

    const leftPct = centerX + rx * Math.cos(theta);
    const topPct = centerY + ry * Math.sin(theta);

    let deg = (theta * (180 / Math.PI)) + 90;
    if (deg < 0) deg += 360;

    positions.push({
      top: `${topPct.toFixed(1)}%`,
      left: `${leftPct.toFixed(1)}%`,
      angle: Math.round(deg),
    });
  }
  return positions;
}

export const RoomView: React.FC<RoomViewProps> = ({
  room,
  user,
  blockedUserIds = [],
  onSelectPlayer,
  onSendChatMessage,
  onOpenEmotions,
  onAwardKissPoints,
}) => {
  const { t, language } = useLanguage();
  const [chatInput, setChatInput] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [bottleAngle, setBottleAngle] = useState(220);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // Match / Decision State Machine
  // 'idle' | 'decision' | 'kiss_animation' | 'outcome'
  const [matchPhase, setMatchPhase] = useState<'idle' | 'decision' | 'kiss_animation' | 'outcome'>('idle');
  const [matchedPlayerA, setMatchedPlayerA] = useState<RoomPlayer | null>(null);
  const [matchedPlayerB, setMatchedPlayerB] = useState<RoomPlayer | null>(null);
  const [countdown, setCountdown] = useState<number>(10);
  const [decisionA, setDecisionA] = useState<'KISS' | 'NAH' | null>(null);
  const [decisionB, setDecisionB] = useState<'KISS' | 'NAH' | null>(null);
  const [outcomeMessage, setOutcomeMessage] = useState<string | null>(null);

  // Translation State
  const [translatedMessages, setTranslatedMessages] = useState<Record<string, string>>({});
  // Map of messageId -> boolean (true = user explicitly toggled to show original)
  const [showOriginalMap, setShowOriginalMap] = useState<Record<string, boolean>>({});
  const [translatingMsgIds, setTranslatingMsgIds] = useState<Record<string, boolean>>({});

  const chatScrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const botDecisionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-translate incoming room chat messages
  useEffect(() => {
    if (!room.chatMessages || room.chatMessages.length === 0) return;

    let isMounted = true;
    const newTranslations: Record<string, string> = {};

    const runTranslations = async () => {
      for (const msg of room.chatMessages) {
        if (msg.senderId !== user.id) {
          const original = msg.originalText || msg.text;
          const detected = detectLanguageLocally(original);
          if (detected === language) {
            newTranslations[msg.id] = original;
          } else {
            const res = await translateText(msg.id, original, language);
            if (res && res.translatedText) {
              newTranslations[msg.id] = res.translatedText;
            }
          }
        }
      }
      if (isMounted) {
        setTranslatedMessages((prev) => ({ ...prev, ...newTranslations }));
      }
    };

    runTranslations();

    return () => {
      isMounted = false;
    };
  }, [room.chatMessages, language, user.id]);

  // Synchronized room players with live user profile data
  const allPlayers = useMemo(() => {
    const rawList = room.players && room.players.length > 0 ? room.players : [];
    const hasSelf = rawList.some((p) => p.id === user.id || p.id === 'p-self' || p.id === 'p-boy');

    if (hasSelf) {
      return rawList.map((p) => {
        if (p.id === user.id || p.id === 'p-self' || p.id === 'p-boy') {
          return {
            ...p,
            id: user.id,
            name: user.name || 'Player',
            age: user.age || p.age || 20,
            gender: user.gender || p.gender,
            avatar: user.avatar || p.avatar,
            equippedFrame: user.equippedFrame || 'none',
            frameStyle: user.equippedFrame || 'none',
            level: user.level || p.level || 1,
            league: user.league || p.league || 'Bronze',
            isOnline: true,
          };
        }
        return p;
      });
    }

    const selfPlayer: RoomPlayer = {
      id: user.id,
      name: user.name || 'Player',
      age: user.age || 20,
      gender: user.gender,
      avatar: user.avatar,
      level: user.level || 1,
      league: user.league || 'Bronze',
      kissPoints: 0,
      emotionPoints: user.emotionPoints || 0,
      admire: user.admire || 0,
      seatIndex: 0,
      isOnline: true,
      equippedFrame: user.equippedFrame || 'none',
      frameStyle: user.equippedFrame || 'none',
    };

    return [selfPlayer, ...rawList];
  }, [room.players, user]);

  const seatLayouts = getSeatPositions(allPlayers.length);
  const preferredLang = user.preferredLanguage || 'en';

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [room.chatMessages]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (botDecisionTimeoutRef.current) clearTimeout(botDecisionTimeoutRef.current);
    };
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    soundFX.playClick();
    triggerHaptic('light');
    onSendChatMessage(chatInput.trim());
    setChatInput('');
  };

  /**
   * Reset the game state immediately back to idle and return avatars to seats
   */
  const resetGameState = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (botDecisionTimeoutRef.current) clearTimeout(botDecisionTimeoutRef.current);
    setMatchPhase('idle');
    setMatchedPlayerA(null);
    setMatchedPlayerB(null);
    setSelectedPlayerId(null);
    setDecisionA(null);
    setDecisionB(null);
    setOutcomeMessage(null);
  };

  /**
   * Handle Bottle Spin Click
   */
  const handleSpinTableBottle = async () => {
    if (isSpinning || matchPhase !== 'idle' || allPlayers.length < 2) return;

    setIsSpinning(true);
    setSelectedPlayerId(null);
    setMatchedPlayerA(null);
    setMatchedPlayerB(null);
    soundFX.playSpin();
    triggerHaptic('heavy');

    const eligibleTargets = allPlayers.filter((p) => p.id !== user.id);
    if (eligibleTargets.length === 0) {
      setTimeout(() => setIsSpinning(false), 1500);
      return;
    }

    const playerA = allPlayers.find((p) => p.id === user.id) || allPlayers[0];
    const targetPlayer = eligibleTargets[Math.floor(Math.random() * eligibleTargets.length)];
    const targetIndex = allPlayers.findIndex((p) => p.id === targetPlayer.id);
    const targetSeatAngle = seatLayouts[targetIndex % seatLayouts.length].angle;

    const extraRounds = (4 + Math.floor(Math.random() * 3)) * 360;
    const finalAngle = bottleAngle + extraRounds + targetSeatAngle;

    setBottleAngle(finalAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedPlayerId(targetPlayer.id);
      setMatchedPlayerA(playerA);
      setMatchedPlayerB(targetPlayer);
      soundFX.playReward();
      triggerHaptic('success');

      // Start Decision Phase (10s Countdown)
      startDecisionPhase(playerA, targetPlayer);
    }, 2500);
  };

  /**
   * Start 10-Second Decision Phase
   */
  const startDecisionPhase = (playerA: RoomPlayer, playerB: RoomPlayer) => {
    setMatchPhase('decision');
    setCountdown(10);
    setDecisionA(null);
    setDecisionB(null);

    // Bot decision simulation (Player B makes choice in 1.5 - 3.5s with 75% kiss chance)
    botDecisionTimeoutRef.current = setTimeout(() => {
      const botChoice = Math.random() < 0.75 ? 'KISS' : 'NAH';
      setDecisionB(botChoice);
    }, 1500 + Math.random() * 2000);

    // 10-second countdown interval
    if (timerRef.current) clearInterval(timerRef.current);
    let timeLeft = 10;
    timerRef.current = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);

      if (timeLeft <= 0) {
        if (timerRef.current) clearInterval(timerRef.current);
        // Timeout handling:
        // "If a player times out (does not tap either button within 10 seconds):
        //  - Trigger NO kiss animation or red lips graphic.
        //  - Award 0 points and show nothing special on screen.
        //  - Immediately return the avatars back to their room positions and reset the game state."
        handleTimeout();
      }
    }, 1000);
  };

  /**
   * Timeout handler: 0 points, no graphics, immediately return to seats
   */
  const handleTimeout = () => {
    resetGameState();
  };

  /**
   * User selects 'KISS' or 'NAH'
   */
  const handleUserDecision = (choice: 'KISS' | 'NAH') => {
    if (matchPhase !== 'decision' || decisionA !== null) return;

    if (choice === 'KISS') {
      soundFX.playClick();
      triggerHaptic('medium');
    } else {
      soundFX.playClick();
      triggerHaptic('light');
    }

    setDecisionA(choice);

    // Ensure Player B has also made a decision (if not already picked, pick now)
    const finalBotDecision = decisionB !== null ? decisionB : (Math.random() < 0.75 ? 'KISS' : 'NAH');
    if (decisionB === null) {
      setDecisionB(finalBotDecision);
    }

    // Stop timer
    if (timerRef.current) clearInterval(timerRef.current);

    // Evaluate scoring & outcomes
    processMatchOutcome(choice, finalBotDecision);
  };

  /**
   * Evaluate Kiss Point Rules (+1 Point):
   * - Both Kiss: If BOTH players select 'KISS', award +1 Kiss point to BOTH players.
   * - One-Sided Kiss: If Player A selects 'KISS' and Player B selects 'NAH' (or times out), award +1 Kiss point to Player B ONLY (Player A gets 0).
   * - If Player A selects 'NAH' and Player B selects 'KISS', award +1 Kiss point to Player A ONLY (Player B gets 0).
   * - Both NAH / Timeout: Award 0 points to both.
   * 
   * Quietly updates the avatar kiss counters without popup banners or toast alerts.
   */
  const processMatchOutcome = (choiceA: 'KISS' | 'NAH', choiceB: 'KISS' | 'NAH') => {
    if (!matchedPlayerA || !matchedPlayerB) return;

    const pA = matchedPlayerA;
    const pB = matchedPlayerB;

    if (choiceA === 'KISS' && choiceB === 'KISS') {
      // 1. Both Kiss -> +1 to both
      soundFX.playKiss();
      triggerHaptic('success');

      if (onAwardKissPoints) {
        onAwardKissPoints(pA.id, pB.id, 1, 1);
      }

      onSendChatMessage(`💋 Kiss Match! ${pA.name} and ${pB.name} both kissed! (+1 pt each)`);

      setTimeout(() => {
        resetGameState();
      }, 400);
    } else if (choiceA === 'KISS' && choiceB === 'NAH') {
      // 2. One-Sided (A = KISS, B = NAH) -> +1 to Player B ONLY
      if (onAwardKissPoints) {
        onAwardKissPoints(pA.id, pB.id, 0, 1);
      }

      onSendChatMessage(`💔 ${pB.name} chose NAH to ${pA.name}! (+1 pt to ${pB.name})`);

      setTimeout(() => {
        resetGameState();
      }, 400);
    } else if (choiceA === 'NAH' && choiceB === 'KISS') {
      // 3. One-Sided (A = NAH, B = KISS) -> +1 to Player A ONLY
      if (onAwardKissPoints) {
        onAwardKissPoints(pA.id, pB.id, 1, 0);
      }

      onSendChatMessage(`💔 ${pA.name} chose NAH to ${pB.name}! (+1 pt to ${pA.name})`);

      setTimeout(() => {
        resetGameState();
      }, 400);
    } else {
      // 4. Both NAH -> 0 points to both
      setTimeout(() => {
        resetGameState();
      }, 350);
    }
  };

  const handleToggleTranslation = async (msgId: string, text: string) => {
    soundFX.playClick();
    triggerHaptic('light');

    if (!translatedMessages[msgId]) {
      setTranslatingMsgIds((prev) => ({ ...prev, [msgId]: true }));
      try {
        const res = await translateText(msgId, text, language);
        if (res && res.translatedText) {
          setTranslatedMessages((prev) => ({ ...prev, [msgId]: res.translatedText }));
          setShowOriginalMap((prev) => ({ ...prev, [msgId]: false }));
        }
      } catch {
        // Fallback
      } finally {
        setTranslatingMsgIds((prev) => ({ ...prev, [msgId]: false }));
      }
    } else {
      setShowOriginalMap((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-[#687C97] text-white overflow-hidden relative select-none">
      {/* 1. TABLE SCREEN AREA WITH SUBWAY SURFERS ARCADE TRACK LOUNGE BACKGROUND & SEATED AVATARS */}
      <div
        className="w-full flex-1 min-h-[320px] max-h-[58%] relative overflow-hidden bg-[#485B74]"
        style={{
          background: 'radial-gradient(ellipse at center, #4A5F7A 0%, #37475C 60%, #202F40 100%)',
          boxShadow: 'inset 0 0 70px rgba(0,0,0,0.5)',
        }}
      >
        {/* Subtle decorative game track ring lines */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full border-4 border-dashed border-white/40" />
        </div>

        {/* CENTER BOTTLE (Shown during idle / spinning - temporarily removed when match begins) */}
        {matchPhase === 'idle' && (
          <div
            onClick={handleSpinTableBottle}
            className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 flex flex-col items-center justify-center group"
            title={t('tap_to_spin', 'Tap bottle to spin!')}
          >
            <motion.div
              animate={{ rotate: bottleAngle }}
              transition={{
                duration: isSpinning ? 2.5 : 0.2,
                ease: isSpinning ? [0.15, 0.85, 0.35, 1] : 'easeOut',
              }}
              className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
            >
              <Bottle3D className="w-[105px] h-[105px] sm:w-[115px] sm:h-[115px]" />
            </motion.div>
          </div>
        )}

        {/* 2. MATCHED AVATARS DIRECTLY ON TABLE AT EXACT ORIGINAL SIZE */}
        <AnimatePresence mode="wait">
          {matchPhase === 'decision' && matchedPlayerA && matchedPlayerB && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center pointer-events-auto"
            >
              {/* 2 Centered Matched Avatars & 10s Countdown Timer */}
              <div className="flex items-center justify-center space-x-3 sm:space-x-5 mb-2 bg-[#203247]/80 backdrop-blur-md px-4 py-2.5 rounded-3xl border-2 border-white/80 shadow-2xl">
                {/* Player A */}
                <div className="flex flex-col items-center">
                  <PlayerCard
                    player={matchedPlayerA}
                    isSelf={matchedPlayerA.id === user.id}
                    isSelected={false}
                    isBlocked={Boolean(matchedPlayerA.id && blockedUserIds.includes(matchedPlayerA.id))}
                    size={allPlayers.length > 8 ? 'compact' : 'normal'}
                    onSelect={() => {}}
                  />
                  {decisionA ? (
                    <span
                      className={`text-[10px] font-black mt-1 px-2.5 py-0.5 rounded-full ${
                        decisionA === 'KISS'
                          ? 'bg-[#10B981] text-white border border-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                          : 'bg-[#EF4444] text-white border border-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                      }`}
                    >
                      {decisionA === 'KISS' ? t('kiss', 'KISS') : t('nah', 'NAH')}
                    </span>
                  ) : (
                    <span className="text-[10px] text-amber-300 font-black mt-1 uppercase">{t('deciding', 'Deciding...')}</span>
                  )}
                </div>

                {/* 10-Second Countdown Timer Ring */}
                <div className="flex flex-col items-center flex-shrink-0 mx-1">
                  <div className="relative w-12 h-12 sm:w-13 sm:h-13 flex items-center justify-center filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-black/40"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={
                          countdown <= 3
                            ? 'text-[#EF4444] transition-all duration-300'
                            : 'text-[#22C55E] transition-all duration-300'
                        }
                        strokeDasharray={`${(countdown / 10) * 100}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        className={`text-xs sm:text-sm font-black ${
                          countdown <= 3 ? 'text-rose-400 animate-pulse' : 'text-white'
                        }`}
                        style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                      >
                        {countdown}s
                      </span>
                    </div>
                  </div>
                </div>

                {/* Player B */}
                <div className="flex flex-col items-center">
                  <PlayerCard
                    player={matchedPlayerB}
                    isSelf={matchedPlayerB.id === user.id}
                    isSelected={false}
                    isBlocked={Boolean(matchedPlayerB.id && blockedUserIds.includes(matchedPlayerB.id))}
                    size={allPlayers.length > 8 ? 'compact' : 'normal'}
                    onSelect={() => {}}
                  />
                  {decisionB ? (
                    <span
                      className={`text-[10px] font-black mt-1 px-2.5 py-0.5 rounded-full ${
                        decisionB === 'KISS'
                          ? 'bg-[#10B981] text-white border border-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                          : 'bg-[#EF4444] text-white border border-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                      }`}
                    >
                      {decisionB === 'KISS' ? t('kiss', 'KISS') : t('nah', 'NAH')}
                    </span>
                  ) : (
                    <span className="text-[10px] text-amber-300 font-black mt-1 uppercase">{t('deciding', 'Deciding...')}</span>
                  )}
                </div>
              </div>

              {/* 3D Chunky Action Decision Buttons */}
              <div className="flex items-center space-x-3 w-full max-w-[260px] justify-center mt-2">
                <button
                  type="button"
                  disabled={Boolean(decisionA)}
                  onClick={() => handleUserDecision('NAH')}
                  className={`flex-1 py-2.5 px-4 bg-gradient-to-b from-[#EF4444] to-[#B91C1C] border-b-4 border-[#7F1D1D] hover:from-[#F87171] active:translate-y-1 active:border-b-0 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center shadow-[0_6px_14px_rgba(239,68,68,0.4)] transition-all cursor-pointer ${
                    decisionA === 'NAH'
                      ? 'ring-2 ring-white scale-105'
                      : decisionA
                      ? 'opacity-40 cursor-not-allowed'
                      : ''
                  }`}
                  style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                >
                  <span className="text-white tracking-wider uppercase drop-shadow">
                    {t('nah', 'NAH')}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={Boolean(decisionA)}
                  onClick={() => handleUserDecision('KISS')}
                  className={`flex-1 py-2.5 px-4 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] active:translate-y-1 active:border-b-0 text-white font-black text-xs sm:text-sm rounded-2xl flex items-center justify-center shadow-[0_6px_14px_rgba(34,197,94,0.4)] transition-all cursor-pointer ${
                    decisionA === 'KISS'
                      ? 'ring-2 ring-white scale-105'
                      : decisionA
                      ? 'opacity-40 cursor-not-allowed'
                      : ''
                  }`}
                  style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                >
                  <span className="text-white tracking-wider uppercase drop-shadow">
                    {t('kiss', 'KISS')}
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PLAYERS SEATED AROUND TABLE */}
        {allPlayers.map((player, idx) => {
          const pos = seatLayouts[idx % seatLayouts.length];
          const isSelected = player.id === selectedPlayerId;
          const isSelf = player.id === user.id;
          const isBlocked = Boolean(player.id && blockedUserIds.includes(player.id));

          const isCurrentlyInCenterMatch =
            matchPhase !== 'idle' &&
            (player.id === matchedPlayerA?.id || player.id === matchedPlayerB?.id);

          return (
            <div
              key={player.id || idx}
              style={{ top: pos.top, left: pos.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-350 ease-in-out ${
                isCurrentlyInCenterMatch ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-100'
              }`}
            >
              <PlayerCard
                player={player}
                isSelf={isSelf}
                isSelected={isSelected}
                isBlocked={isBlocked}
                size={allPlayers.length > 8 ? 'compact' : 'normal'}
                onSelect={() => onSelectPlayer(player)}
              />
            </div>
          );
        })}
      </div>

      {/* 5. BOTTOM CHAT STREAM OVERLAY (Subway Surfers Themed) */}
      <div className="w-full flex-1 min-h-[170px] max-h-[42%] bg-[#37475C] flex flex-col relative overflow-hidden border-t-2 border-[#202F40] shadow-inner">
        <div
          ref={chatScrollRef}
          className="flex-1 overflow-y-auto px-4 py-2.5 space-y-2 scrollbar-thin bg-gradient-to-b from-[#37475C] to-[#2B3B4E]"
        >
          {room.chatMessages.map((msg) => {
            const isSelf = msg.senderId === user.id;
            const originalText = msg.originalText || msg.text;
            const translatedText = translatedMessages[msg.id];
            const isShowingOriginal = Boolean(showOriginalMap[msg.id]);
            const isTranslating = Boolean(translatingMsgIds[msg.id]);
            const hasTranslation = Boolean(translatedText && translatedText !== originalText);

            const currentText = (!isSelf && hasTranslation && !isShowingOriginal)
              ? translatedText
              : originalText;

            const matchedPlayer = allPlayers.find(
              (p) => p.id === msg.senderId || p.name.toLowerCase() === msg.senderName.toLowerCase()
            );
            const isMale =
              msg.senderGender === 'Boy' ||
              (msg.senderId === user.id
                ? user.gender === 'Boy'
                : matchedPlayer?.gender === 'Boy' ||
                  ['OBERON', 'MADHAV', 'TABAHI', 'BOY', 'JUJJ', 'ALEX', 'DAVID'].includes(
                    msg.senderName.toUpperCase()
                  ));

            return (
              <div key={msg.id} className="flex flex-col text-xs space-y-0.5 py-1">
                <div className="flex items-start space-x-2.5">
                  <img
                    src={msg.senderAvatar}
                    alt={msg.senderName}
                    className="w-[38px] h-[38px] rounded-full object-cover flex-shrink-0 border-2 border-white/80 shadow-md mt-0.5"
                  />
                  <div className="flex-1 min-w-0 flex flex-col items-start">
                    {/* Message Bubble Card */}
                    <div className="bg-[#DCEBFF] px-3 py-2 rounded-2xl rounded-tl-sm border-2 border-white/90 shadow-sm inline-block max-w-full">
                      <div className="flex items-baseline space-x-1.5 flex-wrap">
                        <span className={`font-black text-xs ${isMale ? 'text-[#0284C7]' : 'text-[#E11D48]'}`}>
                          {msg.senderName}:
                        </span>
                        <span className="text-[#1C3252] font-semibold text-xs leading-snug break-words">
                          {currentText}
                        </span>
                      </div>
                    </div>

                    {/* Clean "Show translation" Below Message */}
                    {!isSelf && (
                      <button
                        type="button"
                        onClick={() => handleToggleTranslation(msg.id, originalText)}
                        disabled={isTranslating}
                        className="text-[10px] text-zinc-300 hover:text-white font-bold ml-1.5 mt-0.5 cursor-pointer transition-colors"
                      >
                        {isTranslating
                          ? t('translating', 'Translating...')
                          : hasTranslation
                          ? isShowingOriginal
                            ? t('show_translation', 'Show translation')
                            : t('show_original', 'Show original')
                          : t('show_translation', 'Show translation')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM INPUT BAR */}
        <div className="px-3 py-2 bg-[#263547] border-t-2 border-[#1E2B3A] flex items-center justify-center flex-shrink-0 z-20">
          <form onSubmit={handleSend} className="flex items-center space-x-2 w-full max-w-lg mx-auto">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                onOpenEmotions();
              }}
              className="w-10 h-10 bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border-b-2 border-[#0369A1] hover:from-[#7DD3FC] rounded-2xl flex items-center justify-center cursor-pointer transition-transform active:translate-y-0.5 active:border-b-0 text-white flex-shrink-0 shadow-md"
              title={t('express_emotion', 'Express Emotion')}
            >
              <EmotionGameIcon className="w-5 h-5 text-white drop-shadow" />
            </button>

            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={t('write_message_room', 'Write a message here')}
              className="flex-1 h-[44px] bg-[#1A2533] focus:bg-[#151E2A] text-white placeholder-[#829AB1] rounded-full px-4 text-xs font-semibold focus:outline-none border border-white/20 transition-colors shadow-inner"
            />

            <button
              type="submit"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white flex items-center justify-center cursor-pointer transition-transform active:translate-y-0.5 active:border-b-0 flex-shrink-0 shadow-md"
              title={t('send', 'Send')}
            >
              <ChatSendIcon className="w-5 h-5 text-white drop-shadow" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
