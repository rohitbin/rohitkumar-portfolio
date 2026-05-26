import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import logoImg from '../assets/logo.jpg';



const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Journey', href: '#journey' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle scroll event to add background style and track active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Track active section in viewport
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 120; // offset

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
      if (window.scrollY < 100) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'py-4 bg-[#03030e]/70 backdrop-blur-md border-b border-purple-950/20 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' 
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-2 group">
            <img 
              src={logoImg} 
              alt="Rohit Logo" 
              className="w-9 h-9 object-cover rounded-lg border border-purple-500/20 shadow-[0_0_15px_rgba(139,92,246,0.2)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all" 
            />
            <span className="font-heading font-semibold text-lg tracking-tight text-white group-hover:text-purple-300 transition-colors">
              Rohit<span className="text-purple-500">.</span>
            </span>
          </a>

          {/* Desktop Navigation Link Tags */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`font-sans text-sm font-medium tracking-wide transition-all relative py-1.5 ${
                      activeSection === link.href 
                        ? 'text-purple-400' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {activeSection === link.href && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Resume button / Contact link */}
            <a
              href="#contact"
              className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-white bg-purple-950/40 hover:bg-purple-900/40 border border-purple-500/20 hover:border-purple-500/50 rounded-full px-4 py-2 transition-all shadow-[0_0_15px_rgba(139,92,246,0.05)] hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
            >
              Let's Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Hamburger Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg border border-purple-950/20 text-gray-400 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 right-0 z-30 md:hidden bg-[#03030e]/95 backdrop-blur-lg border-b border-purple-950/30 overflow-hidden"
          >
            <nav className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block font-heading text-lg font-medium ${
                        activeSection === link.href ? 'text-purple-400' : 'text-gray-300'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="h-[1px] bg-purple-950/40 my-2" />

              <div className="flex items-center gap-4 justify-between">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 font-sans text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl px-5 py-2.5 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                >
                  Contact Me
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {/* Social icons */}
                <div className="flex items-center gap-3">
                  <a href="https://github.com/rohitbin" target="_blank" rel="noreferrer" className="p-2 bg-purple-950/30 border border-purple-900/20 rounded-xl text-gray-400 hover:text-white transition-all">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/in/rohit-bind-318a09265/" target="_blank" rel="noreferrer" className="p-2 bg-purple-950/30 border border-purple-900/20 rounded-xl text-gray-400 hover:text-white transition-all">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
