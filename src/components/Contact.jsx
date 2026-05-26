import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';


const contactLinks = [
  {
    name: 'Email',
    value: 'rbind3512@gmail.com',
    href: 'mailto:rbind3512@gmail.com',
    icon: Mail,
    color: 'text-purple-400 border-purple-500/20 bg-purple-500/5'
  },
  {
    name: 'GitHub',
    value: 'github.com/rohitbin',
    href: 'https://github.com/rohitbin',
    icon: Github,
    color: 'text-blue-400 border-blue-500/20 bg-blue-500/5'
  },
  {
    name: 'LinkedIn',
    value: 'linkedin.com/in/rohit-bind-318a09265',
    href: 'https://www.linkedin.com/in/rohit-bind-318a09265/',
    icon: Linkedin,
    color: 'text-pink-400 border-pink-500/20 bg-pink-500/5'
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Format the WhatsApp message text
    const formattedMessage = `Hello! I saw your portfolio and wanted to reach out:

*Name:* ${formData.name}
*Email:* ${formData.email}
*Subject:* ${formData.subject || 'N/A'}

*Message:*
${formData.message}`;

    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/919415590278?text=${encodedMessage}`;

    // Simulate short delay, open WhatsApp, and reset form
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Open WhatsApp link in a new tab
      window.open(whatsappUrl, '_blank');
      
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Clear success notification after 5s
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden border-t border-purple-950/20 bg-dots">
      <div className="max-w-7xl mx-auto px-6 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Side: Info & Headline */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
              Contact
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-6">
              Let's build something <span className="text-gradient-purple-blue">amazing together</span>
            </h2>
            <p className="font-sans text-gray-400 leading-relaxed mb-10">
              Have a project idea, a position to fill, or just want to chat about software engineering patterns? Drop me a line or reach out directly on any social network.
            </p>

            {/* Social Channels list */}
            <div className="space-y-4">
              {contactLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl glass-panel border border-purple-950/20 hover:border-purple-500/25 transition-all group"
                  >
                    <div className={`p-3 rounded-xl border ${link.color} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-mono uppercase text-gray-500">{link.name}</p>
                      <p className="text-xs font-bold text-gray-200 mt-0.5 group-hover:text-purple-300 transition-colors">
                        {link.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 w-full"
          >
            <div className="glass-panel p-8 rounded-3xl border border-purple-950/20 relative shadow-[0_20px_40px_rgba(0,0,0,0.3)] glow-card">
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name & Email Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col text-left">
                    <label className="text-xs font-mono text-gray-400 mb-2 uppercase tracking-wide">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="bg-purple-950/20 border border-purple-900/10 focus:border-purple-500/40 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col text-left">
                    <label className="text-xs font-mono text-gray-400 mb-2 uppercase tracking-wide">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="johndoe@email.com"
                      className="bg-purple-950/20 border border-purple-900/10 focus:border-purple-500/40 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col text-left">
                  <label className="text-xs font-mono text-gray-400 mb-2 uppercase tracking-wide">
                    Subject / Goal
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project Inquiry, Internship Opportunity..."
                    className="bg-purple-950/20 border border-purple-900/10 focus:border-purple-500/40 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all font-sans"
                  />
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col text-left">
                  <label className="text-xs font-mono text-gray-400 mb-2 uppercase tracking-wide">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message here..."
                    className="bg-purple-950/20 border border-purple-900/10 focus:border-purple-500/40 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-all font-sans resize-none"
                  />
                </div>

                {/* Submit button with statuses */}
                <div className="relative">
                  <button
                    type="submit"
                    disabled={isSubmitting || submitSuccess}
                    className="w-full flex items-center justify-center gap-2 font-sans font-bold text-xs uppercase tracking-widest text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl py-4 transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {/* Success notification inside the card */}
                  <AnimatePresence>
                    {submitSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute inset-0 bg-[#080818]/90 backdrop-blur-md rounded-xl flex flex-col items-center justify-center gap-2 text-center"
                      >
                        <CheckCircle2 className="w-10 h-10 text-emerald-500 animate-bounce" />
                        <h4 className="font-heading font-semibold text-lg text-white">Message Sent!</h4>
                        <p className="font-sans text-xs text-gray-400 px-4">
                          Thank you for reaching out. I'll get back to you as soon as possible.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
