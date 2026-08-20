import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Reply,
  Forward,
  Copy,
  Languages,
  Trash2,
  Flag,
  Check,
  X,
  ShieldAlert,
  Plus,
} from 'lucide-react';
import { PrivateMessage, PrivateConversation } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';
import {
  InstagramEmojiPickerModal,
  getStoredQuickReactions,
  DEFAULT_6_REACTIONS,
  EMOJI_DATABASE,
} from './InstagramEmojiPickerModal';

export const TIKTOK_REACTION_EMOJIS = DEFAULT_6_REACTIONS;

const REPORT_REASONS = [
  'Spam or misleading',
  'Harassment or bullying',
  'Hate speech',
  'Inappropriate or adult content',
  'Scam or fraud',
  'Other violation',
];

interface TikTokMessageMenuModalProps {
  isOpen: boolean;
  message: PrivateMessage | null;
  conversation: PrivateConversation;
  allConversations?: PrivateConversation[];
  isTranslated?: boolean;
  onClose: () => void;
  onSelectReaction: (msgId: string, emoji: string) => void;
  onReply: (msg: PrivateMessage) => void;
  onForward: (targetConvId: string, text: string) => void;
  onCopy: (msg: PrivateMessage) => void;
  onTranslateToggle: (msg: PrivateMessage) => void;
  onDelete: (msgId: string, alsoDeleteForPartner: boolean) => void;
  onReport: (msgId: string, reason: string) => void;
}

export const TikTokMessageMenuModal: React.FC<TikTokMessageMenuModalProps> = ({
  isOpen,
  message,
  conversation,
  allConversations = [],
  isTranslated = false,
  onClose,
  onSelectReaction,
  onReply,
  onForward,
  onCopy,
  onTranslateToggle,
  onDelete,
  onReport,
}) => {
  const { t } = useLanguage();
  const [showForwardSheet, setShowForwardSheet] = useState(false);
  const [showReportSheet, setShowReportSheet] = useState(false);
  const [showDeleteConfirmSheet, setShowDeleteConfirmSheet] = useState(false);
  const [alsoDeleteForPartner, setAlsoDeleteForPartner] = useState(false);
  const [selectedReportReason, setSelectedReportReason] = useState(REPORT_REASONS[0]);
  const [showInstagramPicker, setShowInstagramPicker] = useState(false);
  const [quickEmojis, setQuickEmojis] = useState<string[]>(() => getStoredQuickReactions());

  if (!isOpen || !message) return null;

  const currentReaction = message.reactions?.['user'];

  const handleReactionClick = (emoji: string) => {
    soundFX.playClick();
    triggerHaptic('medium');
    onSelectReaction(message.id, emoji);
    onClose();
  };

  const handleReplyClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    onReply(message);
    onClose();
  };

  const handleForwardClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    setShowForwardSheet(true);
  };

  const handleCopyClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    onCopy(message);
    onClose();
  };

  const handleTranslateClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    onTranslateToggle(message);
    onClose();
  };

  const handleDeleteMenuClick = () => {
    soundFX.playClick();
    triggerHaptic('medium');
    setShowDeleteConfirmSheet(true);
  };

  const handleConfirmDelete = () => {
    soundFX.playClick();
    triggerHaptic('heavy');
    onDelete(message.id, alsoDeleteForPartner);
    setShowDeleteConfirmSheet(false);
    onClose();
  };

  const handleReportClick = () => {
    soundFX.playClick();
    triggerHaptic('light');
    setShowReportSheet(true);
  };

  const handleConfirmReport = () => {
    soundFX.playClick();
    triggerHaptic('medium');
    onReport(message.id, selectedReportReason);
    setShowReportSheet(false);
    onClose();
  };

  const handleConfirmForward = (targetConvId: string) => {
    soundFX.playClick();
    triggerHaptic('medium');
    onForward(targetConvId, message.text);
    setShowForwardSheet(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[4px]">
        {/* Backdrop click dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (!showInstagramPicker) {
              onClose();
            }
          }}
          className="absolute inset-0 cursor-pointer"
        />

        {/* Main Menu Modal */}
        {!showForwardSheet && !showReportSheet && !showDeleteConfirmSheet && !showInstagramPicker && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 10 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className="relative z-10 w-full max-w-[290px] flex flex-col items-center select-none"
          >
            {/* Highlighted Message Excerpt Preview Bubble */}
            <div className="w-full mb-3 px-3.5 py-2.5 bg-zinc-900/90 border border-zinc-800 rounded-2xl text-center shadow-lg">
              <p className="text-xs text-zinc-300 line-clamp-2 italic font-normal">
                "{message.text}"
              </p>
            </div>

            {/* TOP REACTION EMOJIS FLOATING BAR - EXACTLY 6 EMOJIS + DISTINCT BORDERED PLUS BUTTON */}
            <div className="w-full mb-2 bg-[#262626] border border-zinc-700/60 rounded-full px-2 py-1.5 shadow-2xl flex items-center justify-between space-x-1">
              <div className="flex items-center justify-around flex-1">
                {quickEmojis.slice(0, 6).map((emoji) => {
                  const isSelected = currentReaction === emoji;
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleReactionClick(emoji)}
                      className={`relative p-1 rounded-full text-2xl transition-all duration-150 transform hover:scale-125 active:scale-95 cursor-pointer select-none leading-none ${
                        isSelected ? 'bg-white/20 scale-110 shadow-inner' : ''
                      }`}
                    >
                      <span>{emoji}</span>
                      {isSelected && (
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#22C55E] rounded-full border border-black" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Extra Emojis Plus Button with Distinct Clear Border */}
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  setShowInstagramPicker(true);
                }}
                className="w-8 h-8 rounded-full border border-zinc-500/80 bg-zinc-800/90 hover:bg-zinc-700 hover:border-zinc-300 text-zinc-200 shadow-md flex items-center justify-center transition-all duration-150 transform hover:scale-110 active:scale-90 cursor-pointer flex-shrink-0 ml-1"
                title="Pick more reactions & customize"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* ACTION OPTIONS LIST (TIKTOK DARK CLEAN STYLE) */}
            <div className="w-full bg-[#1F1F1F] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl divide-y divide-zinc-800/80 text-white">
              {/* 1. Reply */}
              <button
                type="button"
                onClick={handleReplyClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/80 active:bg-zinc-800 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Reply className="w-[18px] h-[18px] text-zinc-300 group-hover:text-white stroke-[2]" />
                  <span className="text-[14px] font-medium text-zinc-100 group-hover:text-white">
                    {t('reply', 'Reply')}
                  </span>
                </div>
              </button>

              {/* 2. Forward */}
              <button
                type="button"
                onClick={handleForwardClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/80 active:bg-zinc-800 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Forward className="w-[18px] h-[18px] text-zinc-300 group-hover:text-white stroke-[2]" />
                  <span className="text-[14px] font-medium text-zinc-100 group-hover:text-white">
                    {t('forward', 'Forward')}
                  </span>
                </div>
              </button>

              {/* 3. Copy */}
              <button
                type="button"
                onClick={handleCopyClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/80 active:bg-zinc-800 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Copy className="w-[18px] h-[18px] text-zinc-300 group-hover:text-white stroke-[2]" />
                  <span className="text-[14px] font-medium text-zinc-100 group-hover:text-white">
                    {t('copy', 'Copy')}
                  </span>
                </div>
              </button>

              {/* 4. Translate / Show original */}
              <button
                type="button"
                onClick={handleTranslateClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/80 active:bg-zinc-800 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Languages className="w-[18px] h-[18px] text-zinc-300 group-hover:text-white stroke-[2]" />
                  <span className="text-[14px] font-medium text-zinc-100 group-hover:text-white">
                    {isTranslated ? t('show_original', 'Show original') : t('translate', 'Translate')}
                  </span>
                </div>
              </button>

              {/* 5. Delete (Red accent) */}
              <button
                type="button"
                onClick={handleDeleteMenuClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-red-500/10 active:bg-red-500/20 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Trash2 className="w-[18px] h-[18px] text-[#FE2C55] stroke-[2]" />
                  <span className="text-[14px] font-medium text-[#FE2C55]">
                    {t('delete', 'Delete')}
                  </span>
                </div>
              </button>

              {/* 6. Report */}
              <button
                type="button"
                onClick={handleReportClick}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/80 active:bg-zinc-800 transition-colors cursor-pointer group text-left"
              >
                <div className="flex items-center space-x-3">
                  <Flag className="w-[18px] h-[18px] text-zinc-400 group-hover:text-zinc-200 stroke-[2]" />
                  <span className="text-[14px] font-medium text-zinc-300 group-hover:text-white">
                    {t('report', 'Report')}
                  </span>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* DELETE CONFIRMATION MODAL (TIKTOK STYLE) */}
        {showDeleteConfirmSheet && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-[310px] bg-[#1E1E1E] border border-zinc-800 rounded-3xl p-5 text-white shadow-2xl select-none"
          >
            <div className="text-center">
              <h4 className="text-[17px] font-bold text-white tracking-tight">
                Delete message
              </h4>
              <p className="text-[13px] text-zinc-400 mt-1.5 leading-snug">
                Are you sure you want to delete this message?
              </p>
            </div>

            {/* Checkbox: Also delete for [Name] */}
            <div
              onClick={() => {
                soundFX.playClick();
                triggerHaptic('light');
                setAlsoDeleteForPartner(!alsoDeleteForPartner);
              }}
              className="flex items-center space-x-3 mt-4 px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800/90 hover:bg-zinc-800/90 hover:border-zinc-700 cursor-pointer transition-colors"
            >
              <div
                className={`w-[18px] h-[18px] rounded-[5px] flex items-center justify-center transition-all ${
                  alsoDeleteForPartner
                    ? 'bg-[#FE2C55] border border-[#FE2C55] text-white'
                    : 'border border-zinc-600 bg-zinc-800/80'
                }`}
              >
                {alsoDeleteForPartner && (
                  <Check className="w-3.5 h-3.5 stroke-[3] text-white" />
                )}
              </div>
              <span className="text-[13px] font-medium text-zinc-200">
                Also delete for {conversation.partnerName || 'partner'}
              </span>
            </div>

            {/* Buttons: Cancel & Delete */}
            <div className="grid grid-cols-2 gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('light');
                  setShowDeleteConfirmSheet(false);
                }}
                className="py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-750 text-[13px] font-semibold text-zinc-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="py-2.5 rounded-xl bg-[#FE2C55] hover:bg-[#e02449] active:bg-[#c91e3e] text-[13px] font-bold text-white transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </motion.div>
        )}

        {/* INSTAGRAM-STYLE CUSTOM EMOJI PICKER MODAL */}
        <InstagramEmojiPickerModal
          isOpen={showInstagramPicker}
          onClose={() => {
            setShowInstagramPicker(false);
          }}
          onSelectReaction={(emoji) => {
            handleReactionClick(emoji);
            setShowInstagramPicker(false);
          }}
          onQuickReactionsChange={(newReactions) => {
            setQuickEmojis(newReactions);
          }}
        />

        {/* FORWARD SHEET MODAL */}
        {showForwardSheet && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="relative z-10 w-full max-w-[320px] bg-[#1E1E1E] border border-zinc-800 rounded-3xl p-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <Forward className="w-5 h-5 text-white" />
                <h4 className="text-[16px] font-bold">Forward to</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowForwardSheet(false)}
                className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-4 max-h-[220px] overflow-y-auto space-y-2">
              {allConversations.length > 0 ? (
                allConversations.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleConfirmForward(c.id)}
                    className="w-full flex items-center justify-between p-2 rounded-2xl hover:bg-zinc-800/80 active:scale-[0.98] transition-all cursor-pointer group text-left"
                  >
                    <div className="flex items-center space-x-2.5">
                      <img
                        src={c.partnerAvatar}
                        alt={c.partnerName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-zinc-700"
                      />
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-orange-400">
                          {c.partnerName}
                        </p>
                        <p className="text-[10px] text-zinc-400">
                          Level {c.partnerLevel} · {c.partnerGender}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FF4D6D] hover:bg-[#FF3355] text-white text-[11px] font-bold">
                      Send
                    </span>
                  </button>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-zinc-400">
                  No other active conversations found.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowForwardSheet(false)}
              className="w-full py-2.5 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300"
            >
              Cancel
            </button>
          </motion.div>
        )}

        {/* REPORT SHEET MODAL */}
        {showReportSheet && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className="relative z-10 w-full max-w-[320px] bg-[#1E1E1E] border border-zinc-800 rounded-3xl p-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <h4 className="text-[16px] font-bold">Report Message</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowReportSheet(false)}
                className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 mt-3 mb-2">
              Why are you reporting this message?
            </p>

            <div className="space-y-1.5 my-3 max-h-[220px] overflow-y-auto">
              {REPORT_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReportReason(reason)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                    selectedReportReason === reason
                      ? 'bg-red-500/20 text-red-200 border border-red-500/40 font-bold'
                      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                  }`}
                >
                  <span>{reason}</span>
                  {selectedReportReason === reason && <Check className="w-3.5 h-3.5 text-red-400" />}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                type="button"
                onClick={() => setShowReportSheet(false)}
                className="py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReport}
                className="py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white shadow-lg shadow-red-600/30"
              >
                Submit Report
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
};

