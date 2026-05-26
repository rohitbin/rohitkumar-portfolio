import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GitPullRequest, Calendar } from 'lucide-react';

const stats = [
  { 
    id: 'projects',
    value: '10+', 
    label: 'Projects Completed', 
    sub: 'Web & Mobile', 
    icon: Award, 
    color: 'text-purple-400 border-purple-500/20 bg-purple-500/5' 
  },
  { 
    id: 'tech',
    value: '15+', 
    label: 'Technologies Learned', 
    sub: 'Frameworks & Tools', 
    icon: BookOpen, 
    color: 'text-blue-400 border-blue-500/20 bg-blue-500/5' 
  },
  { 
    id: 'github',
    value: '500+', 
    label: 'GitHub Contributions', 
    sub: 'Commits & Reviews', 
    icon: GitPullRequest, 
    color: 'text-pink-400 border-pink-500/20 bg-pink-500/5' 
  },
  { 
    id: 'years',
    value: '4+', 
    label: 'Years of Learning', 
    sub: 'CS Education', 
    icon: Calendar, 
    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5' 
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const About = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 text-left"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
              About Me
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-6">
              Turning ideas into <span className="text-gradient-purple-blue">scalable digital solutions</span>
            </h2>
            
            <div className="space-y-4 font-sans text-gray-300">
              <p className="leading-relaxed">
                I am a Computer Science graduate and passionate software developer with hands-on experience in building modern applications. My core expertise covers <strong className="text-purple-300">React Native</strong>, <strong className="text-purple-300">React.js</strong>, <strong className="text-purple-300">JavaScript</strong>, and <strong className="text-purple-300">Supabase</strong>.
              </p>
              <p className="leading-relaxed">
                I love bridging the gap between design and clean, efficient engineering. Whether it is constructing state-of-the-art web frontends, crafting responsive mobile interfaces, or configuring robust serverless backends, I focus on performance, accessibility, and clean architecture.
              </p>
              <p className="leading-relaxed">
                Always looking for ways to grow, I actively leverage AI-assisted development tools to speed up my workflows, allowing me to build robust applications with incredible velocity.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Statistics grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  variants={itemVariants}
                  className={`glass-panel p-6 rounded-2xl border text-left flex flex-col justify-between glow-card glass-panel-hover group`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                      {stat.value}
                    </span>
                    <div className={`p-2.5 rounded-xl border ${stat.color} transition-colors group-hover:bg-purple-600/10`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-gray-200 tracking-wide">
                      {stat.label}
                    </h4>
                    <p className="text-xs font-sans text-gray-400 mt-1">
                      {stat.sub}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
