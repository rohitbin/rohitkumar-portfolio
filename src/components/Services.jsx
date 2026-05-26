import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Layout, Zap, Brain } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    icon: Monitor,
    color: 'from-blue-600/20 to-cyan-500/5',
    borderColor: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    desc: 'Developing fast, interactive, and responsive websites. Leveraging modern systems like React.js and Vite to deliver pixel-perfect user experiences with outstanding performance.',
    skills: ['Single Page Apps', 'Responsive Design', 'Vite & Tailwind CSS']
  },
  {
    title: 'Mobile App Development',
    icon: Smartphone,
    color: 'from-cyan-600/20 to-purple-500/5',
    borderColor: 'border-cyan-500/20',
    iconColor: 'text-cyan-400',
    desc: 'Crafting native-like mobile applications for iOS and Android. Specializing in React Native, writing clean cross-platform logic that ensures smooth performance and look.',
    skills: ['React Native Apps', 'Cross-Platform APIs', 'Mobile Layouts']
  },
  {
    title: 'UI/UX Design',
    icon: Layout,
    color: 'from-purple-600/20 to-pink-500/5',
    borderColor: 'border-purple-500/20',
    iconColor: 'text-purple-400',
    desc: 'Creating modern, gorgeous visual designs. Designing wireframes, digital assets, and interactive prototypes in Figma, keeping a sharp focus on user psychology and responsive structure.',
    skills: ['Figma Prototyping', 'Component Libraries', 'Aesthetics & Theme']
  },
  {
    title: 'AI-assisted Development',
    icon: Zap,
    color: 'from-pink-600/20 to-orange-500/5',
    borderColor: 'border-pink-500/20',
    iconColor: 'text-pink-400',
    desc: 'Accelerating project cycles by integrating LLMs and generative coding systems. Implementing rapid code prototyping, prompt testing, and efficient troubleshooting.',
    skills: ['Prompt Engineering', 'Rapid Prototyping', 'Code Refactoring']
  },
  {
    title: 'Machine Learning Interest',
    icon: Brain,
    color: 'from-purple-600/20 to-blue-500/5',
    borderColor: 'border-purple-500/20',
    iconColor: 'text-indigo-400',
    desc: 'Fascinated by predictive models and data analytics. Actively exploring model training, data analysis using Python/Jupyter, and integrating smart services inside user apps.',
    skills: ['Regression & Classification', 'Python Analytics', 'Model Integrations']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' } 
  }
};

const Services = () => {
  return (
    <section id="services" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-left max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
            Expertise
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Services & <span className="text-gradient-purple-blue">Solutions</span>
          </h2>
          <p className="font-sans text-gray-400 mt-4 leading-relaxed">
            I offer a blend of technical expertise across frontend web, native mobile ecosystems, and design principles, boosted by state-of-the-art AI development workflows.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className={`glass-panel p-8 rounded-3xl border ${service.borderColor} text-left flex flex-col justify-between relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.2)]`}
              >
                {/* Background color glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                <div>
                  {/* Icon */}
                  <div className={`p-3 rounded-2xl bg-purple-950/40 border border-purple-500/20 w-fit mb-6 ${service.iconColor} group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(139,92,246,0.1)]`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-semibold text-xl text-white mb-4">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                    {service.desc}
                  </p>
                </div>

                {/* Sub stack badges */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-2.5 py-1 rounded-lg bg-purple-950/20 border border-purple-900/10 text-[10px] font-mono text-purple-300"
                    >
                      {skill}
                    </span>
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

export default Services;
