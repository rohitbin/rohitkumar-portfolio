import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import logoImg from '../assets/logo.jpg';


const LoadingScreen = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadComplete, 500); // Small buffer before clearing loading screen
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03030e]"
    >
      {/* Background radial glow */}
      <div className="absolute w-[30rem] h-[30rem] rounded-full bg-purple-600/10 blur-[100px] animate-pulse-glow" />

      <div className="relative flex flex-col items-center max-w-xs w-full px-6">
        {/* Logo/Brand Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-8 relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-blue-600 shadow-[0_0_30px_rgba(139,92,246,0.3)] overflow-hidden"
        >
          <img src={logoImg} alt="Rohit Logo" className="w-full h-full object-cover rounded-2xl" />
          <div className="absolute inset-0 rounded-2xl border border-white/20 animate-pulse pointer-events-none" />
        </motion.div>

        {/* Text */}
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-heading font-medium text-lg tracking-wider text-purple-100 mb-2"
        >
          CREATING SCALE
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.4 }}
          className="text-xs text-purple-300/60 mb-6 font-mono"
        >
          Initializing Portfolio...
        </motion.p>

        {/* Progress Bar Container */}
        <div className="w-full h-[3px] bg-purple-950/50 rounded-full overflow-hidden border border-purple-900/10 relative">
          {/* Animated fill */}
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Progress percentage text */}
        <motion.span 
          className="mt-2 text-xs font-mono text-purple-300/40"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          {progress}%
        </motion.span>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
