import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Story, StoryChapter, StoryScene, StoryDialogue, StoryChoice, StoryProgress, User } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { SubwayGoldCoinIcon, Game3DHeartIcon } from './GameIcons';
import { X, FastForward, History, Sparkles, Trophy, RotateCcw, ArrowRight, Heart, Zap, Award, CheckCircle2, ChevronRight } from 'lucide-react';

interface StoryGameplayModalProps {
  story: Story;
  chapter: StoryChapter;
  user: User;
  progress?: StoryProgress;
  onClose: () => void;
  onFinishChapter: (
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
  ) => void;
}

export const StoryGameplayModal: React.FC<StoryGameplayModalProps> = ({
  story,
  chapter,
  user,
  progress,
  onClose,
  onFinishChapter,
}) => {
  const [currentSceneId, setCurrentSceneId] = useState<string>(
    progress?.currentSceneId && chapter.scenes[progress.currentSceneId]
      ? progress.currentSceneId
      : chapter.initialSceneId
  );
  const [dialogueIndex, setDialogueIndex] = useState<number>(0);
  const [showLog, setShowLog] = useState<boolean>(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false);
  const [historyLog, setHistoryLog] = useState<StoryDialogue[]>([]);
  const [stats, setStats] = useState<{ affection: number; boldness: number; charm: number }>({
    affection: progress?.relationshipStats.affection || 0,
    boldness: progress?.relationshipStats.boldness || 0,
    charm: progress?.relationshipStats.charm || 0,
  });
  const [statNotification, setStatNotification] = useState<string | null>(null);
  const [isEndingScreen, setIsEndingScreen] = useState<boolean>(false);
  const [rewardsClaimed, setRewardsClaimed] = useState<boolean>(false);

  const currentScene: StoryScene = chapter.scenes[currentSceneId] || chapter.scenes[chapter.initialSceneId];
  const currentDialogue: StoryDialogue | undefined = currentScene?.dialogues[dialogueIndex];
  const isLastDialogueInScene = dialogueIndex >= (currentScene?.dialogues.length || 1) - 1;

  // Track dialogue history
  useEffect(() => {
    if (currentDialogue && !historyLog.some((d) => d.id === currentDialogue.id)) {
      setHistoryLog((prev) => [...prev, currentDialogue]);

      // Play audio cue if present
      if (currentDialogue.audioCue === 'kiss') soundFX.playKiss();
      else if (currentDialogue.audioCue === 'cheer') soundFX.playLevelUp();
      else if (currentDialogue.audioCue === 'jackpot') soundFX.playJackpot();
      else if (currentDialogue.audioCue === 'gift') soundFX.playGift();
      else soundFX.playClick();
    }
  }, [currentDialogue]);

  // Handle Auto Play
  useEffect(() => {
    if (!isAutoPlay || isLastDialogueInScene || isEndingScreen) return;
    const timer = setTimeout(() => {
      handleNextDialogue();
    }, 2800);
    return () => clearTimeout(timer);
  }, [isAutoPlay, dialogueIndex, isLastDialogueInScene, isEndingScreen]);

  // Advance dialogue or trigger ending
  const handleNextDialogue = () => {
    triggerHaptic('light');
    if (!isLastDialogueInScene) {
      setDialogueIndex((prev) => prev + 1);
    } else {
      if (currentScene.isEnding) {
        soundFX.playJackpot();
        triggerHaptic('success');
        setIsEndingScreen(true);
      }
    }
  };

  // Handle Choice Selection
  const handleSelectChoice = (choice: StoryChoice) => {
    soundFX.playClick();
    triggerHaptic('medium');

    // Apply stat boosts
    if (choice.statBoost) {
      setStats((prev) => ({
        affection: prev.affection + (choice.statBoost?.affection || 0),
        boldness: prev.boldness + (choice.statBoost?.boldness || 0),
        charm: prev.charm + (choice.statBoost?.charm || 0),
      }));

      if (choice.statLabel) {
        setStatNotification(choice.statLabel);
        setTimeout(() => setStatNotification(null), 2000);
      }
    }

    // Advance to next scene
    if (chapter.scenes[choice.nextSceneId]) {
      setCurrentSceneId(choice.nextSceneId);
      setDialogueIndex(0);
    }
  };

  // Claim Ending Rewards
  const handleClaimRewards = () => {
    if (rewardsClaimed) return;
    setRewardsClaimed(true);
    soundFX.playJackpot();
    triggerHaptic('success');

    const endingRewards = currentScene.endingRewards || {
      xp: chapter.rewards.xp,
      hearts: chapter.rewards.hearts,
      moneyPoints: chapter.rewards.moneyPoints,
      badgeId: currentScene.endingBadge,
      badgeName: currentScene.endingBadge,
    };

    onFinishChapter(story.id, chapter.id, currentScene.endingTitle || 'Chapter Completed', endingRewards);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 select-none overflow-hidden font-sans">
      {/* Background with cinematic Ken Burns zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          key={currentScene?.bgImage}
          src={currentScene?.bgImage || story.coverImage}
          alt={currentScene?.bgTitle || 'Story Scene'}
          initial={{ scale: 1.05 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="w-full h-full object-cover brightness-[0.75]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#152332] via-transparent to-[#152332]/70" />
      </div>

      {/* Floating Stat Boost Toast */}
      <AnimatePresence>
        {statNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="absolute top-20 z-50 px-4 py-2 bg-gradient-to-r from-[#22C55E] to-[#15803D] border-2 border-white rounded-full text-white font-black text-sm shadow-[0_4px_20px_rgba(34,197,94,0.6)] flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>{statNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <div className="relative w-full max-w-md h-full max-h-[92vh] sm:max-h-[750px] flex flex-col justify-between p-3 sm:p-4 z-10">
        {/* TOP HUD BAR */}
        <div className="flex items-center justify-between bg-[#203043]/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border-2 border-white/30 shadow-lg">
          {/* Story & Chapter Info */}
          <div className="flex items-center space-x-2 truncate pr-2">
            <div
              className="px-2 py-0.5 rounded-lg text-[10px] font-black text-white uppercase tracking-wider"
              style={{ backgroundColor: story.genreColor }}
            >
              CH {chapter.chapterNumber}
            </div>
            <span className="text-xs font-black text-white truncate drop-shadow">
              {currentScene?.bgTitle || chapter.title}
            </span>
          </div>

          {/* Quick Actions (Stats, Auto, Log, Close) */}
          <div className="flex items-center space-x-1.5 flex-shrink-0">
            {/* Relationship Stats Pill */}
            <div className="flex items-center space-x-2 bg-[#152332] px-2 py-1 rounded-xl border border-white/20 text-[11px] font-bold text-white">
              <span className="flex items-center text-rose-400">
                <Heart className="w-3 h-3 fill-rose-400 mr-0.5" />
                {stats.affection}
              </span>
              <span className="flex items-center text-amber-400">
                <Zap className="w-3 h-3 fill-amber-400 mr-0.5" />
                {stats.boldness}
              </span>
            </div>

            {/* Auto Play Toggle */}
            <button
              onClick={() => {
                triggerHaptic('light');
                setIsAutoPlay(!isAutoPlay);
              }}
              className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                isAutoPlay
                  ? 'bg-[#22C55E] text-white border-white shadow-sm'
                  : 'bg-[#152332] text-zinc-300 border-white/20 hover:text-white'
              }`}
              title="Auto Play"
            >
              <FastForward className="w-3.5 h-3.5" />
            </button>

            {/* History Log */}
            <button
              onClick={() => {
                triggerHaptic('light');
                setShowLog(true);
              }}
              className="p-1.5 rounded-xl bg-[#152332] hover:bg-[#2A405A] border border-white/20 text-zinc-300 hover:text-white cursor-pointer transition-colors"
              title="Story Log"
            >
              <History className="w-3.5 h-3.5" />
            </button>

            {/* Close Button */}
            <button
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                onClose();
              }}
              className="p-1.5 rounded-xl bg-[#152332] hover:bg-rose-600/80 border border-white/20 text-white cursor-pointer transition-colors"
              title="Close"
            >
              <X className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* MID CHARACTER PORTRAIT DISPLAY */}
        {!isEndingScreen && (
          <div className="flex-1 relative flex items-center justify-center my-2 pointer-events-none">
            {currentDialogue?.speakerAvatar && (
              <motion.div
                key={currentDialogue.speakerAvatar}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                className="relative"
              >
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-b from-[#38BDF8] to-[#0284C7] shadow-[0_8px_32px_rgba(2,132,199,0.5)] border-4 border-white">
                  <img
                    src={currentDialogue.speakerAvatar}
                    alt={currentDialogue.speaker}
                    className="w-full h-full rounded-full object-cover"
                  />
                  {currentDialogue.expression && (
                    <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-[#152332] border-2 border-white flex items-center justify-center text-lg shadow-md">
                      {currentDialogue.expression === 'flirty' && '😘'}
                      {currentDialogue.expression === 'blush' && '😳'}
                      {currentDialogue.expression === 'wink' && '😉'}
                      {currentDialogue.expression === 'happy' && '✨'}
                      {currentDialogue.expression === 'cool' && '😎'}
                      {currentDialogue.expression === 'surprised' && '😮'}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* BOTTOM DIALOGUE OR CHOICE BOX */}
        {!isEndingScreen ? (
          <div className="flex flex-col space-y-2">
            {/* Choices Overlay (if at end of scene dialogues) */}
            {isLastDialogueInScene && currentScene.choices && currentScene.choices.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2 bg-[#203043]/95 backdrop-blur-md p-4 rounded-3xl border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
              >
                <p className="text-xs font-black text-amber-300 uppercase tracking-wider text-center drop-shadow">
                  Choose Your Response
                </p>
                {currentScene.choices.map((choice) => (
                  <button
                    key={choice.id}
                    onClick={() => handleSelectChoice(choice)}
                    className="w-full text-left p-3.5 bg-gradient-to-r from-[#2B3E54] to-[#1E2D3E] hover:from-[#385372] hover:to-[#2A3F56] border-2 border-white/40 hover:border-white rounded-2xl transition-all cursor-pointer shadow-md group flex items-center justify-between active:scale-98"
                  >
                    <div className="flex flex-col pr-2">
                      <span className="text-xs sm:text-sm font-black text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                        {choice.text}
                      </span>
                      {choice.statLabel && (
                        <span className="text-[10px] font-extrabold text-[#4ADE80] mt-0.5">
                          {choice.statLabel}
                        </span>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                  </button>
                ))}
              </motion.div>
            ) : (
              /* Dialogue Box */
              <motion.div
                key={currentDialogue?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleNextDialogue}
                className="bg-[#203043]/95 backdrop-blur-md p-4 rounded-3xl border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)] cursor-pointer active:scale-[0.99] transition-transform"
              >
                {/* Speaker Header */}
                <div className="flex items-center justify-between pb-2 border-b border-white/20 mb-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className="text-sm font-black text-white uppercase tracking-wider drop-shadow"
                      style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                    >
                      {currentDialogue?.speaker || 'Narrator'}
                    </span>
                    {currentDialogue?.speakerRole && (
                      <span className="text-[10px] font-bold text-[#38BDF8] bg-[#152332] px-2 py-0.5 rounded-full border border-white/20">
                        {currentDialogue.speakerRole}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-zinc-300 animate-pulse flex items-center space-x-0.5">
                    <span>TAP TO CONTINUE</span>
                    <ArrowRight className="w-3 h-3 inline" />
                  </span>
                </div>

                {/* Dialogue Text */}
                <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed min-h-[48px]">
                  {currentDialogue?.text}
                </p>
              </motion.div>
            )}
          </div>
        ) : (
          /* MULTIPLE ENDINGS & REWARD COMPLETION SCREEN */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-auto bg-gradient-to-b from-[#33465E] to-[#203043] p-5 sm:p-6 rounded-3xl border-4 border-white shadow-[0_16px_48px_rgba(0,0,0,0.7)] text-center text-white space-y-4"
          >
            {/* Trophy & Grade */}
            <div className="relative inline-block">
              <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#F59E0B] to-[#D97706] p-1 border-4 border-white shadow-lg mx-auto flex items-center justify-center">
                <Trophy className="w-10 h-10 text-white drop-shadow" />
              </div>
              <span className="absolute -top-1 -right-1 bg-[#EF4444] text-white font-black text-xs px-2 py-0.5 rounded-full border-2 border-white shadow">
                RANK {currentScene?.endingGrade || 'S'}
              </span>
            </div>

            <div>
              <h2
                className="text-xl sm:text-2xl font-black uppercase tracking-wide text-white drop-shadow"
                style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
              >
                {currentScene?.endingTitle || 'Chapter Completed!'}
              </h2>
              <p className="text-xs text-zinc-200 mt-1 max-w-xs mx-auto leading-relaxed">
                {currentScene?.endingDescription || 'You made choices that shaped your destiny in FlirtHubX!'}
              </p>
            </div>

            {/* Rewards Card */}
            <div className="bg-[#152332] p-3 rounded-2xl border-2 border-white/20 space-y-2">
              <span className="text-[10px] font-black text-amber-300 uppercase tracking-wider">
                Rewards Granted
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#1D2B3D] p-2 rounded-xl border border-white/10 flex flex-col items-center">
                  <Sparkles className="w-4 h-4 text-[#38BDF8] mb-0.5" />
                  <span className="text-xs font-black text-[#38BDF8]">
                    +{currentScene?.endingRewards?.xp || chapter.rewards.xp} XP
                  </span>
                </div>
                <div className="bg-[#1D2B3D] p-2 rounded-xl border border-white/10 flex flex-col items-center">
                  <Game3DHeartIcon className="w-4 h-4 mb-0.5" />
                  <span className="text-xs font-black text-rose-400">
                    +{currentScene?.endingRewards?.hearts || chapter.rewards.hearts}
                  </span>
                </div>
                <div className="bg-[#1D2B3D] p-2 rounded-xl border border-white/10 flex flex-col items-center">
                  <SubwayGoldCoinIcon className="w-4 h-4 mb-0.5" />
                  <span className="text-xs font-black text-amber-300">
                    +{currentScene?.endingRewards?.moneyPoints || chapter.rewards.moneyPoints}
                  </span>
                </div>
              </div>

              {currentScene?.endingRewards?.badgeName && (
                <div className="mt-2 bg-[#26374D] p-2 rounded-xl border border-amber-400/40 flex items-center justify-center space-x-2 text-xs font-black text-amber-300">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span>Unlocked Badge: {currentScene.endingRewards.badgeName}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-2 pt-2">
              <button
                onClick={handleClaimRewards}
                className="w-full py-3.5 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs sm:text-sm rounded-2xl transition-transform active:translate-y-1 active:border-b-0 cursor-pointer shadow-[0_6px_20px_rgba(34,197,94,0.4)] uppercase tracking-wider flex items-center justify-center space-x-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Claim & Return to Stories</span>
              </button>

              <button
                onClick={() => {
                  soundFX.playClick();
                  setCurrentSceneId(chapter.initialSceneId);
                  setDialogueIndex(0);
                  setIsEndingScreen(false);
                }}
                className="text-xs text-zinc-300 hover:text-white font-bold transition-colors cursor-pointer py-1 flex items-center justify-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Chapter (Try Other Choices)</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* STORY HISTORY LOG DRAWER */}
      <AnimatePresence>
        {showLog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm bg-[#203043] rounded-3xl p-5 border-4 border-white shadow-2xl flex flex-col max-h-[80vh]">
              <div className="flex items-center justify-between pb-3 border-b-2 border-white/20">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">
                  Story Dialogue History
                </h3>
                <button
                  onClick={() => setShowLog(false)}
                  className="w-7 h-7 rounded-xl bg-[#152332] border border-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 py-3 scrollbar-thin">
                {historyLog.map((item, idx) => (
                  <div key={idx} className="bg-[#152332] p-3 rounded-2xl border border-white/10 text-xs">
                    <span className="font-black text-[#38BDF8] block mb-0.5">{item.speaker}</span>
                    <p className="text-zinc-200 font-medium leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
