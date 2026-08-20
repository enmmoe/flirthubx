import React from 'react';
import { PROFILE_FRAMES } from '../data/framesData';
import { ProfileFrameSvg } from './ProfileFrameSvg';

interface AvatarFrameProps {
  src: string;
  alt?: string;
  frameId?: string;
  sizeClassName?: string;
  roundedClassName?: string;
  onClick?: () => void;
  showCustomLabel?: boolean;
  customLabel?: string;
  is3dInteractive?: boolean;
}

export const AvatarFrame: React.FC<AvatarFrameProps> = ({
  src,
  alt = 'Avatar',
  frameId = 'none',
  sizeClassName = 'w-20 h-20',
  roundedClassName = 'rounded-2xl',
  onClick,
  showCustomLabel = false,
  customLabel,
}) => {
  const isNone = !frameId || frameId === 'none' || frameId.startsWith('locked');
  const frame = PROFILE_FRAMES.find((f) => f.id === frameId);

  if (isNone) {
    return (
      <div
        onClick={onClick}
        className={`relative ${sizeClassName} ${roundedClassName} overflow-hidden bg-[#1E293B] flex-shrink-0 ${
          onClick ? 'cursor-pointer' : ''
        } border-2 border-white/80 shadow-md`}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {showCustomLabel && customLabel && (
          <div className="absolute bottom-0 inset-x-0 bg-black/75 backdrop-blur-xs py-0.5 px-1 text-center">
            <span className="text-[9px] font-black text-amber-300 uppercase tracking-tight truncate block">
              {customLabel}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`relative ${sizeClassName} flex-shrink-0 select-none ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Underlying Avatar Photo Container (Padded so frame surrounds it naturally) */}
      <div className="absolute inset-[8%] rounded-xl overflow-hidden bg-[#1E293B] shadow-inner">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Subtle vignette / gloss */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
      </div>

      {/* 3D Profile Frame SVG Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]">
        <ProfileFrameSvg frameId={frameId} className="w-full h-full" isStorePreview={false} />
      </div>

      {/* Optional Animated Glow / Pulse for Epic & Legendary frames */}
      {frame?.isAnimated && (
        <div className="absolute -inset-0.5 rounded-2xl bg-amber-400/10 blur-xs -z-10 animate-pulse pointer-events-none" />
      )}

      {/* Custom Label if requested (e.g. OBERON, 20) */}
      {showCustomLabel && customLabel && (
        <div className="absolute -bottom-2 inset-x-0 z-20 flex justify-center pointer-events-none">
          <div className="bg-[#B45309] border border-amber-300 text-white font-black text-[8.5px] px-2 py-0.5 rounded-full shadow-md uppercase tracking-tight flex items-center space-x-0.5 whitespace-nowrap">
            <span>🔥</span>
            <span>{customLabel}</span>
            <span>🔥</span>
          </div>
        </div>
      )}
    </div>
  );
};
