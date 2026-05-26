import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Layers, 
  Database, 
  Wrench, 
  Sparkles, 
  Braces, 
  Smartphone, 
  Server, 
  GitBranch, 
  Terminal,
  Cpu
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Braces,
    color: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
    skills: [
      { name: 'JavaScript', desc: 'Web & App Logic' },
      { name: 'Python', desc: 'Data & Scripting' },
      { name: 'HTML', desc: 'Semantic Structure' },
      { name: 'CSS', desc: 'Modern Styling' },
    ]
  },
  {
    title: 'Frameworks & Libraries',
    icon: Smartphone,
    color: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    skills: [
      { name: 'React.js', desc: 'Single Page Apps' },
      { name: 'React Native', desc: 'Cross-platform Mobile' },
    ]
  },
  {
    title: 'Backend & Databases',
    icon: Server,
    color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    skills: [
      { name: 'Supabase', desc: 'Auth, Database & Storage' },
      { name: 'Firebase', desc: 'Realtime DB & Hosting' },
    ]
  },
  {
    title: 'Developer Tools',
    icon: Wrench,
    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
    skills: [
      { name: 'Git & GitHub', desc: 'Version Control' },
      { name: 'VS Code', desc: 'Primary IDE' },
      { name: 'Jupyter Notebook', desc: 'Data Prototyping' },
      { name: 'Figma', desc: 'UI/UX Hand-off' },
    ]
  },
  {
    title: 'AI Tools',
    icon: Sparkles,
    color: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
    skills: [
      { name: 'ChatGPT', desc: 'Logic Drafting' },
      { name: 'Claude', desc: 'Refactoring & Architecture' },
      { name: 'Gemini', desc: 'Debugging & Search' },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: 'easeOut' } 
  }
};

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
            Capabilities
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Technical <span className="text-gradient-purple-blue">Toolkit</span>
          </h2>
          <p className="font-sans text-gray-400 mt-4 leading-relaxed">
            A comprehensive overview of languages, frameworks, databases, and development resources that I use to bring modern digital interfaces to life.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="glass-panel p-6 rounded-2xl border text-left glow-card glass-panel-hover"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-xl border ${category.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills list inside category */}
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-sans font-medium text-gray-200">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-purple-300/50">
                          Verified
                        </span>
                      </div>
                      <span className="text-xs font-sans text-gray-400/80 leading-normal">
                        {skill.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
