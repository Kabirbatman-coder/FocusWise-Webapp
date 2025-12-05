import React from 'react';
import Layout from '../components/shared/Layout';
import GlassCard from '../components/ui/GlassCard';

const BlogPage = () => {
  return (
    <Layout>
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">Latest Insights</h1>
        <div className="grid md:grid-cols-1 max-w-2xl mx-auto gap-8">
           <GlassCard className="overflow-hidden hover:shadow-lg transition-all duration-300">
             <div className="h-64 bg-white/5 flex items-center justify-center mb-6">
                <span className="text-white/40 font-medium">Productivity Art</span>
             </div>
             <div className="p-4">
               <span className="text-sm font-medium text-cyan-400 mb-2 block">Productivity</span>
               <h2 className="text-3xl font-bold mb-4 text-white">How FocusWise Can Help You Master Productivity</h2>
               <p className="text-white/70 leading-relaxed mb-6">
                 In a world full of distractions, maintaining focus is a superpower. FocusWise isn't just a calendar app; it's an intelligent system designed to protect your most valuable resource: your attention. By understanding your energy rhythms and prioritizing your tasks automatically, we help you achieve more with less stress.
               </p>
               <a href="#" className="text-white font-semibold border-b border-white hover:border-transparent transition-all">Read more</a>
             </div>
           </GlassCard>
        </div>
      </div>
    </Layout>
  );
};

export default BlogPage;
