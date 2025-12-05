import React from 'react';
import GlassCard from '../ui/GlassCard';
import { ChatCircleText, Lightning, CalendarCheck } from '@phosphor-icons/react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <ChatCircleText size={32} weight="light" />,
      title: "Talk to Your AI Chief of Staff",
      description: "Dump your thoughts, tasks, and meetings. Your AI organizes everything instantly."
    },
    {
      icon: <Lightning size={32} weight="light" />,
      title: "Map Your Energy Signature",
      description: "We analyze when you're most productive and align your hardest work with your peak energy."
    },
    {
      icon: <CalendarCheck size={32} weight="light" />,
      title: "Get Auto-Scheduled",
      description: "Wake up to a perfectly optimized calendar that protects your focus time automatically."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Effortless Workflow</h2>
          <p className="text-xl text-white/70">
            Stop fighting with your calendar. Let FocusWise handle the logistics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <GlassCard hoverEffect={true} className="h-full text-center p-8">
                <div className="w-16 h-16 mx-auto bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-white/70 leading-relaxed">
                  {step.description}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
