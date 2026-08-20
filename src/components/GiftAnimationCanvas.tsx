import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

export interface FlyingGiftEvent {
  id: string;
  senderName: string;
  recipientName: string;
  giftIcon: string;
  giftName: string;
  animationType: string;
}

interface GiftAnimationCanvasProps {
  events: FlyingGiftEvent[];
  onAnimationEnd: (id: string) => void;
}

export const GiftAnimationCanvas: React.FC<GiftAnimationCanvasProps> = ({
  events,
  onAnimationEnd,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {events.map((evt) => (
          <motion.div
            key={evt.id}
            initial={{ opacity: 0, scale: 0.2, x: '-20%', y: '40%' }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1.8, 1.5, 0.2],
              x: ['-20%', '0%', '20%', '0%'],
              y: ['40%', '0%', '-30%', '0%'],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
            onAnimationComplete={() => onAnimationEnd(evt.id)}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          >
            {/* Clean Flat Gift Container */}
            <div className="relative flex flex-col items-center justify-center p-6 bg-[#0A0A0A] border border-zinc-800 rounded-3xl shadow-2xl">
              <span className="text-6xl animate-bounce">{evt.giftIcon}</span>
              <p className="text-sm font-black text-white mt-2">
                {evt.senderName} sent {evt.giftName}!
              </p>
              <p className="text-xs font-semibold text-[#00C853] flex items-center space-x-1">
                <span>To {evt.recipientName}</span>
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 inline" />
              </p>

              {/* Sparkle Particles */}
              <div className="absolute -top-4 -left-4 text-amber-400 animate-spin">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-4 -right-4 text-rose-500 animate-pulse">
                <Heart className="w-6 h-6 fill-rose-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
