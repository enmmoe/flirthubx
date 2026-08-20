import React, { useEffect } from 'react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  isLoading?: boolean;
  progress?: number;
  onStartGame: () => void;
  heroImage?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onStartGame,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onStartGame();
    }, 3600);

    return () => clearTimeout(timer);
  }, [onStartGame]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 1, 0] }}
      transition={{
        duration: 3.6,
        times: [0, 0.85, 0.93, 1],
        ease: 'easeInOut',
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000] text-white overflow-hidden select-none p-6"
    >
      {/* Centered Vector Logo Container with Subtle Forward Scale Motion */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1.04 }}
        transition={{ duration: 3.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex items-center justify-center max-w-xl sm:max-w-2xl w-full"
      >
        {/*
          Cinematic Horizontal Reveal Sequence:
          1. 0.0s - 0.3s: Pitch black background
          2. 0.3s - 0.8s: Green vertical accent bar reveals cleanly from darkness
          3. 0.8s - 1.1s: Brief hold on green bar
          4. 1.1s - 2.5s: FLIRTHUBX letters reveal smoothly left-to-right
          5. 2.5s - 3.2s: Hold completed logo with subtle forward scale
          6. 3.2s - 3.6s: Smooth fade transition into the game
        */}
        <motion.div
          initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          animate={{
            clipPath: [
              'inset(0% 100% 0% 0%)', // Pitch black
              'inset(0% 100% 0% 0%)', // Initial delay
              'inset(0% 92% 0% 0%)',   // Green vertical bar revealed
              'inset(0% 92% 0% 0%)',   // Pause on green bar
              'inset(0% 0% 0% 0%)',    // Complete FLIRTHUBX text revealed
              'inset(0% 0% 0% 0%)',    // Hold completed logo
            ],
          }}
          transition={{
            duration: 3.2,
            times: [0, 0.08, 0.22, 0.31, 0.72, 1],
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="w-full flex items-center justify-center"
        >
          <svg
            viewBox="0 0 880 180"
            className="w-full h-auto max-w-2xl select-none filter drop-shadow-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Subtle curved arc path for the FLIRTHUBX baseline matching the reference logo */}
              <path id="flirthubxArc" d="M 80,140 Q 450,122 820,140" />
            </defs>

            {/* Brand Green Vertical Accent Bar */}
            <rect
              x="30"
              y="22"
              width="24"
              height="132"
              rx="3"
              fill="#00C853"
            />

            {/* White Arced FLIRTHUBX Typography */}
            <text
              fill="#FFFFFF"
              fontSize="128"
              fontWeight="900"
              fontFamily="Impact, 'Bebas Neue', 'Anton', 'League Gothic', 'Arial Black', sans-serif"
              letterSpacing="1px"
            >
              <textPath href="#flirthubxArc" startOffset="0%">
                FLIRTHUBX
              </textPath>
            </text>
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
