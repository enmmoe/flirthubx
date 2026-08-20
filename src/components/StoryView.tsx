import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Story, StoryChapter, StoryProgress, User } from '../types';
import { STORIES_DATA } from '../data/storyData';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { StoryBook3DIcon, SubwayGoldCoinIcon, Game3DHeartIcon } from './GameIcons';
import { Play, Lock, CheckCircle, Sparkles, Trophy, Star, ChevronRight, BookOpen, Flame, Award, X } from 'lucide-react';
import { StoryGameplayModal } from './StoryGameplayModal';

interface StoryViewProps {
  user: User;
  storyProgress: Record<string, StoryProgress>;
  onUpdateStoryProgress: (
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
  onNavigateToRoom: () => void;
  onShowToast: (msg: string) => void;
}

export const StoryView: React.FC<StoryViewProps> = ({
  user,
  storyProgress,
  onUpdateStoryProgress,
  onNavigateToRoom,
  onShowToast,
}) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('ALL');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [activeChapter, setActiveChapter] = useState<StoryChapter | null>(null);
  const [storyDetailModal, setStoryDetailModal] = useState<Story | null>(null);

  const genres = ['ALL', 'ROMANCE', 'SUBWAY MYSTERY', 'TOKYO NEON', 'VIP PARTY', 'SUMMER CRUSH'];

  const filteredStories = STORIES_DATA.filter((story) => {
    if (selectedGenre === 'ALL') return true;
    return story.genre.toUpperCase() === selectedGenre;
  });

  // Calculate overall stats
  const totalStories = STORIES_DATA.length;
  const completedStoriesCount = (Object.values(storyProgress) as StoryProgress[]).filter(
    (p) => p && p.unlockedEndings && p.unlockedEndings.length > 0
  ).length;

  const handleStartChapter = (story: Story, chapter: StoryChapter) => {
    if (user.level < chapter.requiredLevel) {
      soundFX.playClick();
      triggerHaptic('error');
      onShowToast(`🔒 Chapter locked! Reach Level ${chapter.requiredLevel} to play.`);
      return;
    }

    soundFX.playClick();
    triggerHaptic('medium');
    setStoryDetailModal(null);
    setActiveStory(story);
    setActiveChapter(chapter);
  };

  return (
    <div className="w-full h-full bg-[#687C97] text-white overflow-y-auto pb-24 select-none scrollbar-thin">
      <div className="p-4 space-y-4 max-w-lg mx-auto">
        {/* SUBWAY SURFERS STYLE TOP STORY HEADER */}
        <div className="flex items-center justify-between pt-1 pb-1 px-1">
          <div className="flex items-center space-x-2">
            <StoryBook3DIcon className="w-8 h-8 drop-shadow-md" />
            <div>
              <h1
                className="text-xl sm:text-2xl font-black text-white tracking-wider uppercase drop-shadow"
                style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
              >
                STORY MODE
              </h1>
              <p className="text-[10px] font-extrabold text-[#E0EBF7] uppercase tracking-wider">
                Visual Novel & Romance Quests
              </p>
            </div>
          </div>

          {/* Level & Trophy Pills */}
          <div className="flex items-center space-x-2">
            <div className="bg-[#203247] text-amber-300 border border-white/20 font-black text-xs px-3 py-1 rounded-full shadow-sm flex items-center space-x-1">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              <span>{completedStoriesCount}/{totalStories}</span>
            </div>
            <div className="bg-[#203247] text-[#38BDF8] border border-white/20 font-black text-xs px-3 py-1 rounded-full shadow-sm">
              LV. {user.level}
            </div>
          </div>
        </div>

        {/* CORE GAME LOOP BANNER (Room -> XP -> Level Up -> Unlock Story -> Rewards) */}
        <div className="bg-gradient-to-r from-[#203043] to-[#2B3E54] p-3.5 rounded-3xl border-2 border-white/40 shadow-md flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] flex items-center justify-center border-2 border-white shadow-sm flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-black text-white block leading-tight">
                Level Up in Room to Unlock Chapters!
              </span>
              <p className="text-[10px] text-zinc-300 font-semibold mt-0.5">
                Kiss, chat, & send gifts in Room to earn XP & unlock new endings!
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('light');
              onNavigateToRoom();
            }}
            className="px-3 py-1.5 bg-[#22C55E] hover:bg-[#16A34A] border border-white/40 rounded-xl text-[10px] font-black text-white uppercase tracking-wider flex-shrink-0 shadow cursor-pointer transition-transform active:scale-95"
          >
            GO TO ROOM
          </button>
        </div>

        {/* FEATURED STORY SPOTLIGHT (Subway Surfers High-Voltage Card) */}
        {STORIES_DATA[0] && (
          <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] group">
            <img
              src={STORIES_DATA[0].coverImage}
              alt={STORIES_DATA[0].title}
              className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#152332] via-[#152332]/40 to-transparent p-4 flex flex-col justify-between">
              {/* Top Tags */}
              <div className="flex items-center justify-between">
                <span className="bg-[#38BDF8] text-white font-black text-[10px] uppercase px-3 py-1 rounded-full border border-white shadow">
                  🔥 FEATURED STORY
                </span>
                <span className="bg-black/60 backdrop-blur-md text-amber-300 font-black text-xs px-2.5 py-0.5 rounded-full border border-white/20 flex items-center space-x-1">
                  <Star className="w-3 h-3 fill-amber-300 inline" />
                  <span>{STORIES_DATA[0].rating}</span>
                </span>
              </div>

              {/* Bottom Info & Play Button */}
              <div>
                <h3
                  className="text-lg sm:text-xl font-black text-white uppercase tracking-wide drop-shadow"
                  style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                >
                  {STORIES_DATA[0].title}
                </h3>
                <p className="text-xs text-zinc-200 line-clamp-1 mt-0.5 font-medium">
                  {STORIES_DATA[0].tagline}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[11px] font-bold text-[#E0EBF7]">
                    <span>{STORIES_DATA[0].chapters.length} Chapters</span>
                    <span>•</span>
                    <span className="text-amber-300">{STORIES_DATA[0].totalEndings} Endings</span>
                  </div>

                  <button
                    onClick={() => handleStartChapter(STORIES_DATA[0], STORIES_DATA[0].chapters[0])}
                    className="px-4 py-2 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-2 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-xl shadow-md cursor-pointer transition-transform active:translate-y-0.5 uppercase tracking-wider flex items-center space-x-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>PLAY NOW</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GENRE FILTER TABS */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {genres.map((genre) => {
            const isSelected = selectedGenre === genre;
            return (
              <button
                key={genre}
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  setSelectedGenre(genre);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-black tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer shadow-sm ${
                  isSelected
                    ? 'bg-[#38BDF8] text-white border-2 border-white shadow-[0_2px_10px_rgba(56,189,248,0.5)]'
                    : 'bg-[#203043] text-zinc-300 border border-white/20 hover:text-white hover:bg-[#2B3E54]'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {/* STORY LIBRARY CARDS */}
        <div className="space-y-3.5">
          {filteredStories.map((story) => {
            const isStoryLocked = user.level < story.requiredLevel;
            const progress = storyProgress[story.id];
            const completedChaptersCount = progress?.completedChapters?.length || 0;
            const totalChapters = story.chapters.length;
            const progressPercent = Math.round((completedChaptersCount / totalChapters) * 100);
            const unlockedEndingsCount = progress?.unlockedEndings?.length || 0;

            return (
              <div
                key={story.id}
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  setStoryDetailModal(story);
                }}
                className="bg-gradient-to-b from-[#2B3E54] to-[#1E2D3E] rounded-3xl p-3.5 border-3 border-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.35)] hover:border-white transition-all cursor-pointer group relative overflow-hidden"
              >
                <div className="flex space-x-3">
                  {/* Cover Thumbnail */}
                  <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white shadow">
                    <img
                      src={story.coverImage}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {isStoryLocked && (
                      <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-1 text-center">
                        <Lock className="w-6 h-6 text-rose-400 mb-1" />
                        <span className="text-[9px] font-black text-rose-300 uppercase leading-tight">
                          LV. {story.requiredLevel}
                        </span>
                      </div>
                    )}
                    <span
                      className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md text-[8.5px] font-black text-white uppercase shadow-sm"
                      style={{ backgroundColor: story.genreColor }}
                    >
                      {story.genre}
                    </span>
                  </div>

                  {/* Story Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4
                          className="text-sm sm:text-base font-black text-white uppercase tracking-wide line-clamp-1 group-hover:text-[#38BDF8] transition-colors"
                          style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                        >
                          {story.title}
                        </h4>
                        <span className="text-[10px] font-black text-amber-300 bg-[#152332] px-2 py-0.5 rounded-full border border-white/20 flex-shrink-0 ml-1">
                          ★ {story.rating}
                        </span>
                      </div>

                      <p className="text-[11px] text-zinc-300 line-clamp-2 mt-1 font-medium leading-snug">
                        {story.description}
                      </p>
                    </div>

                    {/* Progress Bar & Badges */}
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-bold text-zinc-300">
                        <span>
                          {completedChaptersCount}/{totalChapters} Chapters
                        </span>
                        <span className="text-amber-300 font-extrabold">
                          🏆 {unlockedEndingsCount}/{story.totalEndings} Endings
                        </span>
                      </div>

                      {/* Progress bar track */}
                      <div className="w-full h-2 bg-[#152332] rounded-full overflow-hidden border border-white/20 p-0.5">
                        <div
                          className="h-full bg-gradient-to-r from-[#38BDF8] to-[#22C55E] rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-zinc-300">
                    {isStoryLocked ? (
                      <span className="text-rose-400 font-black">🔒 Unlocks at Level {story.requiredLevel}</span>
                    ) : completedChaptersCount >= totalChapters ? (
                      <span className="text-[#4ADE80] font-black flex items-center space-x-1">
                        <CheckCircle className="w-3 h-3 inline" />
                        <span>Completed (Replay Available)</span>
                      </span>
                    ) : (
                      <span className="text-[#38BDF8] font-black">Ready to Play</span>
                    )}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isStoryLocked) {
                        onShowToast(`🔒 Reach Level ${story.requiredLevel} to unlock this story!`);
                        return;
                      }
                      handleStartChapter(story, story.chapters[0]);
                    }}
                    className={`px-3.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider flex items-center space-x-1 transition-transform active:scale-95 ${
                      isStoryLocked
                        ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed border border-white/10'
                        : 'bg-gradient-to-b from-[#22C55E] to-[#15803D] hover:from-[#4ADE80] text-white border-b-2 border-[#14532D] shadow-sm cursor-pointer'
                    }`}
                  >
                    <span>{isStoryLocked ? 'LOCKED' : progressPercent > 0 ? 'CONTINUE' : 'START'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* STORY DETAIL & CHAPTER SELECTOR MODAL */}
      <AnimatePresence>
        {storyDetailModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-gradient-to-b from-[#2B3E54] to-[#1E2D3E] rounded-3xl p-5 border-4 border-white shadow-2xl text-white space-y-4 max-h-[85vh] overflow-y-auto scrollbar-thin"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <span
                    className="px-2 py-0.5 rounded-lg text-[10px] font-black uppercase"
                    style={{ backgroundColor: storyDetailModal.genreColor }}
                  >
                    {storyDetailModal.genre}
                  </span>
                  <span className="text-xs font-black text-amber-300">
                    ★ {storyDetailModal.rating}
                  </span>
                </div>
                <button
                  onClick={() => setStoryDetailModal(null)}
                  className="w-7 h-7 rounded-xl bg-[#152332] border border-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Title & Cover */}
              <div className="flex space-x-3">
                <img
                  src={storyDetailModal.coverImage}
                  alt={storyDetailModal.title}
                  className="w-20 h-24 rounded-2xl object-cover border-2 border-white shadow"
                />
                <div>
                  <h3
                    className="text-base font-black uppercase"
                    style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
                  >
                    {storyDetailModal.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1">{storyDetailModal.description}</p>
                </div>
              </div>

              {/* Chapters List */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-black text-amber-300 uppercase tracking-wider">
                  Select Chapter
                </h4>
                {storyDetailModal.chapters.map((ch) => {
                  const isChLocked = user.level < ch.requiredLevel;
                  const isChCompleted =
                    storyProgress[storyDetailModal.id]?.completedChapters?.includes(ch.id);

                  return (
                    <div
                      key={ch.id}
                      onClick={() => handleStartChapter(storyDetailModal, ch)}
                      className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${
                        isChLocked
                          ? 'bg-[#152332]/60 border-white/10 opacity-75'
                          : isChCompleted
                          ? 'bg-[#1E3A5F] border-[#38BDF8] hover:bg-[#254A78]'
                          : 'bg-[#1D2B3D] border-white/30 hover:border-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black border ${
                            isChLocked
                              ? 'bg-zinc-800 text-zinc-500 border-zinc-700'
                              : 'bg-[#38BDF8] text-white border-white'
                          }`}
                        >
                          {isChLocked ? <Lock className="w-4 h-4" /> : ch.chapterNumber}
                        </div>
                        <div>
                          <span className="text-xs font-black text-white block">{ch.title}</span>
                          <span className="text-[10px] text-zinc-300 block">{ch.subtitle}</span>
                          <div className="flex items-center space-x-2 text-[9px] font-bold text-amber-300 mt-0.5">
                            <span>+{ch.rewards.xp} XP</span>
                            <span>•</span>
                            <span>+{ch.rewards.hearts} Hearts</span>
                          </div>
                        </div>
                      </div>

                      <button
                        className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase ${
                          isChLocked
                            ? 'bg-zinc-700 text-zinc-400'
                            : 'bg-[#22C55E] text-white border border-white/30'
                        }`}
                      >
                        {isChLocked ? `Lv. ${ch.requiredLevel}` : isChCompleted ? 'Replay' : 'Play'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACTIVE STORY GAMEPLAY MODAL */}
      {activeStory && activeChapter && (
        <StoryGameplayModal
          story={activeStory}
          chapter={activeChapter}
          user={user}
          progress={storyProgress[activeStory.id]}
          onClose={() => {
            setActiveStory(null);
            setActiveChapter(null);
          }}
          onFinishChapter={(storyId, chapterId, endingTitle, rewards) => {
            onUpdateStoryProgress(storyId, chapterId, endingTitle, rewards);
            setActiveStory(null);
            setActiveChapter(null);
          }}
        />
      )}
    </div>
  );
};
