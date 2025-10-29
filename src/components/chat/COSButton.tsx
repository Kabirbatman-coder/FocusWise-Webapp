// Chief of Staff (COS) floating button - Enhanced with animations
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Brain } from 'lucide-react';
import COSPopup from './COSPopup';
import { useEnergy } from '../../hooks/useEnergy';
import GlitchText from '../animations/GlitchText';

const COSButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProactiveSuggestion, setShowProactiveSuggestion] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { peakEnergyTimes } = useEnergy();

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setShowProactiveSuggestion(false);
    if (!isOpen) {
      setIsProcessing(true);
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  // Show proactive suggestion after some time
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowProactiveSuggestion(true);
      }
    }, 15000); // After 15 seconds

    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <>
      {/* Floating COS Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 1,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
        >
          <motion.button
            onClick={handleToggle}
            className="relative px-4 py-3 bg-black text-white rounded-full shadow-lg overflow-hidden group flex items-center space-x-2 min-w-[140px]"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.4)",
              y: -3
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            animate={isProcessing ? {
              boxShadow: [
                "0 0 0 0 rgba(0, 0, 0, 0.3)",
                "0 0 0 10px rgba(0, 0, 0, 0)",
                "0 0 0 0 rgba(0, 0, 0, 0)"
              ]
            } : {}}
          >
            {/* Background Gradient Animation */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-700"
              animate={{
                background: [
                  'linear-gradient(45deg, #374151, #4B5563)',
                  'linear-gradient(45deg, #4B5563, #6B7280)',
                  'linear-gradient(45deg, #374151, #4B5563)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Glitch Effect Overlay */}
            {isProcessing && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20"
                animate={{
                  opacity: [0, 0.5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 0.3, repeat: 3 }}
              />
            )}

            {/* Icon with rotation */}
            <motion.div
              className="relative z-10 flex items-center justify-center"
              animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <motion.div
                  animate={isProcessing ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ duration: 1, repeat: isProcessing ? Infinity : 0, ease: "linear" }}
                >
                  <Brain className="w-5 h-5" />
                </motion.div>
              )}
            </motion.div>
            
            {/* Text */}
            {!isOpen && (
              <motion.span 
                className="relative z-10 text-sm font-medium"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                AI Chief
              </motion.span>
            )}
            
            {/* Activity indicator with pulse */}
            {!isOpen && (
              <motion.div 
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center"
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 0 0 0 rgba(34, 197, 94, 0.7)",
                    "0 0 0 6px rgba(34, 197, 94, 0)",
                    "0 0 0 0 rgba(34, 197, 94, 0)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div 
                  className="w-1.5 h-1.5 bg-white rounded-full"
                  animate={{ scale: [1, 0.8, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </motion.div>
            )}

            {/* Hover Ring Effect */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-white/30"
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          {/* Proactive Suggestion with Enhanced Animation */}
          <AnimatePresence>
            {!isOpen && showProactiveSuggestion && (
              <motion.div
                className="absolute bottom-full right-0 mb-3 px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-xl max-w-xs cursor-pointer"
                initial={{ 
                  opacity: 0, 
                  y: 20, 
                  scale: 0.8,
                  rotateX: -30
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  rotateX: 0
                }}
                exit={{ 
                  opacity: 0, 
                  y: 10, 
                  scale: 0.9,
                  rotateX: 30
                }}
                transition={{ 
                  duration: 0.5,
                  type: "spring",
                  stiffness: 200,
                  damping: 20
                }}
                onClick={handleToggle}
                whileHover={{ 
                  scale: 1.02,
                  y: -2,
                  boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.2)"
                }}
                style={{ transformOrigin: "bottom right" }}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Brain className="w-4 h-4 text-black" />
                  </motion.div>
                  <span className="text-small font-semibold text-black">
                    <GlitchText text="AI Insight" intensity="low" trigger={false} />
                  </span>
                </div>
                <p className="text-tiny text-gray-600">
                  Your peak energy is at {peakEnergyTimes[0]?.time}. Want me to optimize your schedule?
                </p>
                
                {/* Animated Arrow */}
                <motion.div 
                  className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-200"
                  animate={{ y: [0, 2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Initial Helper tooltip with typewriter effect */}
          <AnimatePresence>
            {!isOpen && !showProactiveSuggestion && (
              <motion.div
                className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-black text-white text-tiny rounded-lg shadow-lg whitespace-nowrap"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 5, scale: 0.95 }}
                transition={{ 
                  duration: 0.3,
                  delay: 2 
                }}
              >
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 1, delay: 2.5 }}
                  style={{ overflow: "hidden", display: "inline-block" }}
                >
                  AI Chief of Staff - Ready to help!
                </motion.span>
                <motion.div 
                  className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"
                  animate={{ y: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 3.5 }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* COS Popup with enhanced animations */}
      <AnimatePresence>
        {isOpen && (
          <COSPopup onClose={() => setIsOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default COSButton;