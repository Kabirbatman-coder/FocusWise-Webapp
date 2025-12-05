import React from 'react';
import Button from '../ui/Button';

const CallToAction = () => {
  return (
    <section className="py-32 text-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white">
          Ready to master your time?
        </h2>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
          Join the waitlist today and be the first to experience the future of productivity. Launching soon on Google Play Store.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="secondary" size="lg" className="min-w-[200px]">
            Get Early Access
          </Button>
        </div>
        <p className="mt-8 text-sm text-white/50">
          Limited spots available for the beta program.
        </p>
      </div>
    </section>
  );
};

export default CallToAction;
