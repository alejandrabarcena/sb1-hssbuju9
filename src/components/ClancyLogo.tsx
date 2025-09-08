import React from 'react';

interface ClancyLogoProps {
  className?: string;
}

const ClancyLogo: React.FC<ClancyLogoProps> = ({ className = "" }) => {
  return (
    <div className={`${className}`}>
      <svg viewBox="0 0 200 60" className="w-full h-full">
        <text 
          x="100" 
          y="35" 
          textAnchor="middle" 
          className="fill-stone-900 font-bold text-2xl font-typewriter"
          style={{ fontSize: '24px' }}
        >
          CLANCY
        </text>
        <line 
          x1="20" 
          y1="45" 
          x2="180" 
          y2="45" 
          stroke="#f59e0b" 
          strokeWidth="3"
        />
      </svg>
    </div>
  );
};

export default ClancyLogo;