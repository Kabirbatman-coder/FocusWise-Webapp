import React from 'react';
import MagicCard from './MagicCard';
import GlareHover from './GlareHover';
import ClickSpark from './ClickSpark';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  enableMagic?: boolean;
  enableGlare?: boolean;
  enableSpark?: boolean;
  glowColor?: string;
}

const GlassCard = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  enableMagic = true,
  enableGlare = true,
  enableSpark = true,
  glowColor = '0, 255, 209'
}: GlassCardProps) => {
  const baseClasses = `
    bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl p-6
    ${hoverEffect ? 'transition-all duration-300 hover:bg-white/20 hover:shadow-xl hover:-translate-y-1 hover:border-white/30' : ''}
    ${className}
  `;

  const content = (
    <div className={baseClasses}>
      {children}
    </div>
  );

  if (!enableMagic && !enableGlare && !enableSpark) {
    return content;
  }

  let wrappedContent = content;

  if (enableMagic) {
    wrappedContent = (
      <MagicCard
        enableTilt={true}
        enableGlow={true}
        enableParticles={true}
        clickEffect={true}
        glowColor={glowColor}
        particleCount={8}
        className="rounded-2xl"
      >
        {wrappedContent}
      </MagicCard>
    );
  }

  if (enableGlare) {
    wrappedContent = (
      <GlareHover
        glareColor="#00ffd1"
        glareOpacity={0.2}
        glareAngle={-30}
        glareSize={300}
        transitionDuration={800}
        playOnce={false}
        borderRadius="16px"
        borderColor="transparent"
        background="transparent"
      >
        {wrappedContent}
      </GlareHover>
    );
  }

  if (enableSpark) {
    wrappedContent = (
      <ClickSpark
        sparkColor="#00ffd1"
        sparkSize={10}
        sparkRadius={20}
        sparkCount={8}
        duration={400}
      >
        {wrappedContent}
      </ClickSpark>
    );
  }

  return wrappedContent;
};

export default GlassCard;
