import React from 'react';

const FeaturedIn = () => {
  const logos = [
    "TechCrunch", "Forbes", "Wired", "The Verge", "Fast Company"
  ];

  return (
    <section className="py-12 border-y border-white/10 bg-black/10 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-medium text-white/50 uppercase tracking-widest mb-8">
          Featured In
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 transition-all duration-500 hover:opacity-100">
          {logos.map((logo) => (
            <div key={logo} className="text-xl font-bold font-serif text-white">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedIn;
