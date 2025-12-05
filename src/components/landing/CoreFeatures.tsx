import React from 'react';
import GlassCard from '../ui/GlassCard';
import BounceCards from '../ui/BounceCards';
import { Robot, Lightning, Calendar, ShieldCheck } from '@phosphor-icons/react';

const CoreFeatures = () => {
  const features = [
    {
      icon: <Calendar size={24} />,
      title: "Auto-Scheduling",
      description: "Dynamic calendar management that adapts to new tasks and changing priorities in real-time.",
      image: "/images/auto-scheduling.jpg" // 1st image - Smart Auto-Scheduling
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Distraction Shield",
      description: "Blocks digital noise and notifications during your scheduled focus blocks.",
      image: "/images/distraction-sheild.jpg" // 2nd image - Distraction Shield (note: filename has typo)
    },
    {
      icon: <Lightning size={24} />,
      title: "Energy Signature",
      description: "Learns your biological rhythm to schedule deep work when you're sharpest.",
      image: "/images/energy-signature.jpg" // 3rd image - Personal Energy Signature
    },
    {
      icon: <Robot size={24} />,
      title: "AI Chief of Staff",
      description: "An intelligent assistant that understands your context and handles administrative overhead.",
      image: "/images/ai-chief-of-staff.jpg" // 4th image - Meet Your AI Chief of Staff
    }
  ];

  const transformStyles = [
    "rotate(5deg) translate(-120px)",
    "rotate(-3deg) translate(-40px)",
    "rotate(3deg) translate(40px)",
    "rotate(-5deg) translate(120px)"
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Everything you need to focus</h2>
          <p className="text-xl text-white/70">
            A comprehensive suite of tools designed to protect your attention.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <GlassCard hoverEffect={true} className="p-8 group w-full mb-8">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
              
              {/* BounceCards with mobile screenshot - properly centered */}
              <div className="w-full flex justify-center">
                <BounceCards
                  images={[feature.image]}
                  containerWidth={320}
                  containerHeight={680}
                  animationDelay={0.3 + idx * 0.1}
                  animationStagger={0.08}
                  easeType="elastic.out(1, 0.5)"
                  transformStyles={[transformStyles[idx] || "rotate(0deg)"]}
                  enableHover={false}
                  className="feature-bounce-cards"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
