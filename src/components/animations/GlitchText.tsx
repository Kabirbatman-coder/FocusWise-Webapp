// Glitch text effect for AI elements
import { motion, type Variants } from 'framer-motion';
import { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
  trigger?: boolean;
}

const GlitchText = ({ text, className = '', intensity = 'medium', trigger = false }: GlitchTextProps) => {
  const [isGlitching, setIsGlitching] = useState(false);
  
  // const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  
  const intensitySettings = {
    low: { duration: 0.1, iterations: 1, probability: 0.05 },
    medium: { duration: 0.15, iterations: 2, probability: 0.1 },
    high: { duration: 0.2, iterations: 3, probability: 0.15 }
  };
  
  const settings = intensitySettings[intensity];

  useEffect(() => {
    if (trigger) {
      setIsGlitching(true);
      const timeout = setTimeout(() => setIsGlitching(false), settings.duration * 1000 * settings.iterations);
      return () => clearTimeout(timeout);
    }
  }, [trigger, settings]);

  const glitchVariants: Variants = {
    normal: {
      x: 0,
      textShadow: "0 0 0 transparent",
      filter: "hue-rotate(0deg)"
    },
    glitch: {
      x: [-1, 1, -1, 1, 0],
      textShadow: [
        "2px 0 0 #ff0000, -2px 0 0 #00ffff",
        "-1px 0 0 #ff0000, 1px 0 0 #00ffff",
        "1px 0 0 #ff0000, -1px 0 0 #00ffff",
        "0 0 0 transparent"
      ],
      filter: [
        "hue-rotate(90deg)",
        "hue-rotate(-90deg)",
        "hue-rotate(0deg)"
      ],
      transition: {
        duration: settings.duration,
        repeat: settings.iterations - 1,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <motion.span
      className={className}
      variants={glitchVariants}
      animate={isGlitching ? "glitch" : "normal"}
      style={{ display: 'inline-block' }}
    >
      {text}
    </motion.span>
  );
};

export default GlitchText;
