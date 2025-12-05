import React from 'react';
import Layout from '../components/shared/Layout';
import Hero from '../components/landing/Hero';
import FeaturedIn from '../components/landing/FeaturedIn';
import CoreFeatures from '../components/landing/CoreFeatures';
import MissionStatement from '../components/landing/MissionStatement';
import Pricing from '../components/landing/Pricing';
import CallToAction from '../components/landing/CallToAction';
import HowItWorks from '../components/landing/HowItWorks';

const LandingPage = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedIn />
      <CoreFeatures />
      <HowItWorks />
      
      {/* Mobile App Screenshots Placeholder */}
      <div className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 text-white">Mobile Experience</h2>
          <div className="h-96 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-white/50">
            App Screenshots Gallery Placeholder
          </div>
        </div>
      </div>
      
      <MissionStatement />
      <Pricing />
      <CallToAction />
    </Layout>
  );
};

export default LandingPage;
