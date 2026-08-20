import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gender } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';

interface OnboardingModalProps {
  onComplete: (data: { name: string; age: number; gender: Gender }) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<Gender | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFX.playClick();

    if (!name.trim()) {
      setError('Please enter your name.');
      triggerHaptic('error');
      return;
    }

    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 18) {
      setError('You must be at least 18 years old to join FlirtHubX.');
      triggerHaptic('error');
      return;
    }

    if (!gender) {
      setError('Please select your gender.');
      triggerHaptic('error');
      return;
    }

    setError(null);
    triggerHaptic('success');
    onComplete({ name: name.trim(), age: ageNum, gender });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-6 text-white relative border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        <div className="text-center mb-6">
          <h2
            className="text-2xl font-black mt-2 text-white uppercase tracking-wide drop-shadow"
            style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
          >
            Create Your Profile
          </h2>
          <p className="text-xs text-zinc-300 font-bold mt-1">Join the FlirtHubX 3D Lounge</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div>
            <label className="block text-xs font-black text-zinc-200 uppercase tracking-wider mb-1">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full bg-[#152332] border-2 border-white/30 rounded-2xl px-4 py-3 text-sm font-bold text-white placeholder-zinc-400 focus:outline-none focus:border-[#38BDF8] transition-colors shadow-inner"
              maxLength={20}
            />
          </div>

          {/* Age Input */}
          <div>
            <label className="block text-xs font-black text-zinc-200 uppercase tracking-wider mb-1">
              Your Age (18+)
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 21"
              className="w-full bg-[#152332] border-2 border-white/30 rounded-2xl px-4 py-3 text-sm font-bold text-white placeholder-zinc-400 focus:outline-none focus:border-[#38BDF8] transition-colors shadow-inner"
              min={18}
              max={99}
            />
          </div>

          {/* Gender Selector */}
          <div>
            <label className="block text-xs font-black text-zinc-200 uppercase tracking-wider mb-1.5">
              Select Gender
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {(['Boy', 'Girl'] as Gender[]).map((g) => {
                const isSelected = gender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      triggerHaptic('selection');
                      setGender(g);
                    }}
                    className={`py-3 rounded-2xl text-xs font-black uppercase transition-all cursor-pointer border-2 ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white border-white shadow-md scale-[1.02]'
                        : 'bg-[#1D2B3D] text-zinc-300 border-white/30 hover:border-white'
                    }`}
                  >
                    {g === 'Boy' ? '👦 Boy' : '👧 Girl'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-rose-300 font-black text-center bg-[#152332] border border-rose-500/50 py-2.5 rounded-xl shadow-sm"
            >
              ⚠️ {error}
            </motion.p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 mt-2 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-sm rounded-2xl transition-transform active:translate-y-1 active:border-b-0 cursor-pointer shadow-[0_6px_20px_rgba(34,197,94,0.4)] uppercase tracking-wider"
          >
            Continue
          </button>
        </form>
      </motion.div>
    </div>
  );
};
