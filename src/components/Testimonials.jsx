import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'An extremely focused developer who grasps backend and state concepts rapidly. Their work on the database structures showed exceptional competence in Supabase and React bindings.',
    name: 'Sarah Jenkins',
    role: 'Lead Developer @ TechCorp Solutions',
    avatar: 'SJ'
  },
  {
    quote: 'Demonstrated superior software engineering fundamentals and database architecture. Their Bone Marrow Donation matching algorithm was highly optimized and well-documented.',
    name: 'Dr. Alan Mercer',
    role: 'Professor of Software Engineering',
    avatar: 'AM'
  },
  {
    quote: 'Highly collaborative and efficient. Their AI integration skills and prompt engineering methods significantly accelerated our sprint progress. A top-tier technical addition.',
    name: 'Michael Vance',
    role: 'Product Manager @ NovaLabs',
    avatar: 'MV'
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-24 overflow-hidden border-t border-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
            Recommendations
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
            Professional <span className="text-gradient-purple-blue">Feedback</span>
          </h2>
          <p className="font-sans text-gray-400 mt-4 leading-relaxed">
            What mentors, academic professors, and development partners say about my work ethic, programming speed, and engineering approach.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-3xl border border-purple-950/20 text-left flex flex-col justify-between relative glow-card glass-panel-hover group"
            >
              <div>
                {/* Quote Icon */}
                <div className="text-purple-500/30 group-hover:text-purple-400/50 transition-colors mb-6">
                  <Quote className="w-8 h-8 fill-current" />
                </div>

                {/* Quote Text */}
                <p className="font-sans text-sm italic text-gray-300 leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-purple-950/10 mt-auto">
                {/* Avatar Badge placeholder */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600/30 to-blue-600/30 border border-purple-500/20 flex items-center justify-center font-heading font-bold text-xs text-white">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-sm text-white leading-none">
                    {t.name}
                  </h4>
                  <span className="text-[10px] font-sans text-gray-400 leading-none mt-1.5 block">
                    {t.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
