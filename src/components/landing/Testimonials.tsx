import React from 'react';
import GlassCard from '../ui/GlassCard';
import { Star } from '@phosphor-icons/react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "FocusWise completely changed how I manage my day. It's like having a personal assistant who knows exactly when I'm most productive.",
      author: "Sarah Chen",
      role: "Product Designer @ Airbnb"
    },
    {
      quote: "The energy management features are a game changer. I no longer burn out by 2 PM.",
      author: "Marcus Rodriguez",
      role: "Founder, TechFlow"
    },
    {
      quote: "Finally, an AI tool that actually understands context and priority. It's indispensable.",
      author: "Jessica Wu",
      role: "VP of Engineering"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Loved by high performers</h2>
          <p className="text-xl text-gray-600">
            Join thousands of founders, executives, and creatives who have reclaimed their time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <GlassCard key={idx} hoverEffect={true} className="h-full flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} weight="fill" size={20} />
                  ))}
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">"{item.quote}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                  {item.author[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{item.author}</div>
                  <div className="text-sm text-gray-500">{item.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

