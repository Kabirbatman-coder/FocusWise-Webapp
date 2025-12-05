import React from 'react';
import Layout from '../components/shared/Layout';
import { CometCard } from '../components/ui/CometCard';
import GlassCard from '../components/ui/GlassCard';

// LinkedIn Icon SVG
const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Abdul Kabir Khan",
      role: "CEO and Co-Founder",
      description: "Kabir builds the product, drives the vision, and keeps the entire team moving with clarity and speed. He turns ideas into execution, sets direction, delegates smartly, and makes sure FocusWise is always moving forward.",
      linkedin: "https://www.linkedin.com/in/abdul-kabir-khan-5380662a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
    },
    {
      name: "Shreeyans",
      role: "Marketing Lead and Co-Founder",
      description: "Leads all things marketing. From content to strategy to editing, he shapes how FocusWise shows up online. He turns attention into growth and ideas into campaigns that actually perform.",
      linkedin: ""
    },
    {
      name: "Aaliyah",
      role: "Marketing & Growth Co-Founder",
      description: "Aaliyah handles the creative and growth side of marketing. She manages content, visuals, and outreach, bringing consistency, storytelling, and a fresh voice to everything FocusWise puts out.",
      linkedin: ""
    }
  ];

  return (
    <Layout>
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">About FocusWise</h1>
          <p className="text-xl text-white/70">
            Reclaiming time and energy for the world's most ambitious people.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {teamMembers.map((member, idx) => (
            <CometCard key={idx} rotateDepth={15} translateDepth={15}>
              <GlassCard className="p-8 h-full bg-white/10 backdrop-blur-xl border border-white/20 flex flex-col">
                <div className="space-y-4 flex-grow">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-white/70 font-medium">{member.role}</p>
                  </div>
                  <p className="text-white/80 leading-relaxed text-sm">
                    {member.description}
                  </p>
                </div>
                
                {member.linkedin && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-sm font-medium transition-all duration-300 hover:scale-105"
                    >
                      <LinkedInIcon size={18} />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                )}
              </GlassCard>
            </CometCard>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
