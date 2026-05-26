import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Rocket, Briefcase } from 'lucide-react';

const timelineData = [
  {
    title: 'Computer Science Graduate',
    subtitle: 'Undergraduate Program',
    date: '2022 - 2026',
    desc: 'Completed structured coursework in Software Engineering, Algorithms, Object-Oriented Programming, and Relational Database systems. Laid down strong computational principles.',
    icon: GraduationCap,
    gradient: 'bg-gradient-to-tr from-purple-500 to-pink-500',
    glow: 'shadow-[0_0_20px_rgba(168,85,247,0.3)]'
  },
  {
    title: 'Learning Modern Technologies',
    subtitle: 'Full-Stack Self Mastery',
    date: '2025 - Present',
    desc: 'Gained solid practical knowledge in React.js, React Native, JavaScript, and Supabase. Explored vector styles, frontend bundlers (Vite), serverless database designs, and APIs.',
    icon: Code2,
    gradient: 'bg-gradient-to-tr from-blue-500 to-cyan-500',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]'
  },
  {
    title: 'Developing Real Projects',
    subtitle: 'Building Applications',
    date: 'Ongoing',
    desc: 'Architected bone marrow donor search portals, team Agile task charts, and artificial intelligence helper programs. Tested state bindings, layouts, and API integrations.',
    icon: Rocket,
    gradient: 'bg-gradient-to-tr from-pink-500 to-purple-500',
    glow: 'shadow-[0_0_20px_rgba(236,72,153,0.3)]'
  },
  {
    title: 'Seeking Internship / Full-Time',
    subtitle: 'Career Opportunities',
    date: 'Active',
    desc: 'Actively searching for internships or full-time junior software engineer positions. Eager to solve real-world system issues and deliver value inside modern web and mobile projects.',
    icon: Briefcase,
    gradient: 'bg-gradient-to-tr from-cyan-500 to-blue-500',
    glow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]'
  }
];

const Journey = () => {
  return (
    <section id="journey" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
            Milestones
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            My Professional <span className="text-gradient-purple-blue">Journey</span>
          </h2>
          <p className="font-sans text-gray-400 mt-4 leading-relaxed">
            The educational path, self-directed learning systems, and engineering practice that define my capacity as a developer.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical central connector line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-purple-500 via-blue-500 to-purple-950/20" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const Icon = item.icon;
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={item.title} 
                  className={`flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } relative`}
                >
                  {/* Circle Indicator on the line */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1.5 z-20 flex items-center justify-center w-8 h-8 rounded-full border border-purple-950 bg-brand-bg">
                    <div className={`w-3.5 h-3.5 rounded-full ${item.gradient} ${item.glow}`} />
                  </div>

                  {/* Left spacer / right content alignment */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.1 }}
                      className="glass-panel p-6 rounded-2xl border border-purple-950/20 text-left relative glow-card glass-panel-hover"
                    >
                      {/* Sub-header inside card */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                        <div>
                          <span className="text-[10px] font-mono font-semibold tracking-wider text-purple-400 uppercase">
                            {item.subtitle}
                          </span>
                          <h3 className="font-heading font-semibold text-lg text-white mt-0.5">
                            {item.title}
                          </h3>
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-purple-900/10 text-purple-200 bg-purple-950/30 w-fit h-fit`}>
                          {item.date}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-sans text-xs text-gray-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Empty space for opposite side alignment */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Journey;
