import React from 'react';
import Layout from '../components/shared/Layout';
import Pricing from '../components/landing/Pricing';
import FAQ from '../components/landing/FAQ';

const PricingPage = () => {
  return (
    <Layout>
      <div className="pt-20">
        <Pricing />
        <FAQ />
      </div>
    </Layout>
  );
};

export default PricingPage;
