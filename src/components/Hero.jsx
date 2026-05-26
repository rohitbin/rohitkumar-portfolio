import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code, Sparkles, Terminal, Cpu } from 'lucide-react';
import avatarImg from '../assets/avatar.jpg';

const techBadges = [
  { name: 'React.js', color: 'from-blue-500/20 to-blue-600/5', textColor: 'text-blue-400', border: 'border-blue-500/20' },
  { name: 'React Native', color: 'from-cyan-500/20 to-cyan-600/5', textColor: 'text-cyan-400', border: 'border-cyan-500/20' },
  { name: 'JavaScript', color: 'from-yellow-500/20 to-yellow-600/5', textColor: 'text-yellow-400', border: 'border-yellow-500/20' },
  { name: 'Supabase', color: 'from-emerald-500/20 to-emerald-600/5', textColor: 'text-emerald-400', border: 'border-emerald-500/20' },
  { name: 'AI Tools', color: 'from-purple-500/20 to-pink-600/5', textColor: 'text-purple-400', border: 'border-purple-500/20' },
];

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)] mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-purple-200 uppercase font-sans">
              Available for Opportunities
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-white mb-6">
            Computer Science Graduate & <br />
            <span className="text-gradient-purple-blue">Software Developer</span>
          </h1>

          {/* Subheading */}
          <p className="font-sans text-lg text-gray-300 max-w-xl leading-relaxed mb-8">
            Building responsive web and mobile applications with modern technologies and AI-assisted workflows. Turning complex problems into sleek, production-ready code.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 font-sans font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl px-8 py-4 transition-all duration-300 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.6)] hover:scale-[1.02]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 font-sans font-bold text-sm tracking-wider uppercase text-gray-300 hover:text-white bg-brand-card hover:bg-purple-950/20 border border-purple-500/20 hover:border-purple-500/50 rounded-xl px-8 py-4 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:scale-[1.02]"
            >
              Contact Me
            </a>
          </div>

          {/* Badges garden */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-purple-300/40 uppercase tracking-widest mr-2">Key Stack:</span>
            {techBadges.map((badge, idx) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.1, duration: 0.4 }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-br ${badge.color} border ${badge.border} ${badge.textColor} text-xs font-semibold`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                {badge.name}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Interactive Image container */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Avatar Graphic container */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full flex items-center justify-center">
            
            {/* Outer rotation ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/30 animate-[spin_40s_linear_infinite]" />
            {/* Inner rotation ring */}
            <div className="absolute inset-4 rounded-full border border-purple-500/10 animate-[spin_20s_linear_infinite_reverse]" />

            {/* Backdrop glow */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-purple-600/20 to-blue-600/20 blur-xl animate-pulse" />

            {/* Glowing borders container */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden glass-panel glow-card flex items-center justify-center p-3">
              <img 
                src={avatarImg} 
                alt="Digital holographic developer representation" 
                className="w-full h-full object-cover rounded-2xl opacity-90 hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating Mini Card 1: React Native */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 sm:-left-8 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="p-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                <Code className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-mono text-cyan-300/60 uppercase">Developing</p>
                <p className="text-xs font-bold text-white leading-none">React Native</p>
              </div>
            </motion.div>

            {/* Floating Mini Card 2: Supabase */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-6 -right-4 sm:-right-8 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-panel border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="p-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-mono text-emerald-300/60 uppercase">Database</p>
                <p className="text-xs font-bold text-white leading-none">Supabase DB</p>
              </div>
            </motion.div>

            {/* Floating Mini Card 3: AI workflows */}
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-6 left-12 flex items-center gap-2 px-3 py-2 rounded-xl glass-panel border-purple-500/20 text-xs font-semibold text-purple-200"
            >
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>AI-Assisted Workflow</span>
            </motion.div>
          </div>
        </motion.div>
        
      </div>

      {/* Down arrow link indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 hover:text-white transition-colors cursor-pointer pointer-events-auto">
        <a href="#about" className="flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-purple-500" />
          </motion.div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
