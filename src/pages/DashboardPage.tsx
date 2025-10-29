// Dashboard Page - Enhanced with smooth animations and micro-interactions
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Activity,
  Calendar,
  CheckSquare,
  Clock,
  Zap,
  TrendingUp,
  Mail,
  Shield,
  Settings,
  ArrowRight
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useEnergy } from '../hooks/useEnergy';
import FocusGraph from '../components/dashboard/FocusGraph';
import TaskList from '../components/dashboard/TaskList';
import MetricsPanel from '../components/dashboard/MetricsPanel';
import COSButton from '../components/chat/COSButton';
import ProactiveAssistant from '../components/dashboard/ProactiveAssistant';
import Header from '../components/shared/Header';
import AnimatedCard from '../components/animations/AnimatedCard';
import ScrollReveal from '../components/animations/ScrollReveal';
import GlitchText from '../components/animations/GlitchText';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const { energyStats, peakEnergyTimes } = useEnergy();
  const { scrollY } = useScroll();

  // Parallax effect
  const headerY = useTransform(scrollY, [0, 100], [0, -20]);

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  const insights = [
    {
      id: '1',
      type: 'energy',
      icon: Zap,
      title: 'Peak Energy Window',
      message: `Your energy is highest between ${peakEnergyTimes[0]?.time} - ${peakEnergyTimes[1]?.time}`,
      action: 'Schedule deep work',
      color: 'from-yellow-400 to-yellow-600',
      delay: 0.1,
    },
    {
      id: '2',
      type: 'productivity',
      icon: TrendingUp,
      title: 'Weekly Progress',
      message: 'You\'re 8% more productive than last week. Great momentum!',
      action: 'View analytics',
      color: 'from-green-400 to-green-600',
      delay: 0.2,
    },
    {
      id: '3',
      type: 'suggestion',
      icon: Calendar,
      title: 'Schedule Optimization',
      message: 'Consider moving low-energy tasks to after 3 PM',
      action: 'Auto-organize',
      color: 'from-blue-400 to-blue-600',
      delay: 0.3,
    }
  ];

  const quickActions = [
    {
      icon: Calendar,
      title: 'Schedule Task',
      description: 'Auto-optimize timing',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      hoverColor: 'hover:bg-green-100',
    },
    {
      icon: Mail,
      title: 'Sort Emails',
      description: 'AI categorization',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      hoverColor: 'hover:bg-blue-100',
    },
    {
      icon: Shield,
      title: 'Focus Mode',
      description: 'Block distractions',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      hoverColor: 'hover:bg-red-100',
    },
    {
      icon: Settings,
      title: 'Settings',
      description: 'Customize your COS',
      bgColor: 'bg-gray-50',
      iconColor: 'text-gray-600',
      hoverColor: 'hover:bg-gray-100',
    },
  ];

  const summaryStats = [
    { value: 4, label: 'Tasks Done', color: 'text-blue-600' },
    { value: '4.2h', label: 'Focus Time', color: 'text-green-600' },
    { value: '78%', label: 'Energy Used', color: 'text-yellow-600' },
    { value: 12, label: 'Distractions Blocked', color: 'text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          style={{ y: headerY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h1 
            className="text-h1 text-black mb-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            {greeting}, {user?.name?.split(' ')[0] || 'there'}! 👋
          </motion.h1>
          <p className="text-body text-gray-600">
            Here's your productivity overview for today. Your energy is currently at{' '}
            <motion.span 
              className="font-semibold text-black bg-gray-100 px-2 py-1 rounded-lg"
              whileHover={{ scale: 1.05, backgroundColor: '#000', color: '#fff' }}
              transition={{ duration: 0.2 }}
            >
              {energyStats.average}/10
            </motion.span>.
          </p>
        </motion.div>

        {/* AI Chief of Staff Status */}
        <ScrollReveal direction="up" delay={0.1}>
          <AnimatedCard className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8" tilt={true} hover={true}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <motion.div 
                  className="w-12 h-12 bg-black rounded-lg flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap className="w-6 h-6 text-white" />
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 bg-green-500 opacity-20"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
                <div>
                  <h3 className="text-h3 text-black mb-1">
                    <GlitchText text="AI Chief of Staff Active" intensity="low" trigger={false} />
                  </h3>
                  <p className="text-small text-gray-600">
                    Peak energy: {peakEnergyTimes[0]?.time} ({peakEnergyTimes[0]?.energy}/10)
                  </p>
                </div>
              </div>
              <motion.button 
                className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
                  y: -2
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
                <span className="relative z-10">Ask AI</span>
              </motion.button>
            </div>
          </AnimatedCard>
        </ScrollReveal>

        {/* Insights */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {insights.map((insight, index) => (
              <AnimatedCard
                key={insight.id}
                className="bg-white border border-gray-200 rounded-lg p-6 shadow-card hover:shadow-md transition-shadow cursor-pointer group"
                delay={insight.delay}
                tilt={true}
                hover={true}
              >
                <div className="flex items-start space-x-3">
                  <motion.div 
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-black transition-colors duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <motion.div
                      whileHover={{ color: '#fff' }}
                      transition={{ duration: 0.3 }}
                    >
                      <insight.icon className="w-5 h-5 text-black group-hover:text-white" />
                    </motion.div>
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-black mb-1 text-small group-hover:scale-105 transition-transform">
                      {insight.title}
                    </h3>
                    <p className="text-tiny text-gray-600 mb-2">
                      {insight.message}
                    </p>
                    <motion.button 
                      className="text-tiny font-medium text-black hover:text-gray-700 flex items-center space-x-1 group"
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span>{insight.action}</span>
                      <motion.div
                        whileHover={{ x: 2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-3 h-3" />
                      </motion.div>
                    </motion.button>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </ScrollReveal>

        {/* Energy Calibration Status */}
        <ScrollReveal direction="up" delay={0.2}>
          <motion.div 
            className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6 flex items-center space-x-3"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-500 rounded-full"
            />
            <span className="text-small font-medium text-green-700">Energy calibration is in progress</span>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-green-600"
            >
              <Activity className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </ScrollReveal>

        {/* Today's Summary - Top Section */}
        <ScrollReveal direction="up" delay={0.3}>
          <AnimatedCard className="bg-white border border-gray-200 rounded-lg p-6 shadow-card mb-8" tilt={true} hover={true}>
            <h3 className="text-h3 text-black mb-6">Today's Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {summaryStats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="text-center group cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    y: -5
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className={`text-2xl font-bold ${stat.color} mb-1 group-hover:scale-110 transition-transform`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ 
                      delay: 0.3 + index * 0.1,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 200 
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-tiny text-gray-600 group-hover:text-black transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedCard>
        </ScrollReveal>

        {/* Main Three-Column Layout - Exact Specifications */}
        <div className="w-full" style={{ paddingTop: '24px' }}>
          <div className="flex flex-col lg:flex-row items-start" style={{ gap: '24px' }}>
            {/* Left Column - Personal Energy Signature (responsive: 100% mobile, 380px desktop) */}
            <ScrollReveal direction="left" delay={0.4}>
              <div className="w-full lg:w-[380px] lg:flex-shrink-0">
                <FocusGraph />
              </div>
            </ScrollReveal>

            {/* Middle Column - Priority Tasks (responsive: 100% mobile, flex-grow desktop) */}
            <ScrollReveal direction="right" delay={0.5}>
              <div className="w-full lg:flex-grow lg:max-w-[800px]">
                <TaskList />
              </div>
            </ScrollReveal>

            {/* Right Column - Energy Insights & Upcoming Meetings (responsive: 100% mobile, 280px desktop) */}
            <ScrollReveal direction="up" delay={0.6}>
              <div className="w-full lg:w-[280px] lg:flex-shrink-0 flex flex-col" style={{ gap: '12px' }}>
                {/* Energy Insights Card (responsive height: auto mobile, 168px desktop) */}
                <div 
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden" 
                  style={{ 
                    borderRadius: '12px',
                    border: '1px solid #E5E5E5',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                    padding: '20px',
                    height: window.innerWidth >= 1024 ? '168px' : 'auto' // Responsive height
                  }}
                >
                  <div className="flex items-center" style={{ marginBottom: '12px' }}>
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Zap className="w-4 h-4 text-blue-600" style={{ marginRight: '8px' }} />
                    </motion.div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#000' }}>Energy Insights</h4>
                  </div>
                  <div className="space-y-0" style={{ gap: '12px', display: 'flex', flexDirection: 'column' }}>
                    <div 
                      className="flex justify-between items-center"
                      style={{ height: '36px' }}
                    >
                      <span style={{ fontSize: '13px', color: '#666666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Peak Focus</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#2563eb', textAlign: 'right' }}>10:30 AM</span>
                    </div>
                    <div 
                      className="flex justify-between items-center"
                      style={{ height: '36px' }}
                    >
                      <span style={{ fontSize: '13px', color: '#666666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Energy Trend</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#16a34a', textAlign: 'right', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingUp className="w-3 h-3" />
                        Rising
                      </span>
                    </div>
                    <div 
                      className="flex justify-between items-center"
                      style={{ height: '36px' }}
                    >
                      <span style={{ fontSize: '13px', color: '#666666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Next Break</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: '#ea580c', textAlign: 'right' }}>2:15 PM</span>
                    </div>
                  </div>
                </div>

                {/* Upcoming Meetings Card (responsive height: auto mobile, 168px desktop) */}
                <div 
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden" 
                  style={{ 
                    borderRadius: '12px',
                    border: '1px solid #E5E5E5',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                    padding: '20px',
                    height: window.innerWidth >= 1024 ? '168px' : 'auto' // Responsive height
                  }}
                >
                  <div className="flex items-center" style={{ marginBottom: '12px' }}>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >
                      <Calendar className="w-4 h-4 text-green-600" style={{ marginRight: '8px' }} />
                    </motion.div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#000' }}>Upcoming Meetings</h4>
                  </div>
                  <div 
                    className="overflow-y-auto" 
                    style={{ 
                      maxHeight: 'calc(168px - 60px)', // Account for header and padding
                      gap: '8px',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div 
                      className="rounded-lg"
                      style={{ 
                        height: '56px',
                        padding: '8px 12px',
                        backgroundColor: '#F0FFF4', // Within 24 hours highlight
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
                      }}
                    >
                      <div style={{ 
                        fontSize: '14px', 
                        fontWeight: '500', 
                        color: '#000',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>Team Standup</div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#666666',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <Clock className="w-3 h-3" />
                        3:00 PM • 30min
                      </div>
                    </div>
                    <div 
                      className="rounded-lg"
                      style={{ 
                        height: '56px',
                        padding: '8px 12px',
                        backgroundColor: 'transparent',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center'
                      }}
                    >
                      <div style={{ 
                        fontSize: '14px', 
                        fontWeight: '500', 
                        color: '#000',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>Investor Call</div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: '#666666',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <Clock className="w-3 h-3" />
                        Tomorrow 10:00 AM
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Section */}
        <ScrollReveal direction="up" delay={0.5}>
          <div className="mt-8">
            <MetricsPanel />
          </div>
        </ScrollReveal>

        {/* Quick Actions */}
        <ScrollReveal direction="up" delay={0.6}>
          <AnimatedCard className="bg-white border border-gray-200 rounded-lg p-6 shadow-card mt-8" tilt={false} hover={false}>
            <h3 className="text-h3 text-black mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.title}
                  className={`p-4 text-center border border-gray-200 rounded-lg transition-all group relative overflow-hidden ${action.hoverColor}`}
                  whileHover={{ 
                    scale: 1.05,
                    y: -3,
                    borderColor: '#666',
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ transitionDelay: `${0.1 * index}s` }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-50 opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    className={`w-8 h-8 mx-auto mb-3 rounded-lg flex items-center justify-center ${action.bgColor} group-hover:scale-110 transition-transform relative z-10`}
                    whileHover={{ rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <action.icon className={`w-4 h-4 ${action.iconColor}`} />
                  </motion.div>
                  <div className="text-small font-medium text-black group-hover:text-gray-700 relative z-10">
                    {action.title}
                  </div>
                  <div className="text-tiny text-gray-600 relative z-10">{action.description}</div>
                </motion.button>
              ))}
            </div>
          </AnimatedCard>
        </ScrollReveal>
      </div>

      {/* Floating Components */}
      <COSButton />
      <ProactiveAssistant />
    </div>
  );
};

export default DashboardPage;