// Landing Page - Enhanced with smooth animations and micro-interactions
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap, Calendar, Brain, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import AnimatedCard from '../components/animations/AnimatedCard';
import ScrollReveal from '../components/animations/ScrollReveal';
import GlitchText from '../components/animations/GlitchText';

const LandingPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { scrollY } = useScroll();
  
  // Parallax effects
  const heroY = useTransform(scrollY, [0, 300], [0, -50]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  const handleGetStarted = () => {
    navigate('/signup');
  };

  const handleDemoLogin = async () => {
    await login('demo@focuswise.ai', 'demo123');
    navigate('/dashboard');
  };

  const features = [
    {
      icon: Brain,
      title: 'AI Chief of Staff',
      description: 'Natural language commands for scheduling, task management, and productivity optimization.',
      delay: 0.1,
    },
    {
      icon: Zap,
      title: 'Energy Optimization',
      description: 'Track your energy patterns and automatically schedule tasks during peak performance hours.',
      delay: 0.2,
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Intelligent calendar management that adapts to your energy levels and priorities.',
      delay: 0.3,
    },
    {
      icon: Users,
      title: 'Team Coordination',
      description: 'Seamlessly coordinate meetings and tasks with your team while respecting energy boundaries.',
      delay: 0.4,
    },
  ];

  const benefits = [
    'Replace expensive human assistants',
    'Increase productivity by 34%',
    'Optimize energy-based scheduling',
    'Natural language AI interactions',
    'Proactive task management',
    'Distraction blocking & focus modes',
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header */}
      <motion.header 
        className="border-b border-gray-200 relative z-10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div 
                className="w-8 h-8 bg-black rounded-lg flex items-center justify-center"
                whileHover={{ rotateY: 180 }}
                transition={{ duration: 0.6 }}
              >
                <Brain className="w-5 h-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold text-black">FocusWise</span>
            </motion.div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={handleDemoLogin}
                className="text-sm text-gray-600 hover:text-black transition-colors relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gray-100 rounded"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ originX: 0 }}
                />
                <span className="relative z-10 px-3 py-1">Demo Login</span>
              </motion.button>
              <motion.button
                onClick={handleGetStarted}
                className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium relative overflow-hidden group"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-gray-800 to-black"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">Get Started</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="py-24 relative">
        <motion.div 
          className="max-w-7xl mx-auto px-6"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal direction="up" delay={0.2}>
              <h1 className="text-hero text-black mb-6">
                Your AI Chief of Staff for{' '}
                <motion.span 
                  className="text-green-500 inline-block"
                  whileHover={{ 
                    scale: 1.05,
                    textShadow: "0 0 8px rgba(16, 185, 129, 0.3)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <GlitchText text="Peak Productivity" intensity="low" trigger={false} />
                </motion.span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={0.4}>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Replace expensive human assistants with an AI that understands your energy patterns, 
                optimizes your schedule, and manages your workflow through natural conversation.
              </p>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={0.6}>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                <motion.button
                  onClick={handleGetStarted}
                  className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-lg font-medium relative overflow-hidden group"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.3)",
                    y: -2
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-700"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{ originX: 0 }}
                  />
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Start Free Trial</span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </span>
                </motion.button>
                
                <motion.button
                  onClick={handleDemoLogin}
                  className="w-full sm:w-auto bg-white text-black border border-gray-200 px-8 py-4 rounded-lg font-medium relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: '#666',
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    y: -2
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gray-50"
                    initial={{ scaleY: 0 }}
                    whileHover={{ scaleY: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ originY: 1 }}
                  />
                  <span className="relative z-10">Try Demo</span>
                </motion.button>
              </div>
            </ScrollReveal>

            {/* Animated Stats */}
            <ScrollReveal direction="fade" delay={0.8}>
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                {[
                  { value: '34%', label: 'Productivity Increase' },
                  { value: '92%', label: 'Task Completion Rate' },
                  { value: '5min', label: 'Setup Time' }
                ].map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    className="text-center"
                    whileHover={{ 
                      scale: 1.05,
                      y: -5
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="text-3xl font-bold text-black mb-1"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: 1 + index * 0.1,
                        type: "spring",
                        stiffness: 200
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <ScrollReveal direction="up" threshold={0.2}>
            <div className="text-center mb-16">
              <h2 className="text-h1 text-black mb-4">Everything you need</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                FocusWise combines AI intelligence with energy science to create your perfect productivity system.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <ScrollReveal key={feature.title} direction="up" delay={feature.delay} threshold={0.1}>
                <AnimatedCard 
                  className="bg-white rounded-lg p-6 shadow-card border border-gray-200 h-full"
                  delay={feature.delay}
                  tilt={true}
                  hover={true}
                >
                  <motion.div 
                    className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4"
                    whileHover={{ 
                      backgroundColor: '#000',
                      scale: 1.1,
                      rotate: 5
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      whileHover={{ color: '#fff' }}
                      transition={{ duration: 0.3 }}
                    >
                      <feature.icon className="w-6 h-6 text-black" />
                    </motion.div>
                  </motion.div>
                  <h3 className="text-h3 text-black mb-2">{feature.title}</h3>
                  <p className="text-small text-gray-600 leading-relaxed">{feature.description}</p>
                </AnimatedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left" threshold={0.2}>
              <div>
                <h2 className="text-h1 text-black mb-6">
                  Why founders choose FocusWise
                </h2>
                <p className="text-body text-gray-600 mb-8">
                  Traditional productivity tools make you adapt to them. FocusWise adapts to you, learning your energy patterns and optimizing your schedule for peak performance.
                </p>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <ScrollReveal key={benefit} direction="left" delay={index * 0.1} threshold={0.1}>
                      <motion.div
                        className="flex items-center space-x-3 group"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        </motion.div>
                        <span className="text-body text-gray-700 group-hover:text-black transition-colors">
                          {benefit}
                        </span>
                      </motion.div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" threshold={0.2}>
              <AnimatedCard className="bg-gray-100 rounded-lg p-8" tilt={true} hover={true}>
                <AnimatedCard className="bg-white rounded-lg p-6 shadow-card mb-6" tilt={false} hover={false}>
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.div 
                      className="w-8 h-8 bg-black rounded-full flex items-center justify-center"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="w-4 h-4 text-white" />
                    </motion.div>
                    <div>
                      <div className="font-semibold text-black">AI Chief of Staff</div>
                      <motion.div 
                        className="text-sm text-gray-600"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <GlitchText text="Processing your request..." intensity="low" trigger={true} />
                      </motion.div>
                    </div>
                  </div>
                  <motion.div 
                    className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  >
                    "I need to finish my investor pitch by tomorrow, schedule 3 hours of deep work"
                  </motion.div>
                </AnimatedCard>

                <AnimatedCard className="bg-white rounded-lg p-6 shadow-card" tilt={false} hover={false} delay={0.3}>
                  <div className="text-sm font-medium text-black mb-3">✅ Task Scheduled</div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5, duration: 0.4 }}
                    >
                      • Tomorrow 9:00 AM - 12:00 PM (Peak energy window)
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.7, duration: 0.4 }}
                    >
                      • Distractions blocked automatically
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.9, duration: 0.4 }}
                    >
                      • Buffer time added before 2 PM meeting
                    </motion.div>
                    <motion.div 
                      className="text-green-600 font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2.1, duration: 0.4, type: "spring" }}
                    >
                      💡 34% productivity boost expected
                    </motion.div>
                  </div>
                </AnimatedCard>
              </AnimatedCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal direction="up" threshold={0.2}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-h1 text-white mb-4">
                Ready to optimize your productivity?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of founders who've replaced their human assistants with AI and increased their productivity by an average of 34%.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <motion.button
                  onClick={handleGetStarted}
                  className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-lg font-medium relative overflow-hidden group"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px -10px rgba(255, 255, 255, 0.3)",
                    y: -3
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gray-100"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>Start Your Free Trial</span>
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </span>
                </motion.button>
                
                <motion.button
                  onClick={handleDemoLogin}
                  className="w-full sm:w-auto bg-transparent text-white border border-gray-600 px-8 py-4 rounded-lg font-medium relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: '#fff',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    y: -3
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/10"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ originX: 0 }}
                  />
                  <span className="relative z-10">Try Demo First</span>
                </motion.button>
              </div>
              
              <motion.div 
                className="text-sm text-gray-400 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
              >
                No credit card required • 14-day free trial • Cancel anytime
              </motion.div>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="border-t border-gray-200 py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2 mb-4 md:mb-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-black">FocusWise</span>
            </motion.div>
            
            <div className="text-sm text-gray-600">
              © 2025 FocusWise. Built for founders who value their time.
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default LandingPage;