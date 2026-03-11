import React from 'react';

const EarthOrbitalRing: React.FC = () => {
  return (
    <div className="animate-float" style={{ width: 90, height: 90 }}>
      <svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" width="90" height="90">
        {/* Orbital ring (ellipse) */}
        <ellipse
          cx="45" cy="45" rx="42" ry="14"
          fill="none"
          stroke="oklch(0.78 0.18 195 / 0.35)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        {/* Earth */}
        <defs>
          <radialGradient id="earthGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="oklch(0.65 0.18 220)" />
            <stop offset="50%" stopColor="oklch(0.45 0.15 230)" />
            <stop offset="100%" stopColor="oklch(0.25 0.10 240)" />
          </radialGradient>
          <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
            <stop offset="70%" stopColor="transparent" />
            <stop offset="100%" stopColor="oklch(0.65 0.18 220 / 0.3)" />
          </radialGradient>
          <clipPath id="earthClip">
            <circle cx="45" cy="45" r="18" />
          </clipPath>
        </defs>
        {/* Earth glow */}
        <circle cx="45" cy="45" r="22" fill="oklch(0.65 0.18 220 / 0.12)" />
        {/* Earth body */}
        <circle cx="45" cy="45" r="18" fill="url(#earthGrad)" />
        {/* Land masses (simplified) */}
        <g clipPath="url(#earthClip)" opacity="0.7">
          <ellipse cx="38" cy="40" rx="7" ry="5" fill="oklch(0.55 0.18 145)" transform="rotate(-20 38 40)" />
          <ellipse cx="52" cy="44" rx="5" ry="7" fill="oklch(0.55 0.18 145)" transform="rotate(15 52 44)" />
          <ellipse cx="42" cy="52" rx="4" ry="3" fill="oklch(0.55 0.18 145)" />
        </g>
        {/* Atmosphere shimmer */}
        <circle cx="45" cy="45" r="18" fill="none" stroke="oklch(0.78 0.18 195 / 0.25)" strokeWidth="2" />
        {/* Satellite dot orbiting */}
        <g style={{ transformOrigin: '45px 45px', animation: 'orbit-rotate 4s linear infinite' }}>
          <circle cx="87" cy="45" r="3" fill="oklch(0.78 0.16 55)" />
          <line x1="84" y1="43" x2="84" y2="47" stroke="oklch(0.78 0.16 55 / 0.8)" strokeWidth="1" />
          <line x1="82" y1="45" x2="86" y2="45" stroke="oklch(0.78 0.16 55 / 0.8)" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

export default EarthOrbitalRing;
