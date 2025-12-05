import React from 'react';
import Layout from '../components/shared/Layout';
import HowItWorks from '../components/landing/HowItWorks';

const HowItWorksPage = () => {
  return (
    <Layout>
      <div className="pt-20">
         <div className="py-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-white">How FocusWise Works</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            From chaos to clarity in three simple steps.
          </p>
        </div>
        <HowItWorks />
      </div>
    </Layout>
  );
};

export default HowItWorksPage;
