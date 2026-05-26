import React from 'react';

const BackgroundGlow = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-dots">
      {/* Ambient background glows */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-purple-700/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-[30%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-blue-700/10 blur-[140px] animate-pulse-glow animation-delay-2000" />
      <div className="absolute bottom-[20%] left-[5%] w-[35rem] h-[35rem] rounded-full bg-pink-700/5 blur-[120px] animate-pulse-glow animation-delay-4000" />
      <div className="absolute bottom-[-10%] right-[10%] w-[45rem] h-[45rem] rounded-full bg-purple-700/10 blur-[150px] animate-pulse-glow" />
      
      {/* Radial overlay to darken edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#03030e] via-transparent to-[#03030e]" />
    </div>
  );
};

export default BackgroundGlow;
