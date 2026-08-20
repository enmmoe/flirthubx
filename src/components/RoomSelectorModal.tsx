import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Plus, Users, X } from 'lucide-react';
import { Room } from '../types';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';
import { useLanguage } from '../utils/i18n';

interface RoomSelectorModalProps {
  rooms: Room[];
  currentRoomId: string;
  onClose: () => void;
  onSelectRoom: (roomId: string) => void;
  onCreateNewTable: () => void;
}

export const RoomSelectorModal: React.FC<RoomSelectorModalProps> = ({
  rooms,
  currentRoomId,
  onClose,
  onSelectRoom,
  onCreateNewTable,
}) => {
  const { t } = useLanguage();
  const handleJoin = (roomId: string, count: number, max: number) => {
    if (count >= max) {
      soundFX.playClick();
      triggerHaptic('warning');
      return;
    }
    soundFX.playClick();
    triggerHaptic('success');
    onSelectRoom(roomId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm bg-gradient-to-b from-[#33465E] to-[#203043] rounded-3xl p-5 text-white relative max-h-[80vh] flex flex-col border-4 border-white shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-white/20">
          <div>
            <h3 className="text-lg font-black text-white flex items-center space-x-2 uppercase tracking-wide">
              <RefreshCw className="w-5 h-5 text-[#38BDF8] drop-shadow" />
              <span>{t('select_table_room', 'Select Table Lounge')}</span>
            </h3>
            <p className="text-xs text-zinc-300 font-bold">Select an active room table to join</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 w-8 h-8 rounded-xl bg-[#152332] border border-white/20 flex items-center justify-center font-bold text-xs cursor-pointer shadow-sm"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Create New Table Button */}
        <button
          onClick={() => {
            soundFX.playClick();
            triggerHaptic('medium');
            onCreateNewTable();
          }}
          className="w-full my-3 py-3 bg-gradient-to-b from-[#22C55E] to-[#15803D] border-b-4 border-[#14532D] hover:from-[#4ADE80] text-white font-black text-xs rounded-2xl flex items-center justify-center space-x-2 transition-transform active:translate-y-1 active:border-b-0 cursor-pointer shadow-[0_4px_16px_rgba(34,197,94,0.4)] uppercase tracking-wide"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>CREATE NEW TABLE</span>
        </button>

        {/* Rooms List */}
        <div className="space-y-2 overflow-y-auto pr-1 flex-1">
          {rooms.map((rm) => {
            const isCurrent = rm.id === currentRoomId;
            const isFull = rm.players.length >= rm.maxPlayers;

            return (
              <div
                key={rm.id}
                onClick={() => !isCurrent && handleJoin(rm.id, rm.players.length, rm.maxPlayers)}
                className={`p-3 rounded-2xl flex items-center justify-between transition-all border-2 ${
                  isCurrent
                    ? 'bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white border-white shadow-md'
                    : isFull
                    ? 'bg-[#152332]/60 border-white/10 opacity-60 cursor-not-allowed'
                    : 'bg-[#1D2B3D] border-white/30 hover:border-white shadow-md cursor-pointer'
                }`}
              >
                <div>
                  <h4 className="text-xs font-black flex items-center space-x-1.5 uppercase">
                    <span>{rm.name}</span>
                    {isCurrent && (
                      <span className="text-[9px] bg-[#FBBF24] text-[#78350F] font-black px-2 py-0.5 rounded-full border border-white">
                        ACTIVE
                      </span>
                    )}
                  </h4>
                  <p className={`text-[10px] font-bold flex items-center space-x-1.5 mt-0.5 ${isCurrent ? 'text-white' : 'text-zinc-300'}`}>
                    <span className={`w-2 h-2 rounded-full ${isFull ? 'bg-rose-500' : 'bg-[#4ADE80]'}`} />
                    <span>{isFull ? 'Table Full' : 'Active Lounge'}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`text-xs font-black font-mono flex items-center space-x-1 ${isCurrent ? 'text-white' : 'text-[#38BDF8]'}`}>
                    <Users className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{rm.players.length}/{rm.maxPlayers}</span>
                  </span>
                  {!isCurrent && (
                    <span
                      className={`text-[10px] font-black px-2.5 py-1 rounded-xl uppercase ${
                        isFull
                          ? 'bg-[#152332] text-zinc-500 border border-white/10'
                          : 'bg-gradient-to-b from-[#22C55E] to-[#15803D] text-white border-b border-[#14532D] shadow-sm'
                      }`}
                    >
                      {isFull ? 'FULL' : 'JOIN'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
