import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Component Imports
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundGlow from './components/BackgroundGlow';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onLoadComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen text-gray-100 selection:bg-purple-600/30 selection:text-purple-200">
          {/* Animated Glow backdrops */}
          <BackgroundGlow />

          {/* Sticky Header Nav */}
          <Navbar />

          {/* Page content containers */}
          <main className="max-w-7xl mx-auto relative px-6 overflow-hidden">
            <Hero />
            <About />
            <Skills />
            <Services />
            <Projects />
            <Journey />
            <Testimonials />
            <Contact />
          </main>

          {/* Bottom Bar Info */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
