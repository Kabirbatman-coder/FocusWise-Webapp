// Animated Card Component with hover effects and tilt
import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
  hover?: boolean;
  glitch?: boolean;
}

const AnimatedCard = ({ 
  children, 
  className = '', 
  delay = 0, 
  tilt = true, 
  hover = true,
  glitch = false 
}: AnimatedCardProps) => {
  const cardVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay,
        ease: 'easeInOut'
      }
    }
  };

  const hoverVariants = hover ? {
    y: -4,
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  } : {};

  const tiltVariants = tilt ? {
    rotateX: 2,
    rotateY: 2,
    transition: {
      duration: 0.3,
      ease: 'easeOut'
    }
  } : {};

  const glitchVariants = glitch ? {
    x: [0, -2, 2, 0],
    transition: {
      duration: 0.2,
      repeat: 2,
      ease: "easeInOut"
    }
  } : {};

  return (
    <motion.div
      className={`${className} transform-gpu perspective-1000`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        ...(hoverVariants as any),
        ...(tiltVariants as any),
        boxShadow: hover ? "0 10px 30px -5px rgba(0, 0, 0, 0.15)" : undefined,
        ...(glitchVariants as any)
      }}
      whileTap={{ scale: 0.98 }}
      style={{ 
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden'
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
