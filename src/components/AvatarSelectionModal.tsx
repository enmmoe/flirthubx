import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Gender } from '../types';
import { DEFAULT_AVATARS } from '../data/mockData';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';

interface AvatarSelectionModalProps {
  gender: Gender;
  onSelectAvatar: (avatarUrl: string) => void;
  onBack?: () => void;
}

export const AvatarSelectionModal: React.FC<AvatarSelectionModalProps> = ({
  gender,
  onSelectAvatar,
  onBack,
}) => {
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      soundFX.playClick();
      triggerHaptic('selection');
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContinue = () => {
    soundFX.playClick();
    triggerHaptic('success');
    const finalAvatar = selectedAvatar || DEFAULT_AVATARS[gender];
    onSelectAvatar(finalAvatar);
  };

  const handleSkip = () => {
    soundFX.playClick();
    triggerHaptic('medium');
    onSelectAvatar(DEFAULT_AVATARS[gender]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xs bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-6 text-white relative border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        {/* Top Back Arrow */}
        {onBack && (
          <button
            onClick={() => {
              soundFX.playClick();
              triggerHaptic('selection');
              onBack();
            }}
            className="absolute top-4 left-4 text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 stroke-[3]" />
          </button>
        )}

        <div className="text-center pt-2 mb-4">
          <h2
            className="text-xl font-black text-white mb-1 uppercase tracking-wide drop-shadow"
            style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
          >
            Select Your Picture
          </h2>
          <p className="text-xs text-zinc-300 font-bold">
            Choose your profile photo
          </p>
        </div>

        {/* Square Avatar Box (Unblurred) */}
        <div className="flex flex-col items-center">
          <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-[#152332] border-4 border-white flex items-center justify-center shadow-lg">
            <img
              src={selectedAvatar || DEFAULT_AVATARS[gender]}
              alt="Avatar Preview"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Plus Button / Upload Button Below Square */}
          <label className="mt-3.5 px-4 py-2.5 bg-[#1D2B3D] hover:bg-[#25374E] border-2 border-white/40 rounded-xl text-xs font-black text-white cursor-pointer transition-all flex items-center space-x-1.5 active:scale-95 shadow-md uppercase">
            <span className="text-base font-black leading-none text-[#38BDF8]">+</span>
            <span>Upload Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center space-y-2.5 mt-6">
          <button
            onClick={handleContinue}
            className="w-full py-3 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-2xl transition-transform active:translate-y-1 active:border-b-0 cursor-pointer shadow-[0_4px_16px_rgba(34,197,94,0.4)] uppercase tracking-wider"
          >
            Continue
          </button>
          <button
            onClick={handleSkip}
            className="text-xs text-zinc-300 hover:text-white font-bold transition-colors cursor-pointer py-1 uppercase"
          >
            Skip
          </button>
        </div>
      </motion.div>
    </div>
  );
};

