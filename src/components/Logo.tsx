import React from 'react';

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Outer Circle */}
      <circle cx="50" cy="50" r="48" stroke="#020617" strokeWidth="4" />
      
      {/* Curved Text: RESEARCH */}
      <defs>
        <path id="curve-top" d="M 20 50 A 30 30 0 0 1 80 50" />
        <path id="curve-bottom" d="M 20 50 A 30 30 0 0 0 80 50" />
      </defs>
      
      <text fill="#020617" fontSize="8" fontWeight="bold" letterSpacing="0.2em">
        <textPath href="#curve-top" startOffset="50%" textAnchor="middle">
          RESEARCH
        </textPath>
      </text>

      {/* Center Capsule */}
      <rect x="5" y="40" width="90" height="20" rx="10" fill="#020617" />
      <text 
        x="50" 
        y="53" 
        fill="white" 
        fontSize="10" 
        fontWeight="900" 
        textAnchor="middle" 
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        RISETHUB
      </text>

      {/* Curved Text: DEMOCRATIZATION */}
      <text fill="#020617" fontSize="5" fontWeight="bold" letterSpacing="0.1em">
        <textPath href="#curve-bottom" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">
          DEMOCRATIZATION
        </textPath>
      </text>
    </svg>
  );
};

export default Logo;
