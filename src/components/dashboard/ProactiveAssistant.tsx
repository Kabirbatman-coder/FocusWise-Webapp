// Proactive Assistant Component - Enhanced with advanced animations
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Calendar, Zap, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { useEnergy } from '../../hooks/useEnergy';
import GlitchText from '../animations/GlitchText';
import AnimatedCard from '../animations/AnimatedCard';

interface Suggestion {
  id: string;
  type: 'scheduling' | 'energy' | 'productivity' | 'break';
  title: string;
  message: string;
  action: string;
  icon: any;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
}

const ProactiveAssistant = () => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [dismissedSuggestions, setDismissedSuggestions] = useState<string[]>([]);
  const { peakEnergyTimes, energyStats } = useEnergy();

  useEffect(() => {
    // Generate proactive suggestions based on user data
    const generateSuggestions = () => {
      const newSuggestions: Suggestion[] = [];
      const currentHour = new Date().getHours();

      // Energy-based suggestions
      if (currentHour >= 14 && currentHour <= 16) {
        newSuggestions.push({
          id: 'afternoon-dip',
          type: 'energy',
          title: 'Energy Dip Detected',
          message: 'Your energy typically drops around this time. Consider taking a 15-minute walk or switching to lighter tasks.',
          action: 'Schedule Break',
          icon: Zap,
          priority: 'high',
          timestamp: new Date(),
        });
      }

      // Scheduling optimization
      if (peakEnergyTimes.length > 0 && currentHour < 10) {
        newSuggestions.push({
          id: 'peak-scheduling',
          type: 'scheduling',
          title: 'Peak Energy Window Available',
          message: `Your peak energy is at ${peakEnergyTimes[0]?.time}. Want me to schedule your most important task then?`,
          action: 'Optimize Schedule',
          icon: Calendar,
          priority: 'medium',
          timestamp: new Date(),
        });
      }

      // Productivity insights
      if (energyStats.trend === 'decreasing') {
        newSuggestions.push({
          id: 'productivity-concern',
          type: 'productivity',
          title: 'Energy Trend Alert',
          message: 'Your energy has been declining. Let me suggest some focus-boosting activities.',
          action: 'Get Suggestions',
          icon: MessageCircle,
          priority: 'medium',
          timestamp: new Date(),
        });
      }

      // Filter out dismissed suggestions
      const filteredSuggestions = newSuggestions.filter(
        suggestion => !dismissedSuggestions.includes(suggestion.id)
      );

      setSuggestions(filteredSuggestions);
      
      if (filteredSuggestions.length > 0) {
        setTimeout(() => setShowSuggestions(true), 10000); // Show after 10 seconds
      }
    };

    generateSuggestions();
    
    // Update suggestions every 30 minutes
    const interval = setInterval(generateSuggestions, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [peakEnergyTimes, energyStats, dismissedSuggestions]);

  const handleDismiss = (suggestionId: string) => {
    setDismissedSuggestions(prev => [...prev, suggestionId]);
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
    
    if (suggestions.length <= 1) {
      setShowSuggestions(false);
    }
  };

  const handleAction = (suggestion: Suggestion) => {
    // Simulate action execution
    console.log(`Executing action: ${suggestion.action} for ${suggestion.title}`);
    handleDismiss(suggestion.id);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'from-red-400 to-red-600';
      case 'medium': return 'from-yellow-400 to-yellow-600';
      case 'low': return 'from-blue-400 to-blue-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getPriorityBg = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 border-red-200';
      case 'medium': return 'bg-yellow-50 border-yellow-200';
      case 'low': return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  if (suggestions.length === 0 || !showSuggestions) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-6 left-6 z-40 max-w-sm"
        initial={{ opacity: 0, x: -100, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -100, scale: 0.8 }}
        transition={{ 
          duration: 0.6,
          type: "spring",
          stiffness: 200,
          damping: 20
        }}
      >
        <AnimatedCard 
          className="bg-white border border-gray-200 rounded-lg shadow-xl p-0 overflow-hidden"
          tilt={true}
          hover={true}
          glitch={false}
        >
          {/* Header */}
          <motion.div 
            className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-4 relative overflow-hidden"
            initial={{ backgroundPosition: '0% 50%' }}
            animate={{ backgroundPosition: '100% 50%' }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-2">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
                <h3 className="font-semibold text-white">
                  <GlitchText text="AI Assistant" intensity="low" trigger={false} />
                </h3>
              </div>
              <motion.button
                onClick={() => setShowSuggestions(false)}
                className="text-white/80 hover:text-white p-1 rounded transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* Suggestions */}
          <div className="max-h-80 overflow-y-auto">
            {suggestions.slice(0, 3).map((suggestion, index) => (
              <motion.div
                key={suggestion.id}
                className={`p-4 border-b border-gray-100 last:border-b-0 ${getPriorityBg(suggestion.priority)} relative overflow-hidden group`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
              >
                {/* Priority Indicator */}
                <motion.div
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${getPriorityColor(suggestion.priority)}`}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                <div className="flex items-start space-x-3 pl-3">
                  <motion.div 
                    className="flex-shrink-0 w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <suggestion.icon className="w-4 h-4 text-gray-600" />
                  </motion.div>
                  
                  <div className="flex-1 min-w-0">
                    <motion.h4 
                      className="font-semibold text-black text-sm mb-1"
                      whileHover={{ x: 2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {suggestion.title}
                    </motion.h4>
                    <p className="text-gray-600 text-xs leading-relaxed mb-3">
                      {suggestion.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <motion.button
                        onClick={() => handleAction(suggestion)}
                        className="bg-black text-white px-3 py-1 rounded text-xs font-medium flex items-center space-x-1 relative overflow-hidden group"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.3)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gray-800"
                          initial={{ x: '-100%' }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10">{suggestion.action}</span>
                        <motion.div
                          className="relative z-10"
                          whileHover={{ x: 2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-3 h-3" />
                        </motion.div>
                      </motion.button>
                      
                      <motion.button
                        onClick={() => handleDismiss(suggestion.id)}
                        className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="w-3 h-3" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Animated Background Effect */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r ${getPriorityColor(suggestion.priority)}`}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          {suggestions.length > 3 && (
            <motion.div 
              className="p-3 bg-gray-50 text-center border-t border-gray-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-xs text-gray-500">
                +{suggestions.length - 3} more suggestions available
              </p>
            </motion.div>
          )}
        </AnimatedCard>

        {/* Floating Indicator */}
        <motion.div
          className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center"
          animate={{
            scale: [1, 1.2, 1],
            boxShadow: [
              "0 0 0 0 rgba(34, 197, 94, 0.7)",
              "0 0 0 8px rgba(34, 197, 94, 0)",
              "0 0 0 0 rgba(34, 197, 94, 0)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div 
            className="w-2 h-2 bg-white rounded-full"
            animate={{ scale: [1, 0.8, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProactiveAssistant;