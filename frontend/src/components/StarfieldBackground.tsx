import React, { useMemo } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animationDuration: number;
  animationDelay: number;
}

const StarfieldBackground: React.FC = () => {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.7 + 0.2,
      animationDuration: Math.random() * 4 + 2,
      animationDelay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Hero background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/assets/generated/space-hero-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.35,
        }}
      />
      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, oklch(0.07 0.015 250 / 0.85) 0%, oklch(0.10 0.02 250 / 0.75) 50%, oklch(0.08 0.02 260 / 0.85) 100%)',
        }}
      />
      {/* Animated stars */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {stars.map(star => (
          <circle
            key={star.id}
            cx={`${star.x}%`}
            cy={`${star.y}%`}
            r={star.size}
            fill="white"
            style={{
              opacity: star.opacity,
              animation: `twinkle ${star.animationDuration}s ease-in-out ${star.animationDelay}s infinite`,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default StarfieldBackground;
