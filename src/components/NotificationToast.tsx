import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationToastProps {
  message: string | null;
  onDismiss: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ message, onDismiss }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          onClick={onDismiss}
          className="fixed top-14 left-1/2 -translate-x-1/2 z-50 max-w-xs w-[90%] bg-gradient-to-b from-[#33465E] to-[#203043] px-4 py-3 rounded-2xl text-white flex items-center justify-between cursor-pointer border-2 border-white shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        >
          <p className="text-xs font-black text-white">{message}</p>
          <span className="text-xs text-[#38BDF8] font-black ml-2">✕</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
