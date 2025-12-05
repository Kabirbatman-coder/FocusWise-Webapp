import React from 'react';
import Layout from '../components/shared/Layout';

const ContactPage = () => {
  return (
    <Layout>
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-white">Contact Us</h1>
        <p className="text-xl text-white/70 text-center max-w-2xl mx-auto">
          We'd love to hear from you.
        </p>
      </div>
    </Layout>
  );
};

export default ContactPage;
