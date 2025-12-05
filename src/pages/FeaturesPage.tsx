import React from 'react';
import Layout from '../components/shared/Layout';
import CoreFeatures from '../components/landing/CoreFeatures';
import FeaturedIn from '../components/landing/FeaturedIn';

const FeaturesPage = () => {
  return (
    <Layout>
      <div className="pt-20">
        <div className="py-12 text-center">
          <h1 className="text-4xl font-bold mb-4 text-white">Powerful Features</h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Discover how FocusWise transforms your productivity with AI-driven tools.
          </p>
        </div>
        <CoreFeatures />
        <FeaturedIn />
      </div>
    </Layout>
  );
};

export default FeaturesPage;
