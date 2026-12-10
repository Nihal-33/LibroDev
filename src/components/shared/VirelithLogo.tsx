import React from 'react';

interface VirelithLogoProps {
  className?: string;
}

export default function VirelithLogo({ className = 'h-8 w-8' }: VirelithLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 100"
      fill="none"
      aria-label="Virelith Logo"
      className={className}
    >
      {/* Academic Mortarboard Cap */}
      <path d="M60 7L81 17.5L60 28L39 17.5L60 7Z" fill="#D97706" />
      <path d="M48 22.5V30.5C55.5 34.5 64.5 34.5 72 30.5V22.5L60 28.5L48 22.5Z" fill="#B45309" />
      <rect x="75.5" y="18.5" width="2" height="14" rx="1" fill="#D97706" />
      <circle cx="76.5" cy="34" r="2" fill="#D97706" />

      {/* Central Sapphire V Pillar */}
      <path d="M35 32H49L60 60L71 32H85L60 93L35 32Z" fill="#2D68B8" />

      {/* Left Code Bracket Wing (<) */}
      <path d="M32 40L8 56L48 80L45 72L19 56L35 47L32 40Z" fill="#086959" />

      {/* Right Code Bracket Wing (>) */}
      <path d="M88 40L112 56L72 80L75 72L101 56L85 47L88 40Z" fill="#086959" />
    </svg>
  );
}
