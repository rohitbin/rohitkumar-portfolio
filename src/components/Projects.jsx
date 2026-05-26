import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { Github } from './Icons';

import marrowImg from '../assets/project_marrow.png';
import teamImg from '../assets/project_team.png';
import aiImg from '../assets/project_ai.png';

const projects = [
  {
    title: 'Bone Marrow Donation System',
    desc: 'A full-stack donor matching system built for medical institutes. Features real-time donor-patient screening algorithms, encrypted patient health data records, and automated matching notifications.',
    image: marrowImg,
    tech: ['React.js', 'Supabase DB', 'Tailwind CSS', 'OAuth'],
    github: 'https://github.com/rohitbin',
    demo: 'https://bone-marrow-donation-system.vercel.app/',
    gradient: 'from-purple-500/20 to-pink-500/5'
  },
  {
    title: 'Team Management System',
    desc: 'A comprehensive task and Kanban collaboration tool for engineering teams. Integrates sprint boards, instant messaging, user productivity telemetry, and direct task prioritization.',
    image: teamImg,
    tech: ['React Native', 'SQLite', 'Framer Motion', 'Expo'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    gradient: 'from-blue-500/20 to-cyan-500/5'
  },
  {
    title: 'AI Based Application',
    desc: 'An intelligent code refactoring and technical Q&A application powered by Gemini and Claude APIs. Includes contextual file analysis, automatic syntax fixes, and voice prompts.',
    image: aiImg,
    tech: ['Vite', 'Gemini Pro API', 'Claude API', 'React.js'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    gradient: 'from-pink-500/20 to-purple-500/5'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' } 
  }
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
            Case Studies
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Recent <span className="text-gradient-purple-blue">Projects</span>
          </h2>
          <p className="font-sans text-gray-400 mt-4 leading-relaxed">
            Here are some of the key applications I have designed and engineered, showcasing a blend of robust database setups, cross-platform layouts, and third-party API integrations.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="glass-panel rounded-3xl overflow-hidden border border-purple-950/20 flex flex-col justify-between relative group hover:scale-[1.01] transition-transform duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.3)] glow-card"
            >
              {/* Background gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

              <div>
                {/* Image Container */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden border-b border-purple-950/20">
                  <div className="absolute inset-0 bg-purple-950/30 z-10 group-hover:bg-transparent transition-colors duration-300" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category code icon */}
                  <div className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-brand-bg/80 backdrop-blur-md border border-purple-500/20 text-purple-400">
                    <Code className="w-4 h-4" />
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 text-left">
                  <h3 className="font-heading font-semibold text-lg text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>
              </div>

              {/* Bottom Details */}
              <div className="p-6 pt-0 text-left">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((t) => (
                    <span 
                      key={t} 
                      className="px-2 py-0.5 rounded-md bg-purple-950/30 border border-purple-900/10 text-[9px] font-mono text-purple-300/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer Action Anchors */}
                <div className="flex items-center gap-3 pt-4 border-t border-purple-950/10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors ml-auto"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
