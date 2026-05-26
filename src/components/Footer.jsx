import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import logoImg from '../assets/logo.jpg';



const Footer = () => {
  return (
    <footer className="relative py-12 overflow-hidden border-t border-purple-950/20 bg-[#03030b]">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-2">
          <img 
            src={logoImg} 
            alt="Rohit Logo" 
            className="w-7 h-7 object-cover rounded-md border border-purple-500/20" 
          />
          <span className="font-heading font-medium text-sm tracking-tight text-white">
            Rohit<span className="text-purple-500">.</span>
          </span>
        </div>

        {/* Center: Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/rohitbin"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-purple-950/40 border border-purple-900/10 text-gray-500 hover:text-white hover:border-purple-500/30 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/rohit-bind-318a09265/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-purple-950/40 border border-purple-900/10 text-gray-500 hover:text-white hover:border-purple-500/30 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:developer.email@gmail.com"
            className="p-2 rounded-lg bg-purple-950/40 border border-purple-900/10 text-gray-500 hover:text-white hover:border-purple-500/30 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right Side: Copyright & Signature */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-1 font-sans text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Rohit Bind. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-0.5">
            Designed & Engineered with 
            <Heart className="w-3 h-3 text-purple-500 fill-current animate-pulse" /> 
            by <strong className="text-gray-400">Rohit Bind</strong>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
