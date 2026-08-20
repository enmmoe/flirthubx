import React from 'react';

interface Bottle3DProps {
  className?: string;
  rotationAngle?: number;
}

export const Bottle3D: React.FC<Bottle3DProps> = ({
  className = 'w-32 h-32',
  rotationAngle = 0,
}) => {
  return (
    <div
      className={`relative flex items-center justify-center transition-transform duration-100 ${className}`}
      style={{
        transform: `rotate(${rotationAngle}deg)`,
      }}
    >
      {/* Soft realistic drop shadow on table surface */}
      <div className="absolute w-36 h-7 bg-black/80 blur-md rounded-full translate-y-4 scale-y-40 pointer-events-none" />

      {/* SVG Wine Bottle Matching Uploaded Photo 100% */}
      <svg
        viewBox="0 0 220 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_8px_18px_rgba(0,0,0,0.9)]"
      >
        <defs>
          {/* Deep Dark Obsidian / Wine Glass Gradient */}
          <linearGradient id="wineGlassBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#323440" />
            <stop offset="18%" stopColor="#1E2028" />
            <stop offset="50%" stopColor="#121318" />
            <stop offset="85%" stopColor="#0A0B0E" />
            <stop offset="100%" stopColor="#040406" />
          </linearGradient>

          {/* Deep Burgundy Red Neck Collar Ring Gradient */}
          <linearGradient id="burgundyCollar" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B91C2C" />
            <stop offset="40%" stopColor="#800E1A" />
            <stop offset="100%" stopColor="#45050C" />
          </linearGradient>

          {/* Matte Black Capsule Neck Sleeve Gradient */}
          <linearGradient id="matteCapsule" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#40424D" />
            <stop offset="30%" stopColor="#22242C" />
            <stop offset="80%" stopColor="#14151A" />
            <stop offset="100%" stopColor="#090A0D" />
          </linearGradient>

          {/* Clean White Paper Label Gradient */}
          <linearGradient id="whiteLabelPaper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#FAF2EE" />
            <stop offset="100%" stopColor="#EAE2DE" />
          </linearGradient>

          {/* Label Surface Shadow / Contour Overlay */}
          <linearGradient id="labelShading" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="80%" stopColor="#000000" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
          </linearGradient>

          {/* Specular White Glass Gloss Curve Highlight */}
          <linearGradient id="glassGlossHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Dark Shadow Silhouette Base */}
        <path
          d="M 12,18 C 12,11 20,9 30,9 L 126,9 C 150,9 158,21 166,27 L 206,27 C 209,27 211,29 211,32 L 211,38 C 211,41 209,43 206,43 L 166,43 C 158,49 150,61 126,61 L 30,61 C 20,61 12,59 12,52 Z"
          fill="#020204"
        />

        {/* 2. Primary Dark Obsidian Wine Bottle Body */}
        <path
          d="M 14,20 C 14,13 22,11 32,11 L 126,11 C 150,11 158,23 166,28 L 206,28 C 208,28 209,29 209,31 L 209,39 C 209,41 208,42 206,42 L 166,42 C 158,47 150,59 126,59 L 32,59 C 22,59 14,57 14,50 Z"
          fill="url(#wineGlassBody)"
          stroke="#090A0D"
          strokeWidth="1.2"
        />

        {/* 3. Base Push-In Concavity (Punt) */}
        <path
          d="M 14,20 C 8,28 8,42 14,50 C 18,44 18,26 14,20 Z"
          fill="#020204"
          opacity="0.9"
        />

        {/* 4. Large Clean Off-White Rectangular Label */}
        <rect
          x="44"
          y="13"
          width="74"
          height="44"
          rx="1"
          fill="url(#whiteLabelPaper)"
          stroke="#D8D8E0"
          strokeWidth="0.8"
        />
        {/* Soft Label Shading to mimic curved surface */}
        <rect
          x="44"
          y="13"
          width="74"
          height="44"
          rx="1"
          fill="url(#labelShading)"
          pointerEvents="none"
        />

        {/* 5. Deep Red Burgundy Collar Ring (Visible between bottle shoulder & black capsule) */}
        <path
          d="M 160,27.5 L 168,27.5 C 169,27.5 169.5,28 169.5,29 L 169.5,41 C 169.5,42 169,42.5 168,42.5 L 160,42.5 C 159,40 159,30 160,27.5 Z"
          fill="url(#burgundyCollar)"
          stroke="#38040A"
          strokeWidth="0.8"
        />

        {/* 6. Matte Black Neck Capsule / Sleeve */}
        <path
          d="M 168,27 L 205,27 C 207.5,27 209,28.5 209,30 L 209,40 C 209,41.5 207.5,43 205,43 L 168,43 Z"
          fill="url(#matteCapsule)"
          stroke="#0A0B0E"
          strokeWidth="0.8"
        />
        {/* Capsule Lip Rim Accent Ring */}
        <rect x="203" y="26.5" width="4.5" height="17" rx="1" fill="#2E303A" stroke="#090A0D" strokeWidth="0.6" />

        {/* 7. Sleek White Specular Gloss Reflection (Top Curve) */}
        <path
          d="M 22,14 C 40,13 120,13 138,14 C 150,15 158,21 166,27.5 L 204,27.5"
          stroke="url(#glassGlossHighlight)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 24,18 L 120,18 C 132,18 142,21 150,25"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Secondary subtle bottom rim bounce light */}
        <path
          d="M 24,52 L 120,52 C 132,52 142,49 150,45"
          stroke="#FFFFFF"
          strokeOpacity="0.15"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};


