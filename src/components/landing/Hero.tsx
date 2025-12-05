import React from 'react';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import TrueFocus from '../ui/TrueFocus';

const Hero = () => {
  return (
    <section className="relative flex flex-col pt-24 pb-16 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center pt-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wide text-white uppercase bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
              The Future of Productivity
            </span>
            
            {/* True Focus Text Animation */}
            <div className="mb-8 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              <TrueFocus
                sentence="Your AI-Powered Focus System"
                manualMode={false}
                blurAmount={5}
                borderColor="rgba(255, 255, 255, 0.9)"
                glowColor="rgba(0, 255, 209, 0.6)"
                animationDuration={0.8}
                pauseBetweenAnimations={1.5}
              />
            </div>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              FocusWise helps you manage your time, energy, and priorities automatically.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Join the Waitlist
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
