// Energy Calibration Page - Enhanced with smooth animations and micro-interactions
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Zap, 
  Sun,
  Moon,
  Activity,
  Quote,
  Sparkles
} from 'lucide-react';
import { useEnergy } from '../hooks/useEnergy';
import { mockQuotes } from '../api/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AnimatedCard from '../components/animations/AnimatedCard';
import ScrollReveal from '../components/animations/ScrollReveal';
import GlitchText from '../components/animations/GlitchText';

const EnergyCalibrationPage = () => {
  const navigate = useNavigate();
  const { 
    currentReading,
    addReading,
    updateCurrentReading,
    dailyEnergyData,
    peakEnergyTimes,
    energyStats
  } = useEnergy();

  const [energyLevel, setEnergyLevel] = useState(currentReading || 5);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [todayQuote, setTodayQuote] = useState('');
  const [checkInTime, setCheckInTime] = useState<'morning' | 'evening'>('morning');
  const [showSuccess, setShowSuccess] = useState(false);

  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 200], [0, -50]);
  const graphY = useTransform(scrollY, [0, 200], [0, 20]);

  useEffect(() => {
    const quoteIndex = Math.floor(Math.random() * mockQuotes.length);
    setTodayQuote(mockQuotes[quoteIndex]);
    
    const currentHour = new Date().getHours();
    setCheckInTime(currentHour < 15 ? 'morning' : 'evening');
  }, []);

  const handleEnergyChange = (value: number) => {
    setEnergyLevel(value);
    updateCurrentReading(value);
  };

  const handleSubmitReading = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    addReading(energyLevel, notes);
    setShowSuccess(true);
    setTimeout(() => {
      setNotes('');
      setEnergyLevel(5);
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 2000);
  };

  const getEnergyColorClass = (level: number) => {
    if (level >= 8) return 'bg-green-500';
    if (level >= 6) return 'bg-yellow-500';
    if (level >= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getEnergyLabel = (level: number) => {
    if (level >= 9) return 'Peak Performance';
    if (level >= 7) return 'High Energy';
    if (level >= 5) return 'Moderate Energy';
    if (level >= 3) return 'Low Energy';
    return 'Very Low Energy';
  };

  const energyLevels = Array.from({ length: 10 }, (_, i) => i + 1);
  const lowEnergyTimes = peakEnergyTimes.slice(-1).map(item => ({
    time: item.time,
    energy: item.energy,
  }));

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* Success Animation Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="bg-white rounded-lg p-8 text-center"
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: 1 }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-12 h-12 text-green-500" />
              </motion.div>
              <h3 className="text-h3 text-black mb-2">Energy Recorded!</h3>
              <p className="text-small text-gray-600">Returning to dashboard...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          style={{ y: headerY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h1 
            className="text-h1 text-black mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <GlitchText text="Energy Calibration" intensity="low" trigger={false} />
          </motion.h1>
          <motion.p 
            className="text-body text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Understand your energy patterns to optimize your day.
          </motion.p>
        </motion.div>

        {/* Side by Side Layout: Graph + Check-in */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Daily Energy Flow (Horizontal) */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6">
              {/* Energy Flow Chart */}
              <AnimatedCard 
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-card"
                tilt={true}
                hover={true}
              >
                <motion.div style={{ y: graphY }}>
                  <h3 className="text-h3 text-black mb-6">Your Daily Energy Flow</h3>
                  <motion.div 
                    className="h-64"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={dailyEnergyData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis 
                          dataKey="time" 
                          interval={2} 
                          tick={{ fill: '#6b7280', fontSize: 12 }} 
                        />
                        <YAxis 
                          domain={[0, 10]} 
                          tickCount={6} 
                          tick={{ fill: '#6b7280', fontSize: 12 }}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1f2937',
                            border: '1px solid #374151',
                            borderRadius: '8px',
                            color: '#f9fafb'
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="energy" 
                          stroke="#3b82f6"
                          strokeWidth={3} 
                          dot={{ r: 4, fill: '#3b82f6' }} 
                          activeDot={{ 
                            r: 6, 
                            fill: '#10b981',
                            stroke: '#ffffff',
                            strokeWidth: 2
                          }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </motion.div>
                </motion.div>
              </AnimatedCard>

              {/* Peak & Low Energy Cards */}
              <div className="grid grid-cols-2 gap-4">
                <AnimatedCard 
                  className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4"
                  delay={0.1}
                  tilt={true}
                  hover={true}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      <Zap className="w-5 h-5 text-yellow-600" />
                    </motion.div>
                    <h4 className="text-body font-semibold text-black">Peak Focus</h4>
                  </div>
                  <p className="text-tiny text-gray-600 mb-3">
                    Most productive time for deep work.
                  </p>
                  <div className="space-y-1">
                    {peakEnergyTimes.slice(0, 2).map((item, idx) => (
                      <motion.span 
                        key={idx}
                        className="block bg-yellow-100 px-2 py-1 rounded text-tiny font-medium text-yellow-800"
                        whileHover={{ scale: 1.05, y: -1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.time} ({item.energy}/10)
                      </motion.span>
                    ))}
                  </div>
                </AnimatedCard>

                <AnimatedCard 
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4"
                  delay={0.2}
                  tilt={true}
                  hover={true}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                    >
                      <Moon className="w-5 h-5 text-blue-600" />
                    </motion.div>
                    <h4 className="text-body font-semibold text-black">Low Energy</h4>
                  </div>
                  <p className="text-tiny text-gray-600 mb-3">
                    Best for light tasks or breaks.
                  </p>
                  <div className="space-y-1">
                    {lowEnergyTimes.map((item, idx) => (
                      <motion.span 
                        key={idx}
                        className="block bg-blue-100 px-2 py-1 rounded text-tiny font-medium text-blue-800"
                        whileHover={{ scale: 1.05, y: -1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.time} ({item.energy}/10)
                      </motion.span>
                    ))}
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side - Energy Check-in (Vertical & Bigger) */}
          <ScrollReveal direction="right" delay={0.3}>
            <div className="space-y-6">
              {/* Energy Check-in Card - Bigger & Vertical */}
              <AnimatedCard 
                className="bg-white border border-gray-200 rounded-lg p-8 shadow-card"
                tilt={true}
                hover={true}
              >
                <h3 className="text-h3 text-black mb-4 flex items-center space-x-2">
                  <motion.div
                    animate={{ rotate: checkInTime === 'morning' ? [0, 5, 0] : [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {checkInTime === 'morning' ? 
                      <Sun className="w-5 h-5 text-yellow-500" /> : 
                      <Moon className="w-5 h-5 text-blue-500" />
                    }
                  </motion.div>
                  <span>{checkInTime === 'morning' ? 'Morning' : 'Evening'} Energy Check-in</span>
                </h3>
                <p className="text-body text-gray-600 mb-8">
                  How's your energy feeling right now? Take a moment to reflect on your current state.
                </p>

                {/* Energy Level Display */}
                <div className="text-center mb-8">
                  <motion.div
                    className={`w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center ${getEnergyColorClass(energyLevel)} text-white relative overflow-hidden`}
                    whileHover={{ scale: 1.05 }}
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(59, 130, 246, 0.4)",
                        "0 0 0 10px rgba(59, 130, 246, 0)",
                        "0 0 0 0 rgba(59, 130, 246, 0)"
                      ]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      style={{
                        background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.3), transparent)'
                      }}
                    />
                    <motion.span 
                      className="text-h2 font-bold relative z-10"
                      key={energyLevel}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {energyLevel}
                    </motion.span>
                  </motion.div>
                  <motion.p 
                    className="text-body font-semibold text-black"
                    key={energyLevel}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GlitchText text={getEnergyLabel(energyLevel)} intensity="low" trigger={false} />
                  </motion.p>
                </div>

                {/* Energy Level Buttons */}
                <div className="grid grid-cols-5 gap-3 mb-8">
                  {energyLevels.map((level) => (
                    <motion.button
                      key={level}
                      onClick={() => handleEnergyChange(level)}
                      className={`aspect-square rounded-lg border-2 font-semibold transition-all ${
                        energyLevel === level
                          ? 'border-black bg-black text-white shadow-md'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-400'
                      }`}
                      whileHover={{ 
                        scale: 1.1,
                        y: -2,
                        boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.1)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      {level}
                    </motion.button>
                  ))}
                </div>

                {/* Energy Slider */}
                <div className="mb-8">
                  <motion.input
                    type="range"
                    min="1"
                    max="10"
                    value={energyLevel}
                    onChange={(e) => handleEnergyChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  />
                  <div className="flex justify-between text-tiny text-gray-500 mt-2">
                    <span>Very Low</span>
                    <span>Peak</span>
                  </div>
                </div>

                {/* Notes Input */}
                <div className="mb-8">
                  <label htmlFor="notes" className="block text-body font-medium text-black mb-3">
                    Optional: What's affecting your energy today?
                  </label>
                  <motion.textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Good sleep, stressful meeting, exercise, coffee..."
                    className="w-full px-4 py-4 border border-gray-200 rounded-lg resize-none text-body focus:ring-2 focus:ring-black focus:border-black transition-all"
                    rows={4}
                    whileFocus={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  onClick={handleSubmitReading}
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                  whileHover={!isSubmitting ? { 
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
                    y: -2
                  } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  transition={{ duration: 0.2 }}
                >
                  {!isSubmitting && (
                    <motion.div
                      className="absolute inset-0 bg-gray-800"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Activity className="w-5 h-5" />
                      </motion.div>
                      <span className="relative z-10">Recording Energy...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Record Energy & Return to Dashboard</span>
                      <motion.div
                        className="relative z-10"
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.div>
                    </>
                  )}
                </motion.button>
              </AnimatedCard>

              {/* Today's Performance */}
              <AnimatedCard 
                className="bg-gray-50 border border-gray-200 rounded-lg p-8"
                delay={0.1}
                tilt={true}
                hover={true}
              >
                <h3 className="text-h3 text-black mb-4 flex items-center space-x-2">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  >
                    <Activity className="w-5 h-5 text-blue-600" />
                  </motion.div>
                  <span>Today's Performance</span>
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Average Energy:', value: `${energyStats.average}/10`, color: 'text-blue-600' },
                    { label: 'Highest Energy:', value: `${energyStats.highest}/10`, color: 'text-green-600' },
                    { label: 'Lowest Energy:', value: `${energyStats.lowest}/10`, color: 'text-red-600' },
                    { label: 'Energy Trend:', value: energyStats.trend, color: 'text-gray-600' },
                  ].map((stat, index) => (
                    <motion.div 
                      key={stat.label}
                      className="flex justify-between items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-small text-gray-600">{stat.label}</span>
                      <motion.span 
                        className={`font-semibold ${stat.color}`}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {stat.value}
                      </motion.span>
                    </motion.div>
                  ))}
                </div>
              </AnimatedCard>

              {/* Productivity Quote */}
              <AnimatedCard 
                className="bg-white border border-gray-200 rounded-lg p-8 shadow-card"
                delay={0.2}
                tilt={true}
                hover={true}
              >
                <h3 className="text-h3 text-black mb-4 flex items-center space-x-2">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Quote className="w-5 h-5 text-purple-600" />
                  </motion.div>
                  <span>Productivity Quote</span>
                </h3>
                <motion.p 
                  className="text-small text-gray-700 italic font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  "{todayQuote}"
                </motion.p>
              </AnimatedCard>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Custom Styles for Slider */}
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #000;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          transition: all 0.2s ease;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #000;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};


export default EnergyCalibrationPage;