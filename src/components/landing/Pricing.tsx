import React from 'react';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import { Check } from '@phosphor-icons/react';

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      description: "Essential focus tools for individuals.",
      features: ["Basic Focus Timer", "Daily Energy Check-in", "3 Auto-Scheduled Tasks/day", "Mobile App Access"],
      cta: "Get Started",
      variant: "outline" as const
    },
    {
      name: "Pro",
      price: "$12",
      period: "/month",
      description: "Full AI power for serious achievers.",
      features: ["Unlimited AI Auto-Scheduling", "Advanced Energy Analytics", "Email & Calendar Integration", "Priority Support", "Distraction Shield"],
      cta: "Start Free Trial",
      variant: "secondary" as const,
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For teams demanding peak performance.",
      features: ["Team Analytics", "Admin Dashboard", "SAML SSO", "Dedicated Success Manager", "Custom Integrations"],
      cta: "Contact Sales",
      variant: "outline" as const
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Simple, transparent pricing</h2>
          <p className="text-xl text-white/70">
            Invest in your productivity for less than the price of lunch.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className="relative group">
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded-full z-10 tracking-wide uppercase">
                  Recommended
                </div>
              )}
              <GlassCard className={`h-full p-8 flex flex-col transition-all duration-300 ${
                plan.popular 
                  ? 'bg-white/20 border-white/30 shadow-xl hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-1' 
                  : 'hover:bg-white/15 hover:-translate-y-1 hover:border-white/30'
              }`}>
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>

                <div className="mb-8 relative z-10">
                  <h3 className="text-lg font-medium text-white/60 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/60">{plan.period}</span>
                  </div>
                  <p className="mt-4 text-white/60 text-sm">{plan.description}</p>
                </div>

                <div className="flex-grow mb-8 relative z-10">
                  <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                        <Check size={16} weight="bold" className="text-green-400 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button variant={plan.variant} className="w-full relative z-10">
                  {plan.cta}
                </Button>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
