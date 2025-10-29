// Energy Optimization Results Page - Direct results display
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Zap, 
  Award,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUp,
  BarChart3,
  Activity,
  ArrowRight
} from 'lucide-react';
import Header from '../components/shared/Header';
import AnimatedCard from '../components/animations/AnimatedCard';
import ScrollReveal from '../components/animations/ScrollReveal';

const EnergyOptimizationPage = () => {

  // Mock optimization results
  const optimizationResults = [
    {
      id: 'productivity',
      title: 'Productivity Boost',
      value: '+10%',
      description: 'From last week',
      icon: TrendingUp,
      color: 'bg-green-500',
      trend: 10,
    },
    {
      id: 'high-priority',
      title: 'High Priority Tasks',
      value: '92%',
      description: 'Completion rate',
      icon: CheckCircle,
      color: 'bg-blue-500',
      trend: 15,
    },
    {
      id: 'energy-increase',
      title: 'Energy Increase',
      value: '+20%',
      description: 'Average daily energy',
      icon: Zap,
      color: 'bg-yellow-500',
      trend: 20,
    },
    {
      id: 'low-energy-alert',
      title: 'Low Energy Alert',
      value: '2:00 PM',
      description: 'Post-lunch energy dip detected',
      icon: AlertCircle,
      color: 'bg-red-500',
    },
  ];

  const weeklyComparison = {
    focusHours: { current: 28.5, previous: 25.2 },
    tasksCompleted: { current: 47, previous: 39 },
    energyAverage: { current: 7.2, previous: 6.0 }
  };

  const optimizedSchedule = [
    { task: 'Deep Work', time: '9:00-11:00 AM', energy: 9, type: 'high' },
    { task: 'Meetings', time: '11:00 AM-12:00 PM', energy: 8, type: 'medium' },
    { task: 'Creative Work', time: '2:00-4:00 PM', energy: 6, type: 'medium' },
    { task: 'Admin Tasks', time: '4:00-5:00 PM', energy: 4, type: 'low' }
  ];

  const achievements = [
    {
      id: 'master',
      title: 'Optimization Master',
      description: 'Achieved 3 consecutive weeks of optimized schedules.',
      icon: Award,
      color: 'text-yellow-400',
    },
    {
      id: 'deep-work-pro',
      title: 'Deep Work Pro',
      description: 'Successfully completed 5 deep work sessions during peak energy.',
      icon: Activity,
      color: 'text-blue-400',
    },
  ];

  const ResultCard = ({ 
    title, 
    value, 
    description, 
    color, 
    icon: Icon, 
    trend,
    delay = 0
  }: any) => (
    <AnimatedCard 
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-card relative overflow-hidden"
      delay={delay}
      tilt={true}
      hover={true}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className="flex items-center space-x-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-small">
            <ArrowUp className="w-3 h-3" />
            <span>+{trend}%</span>
          </div>
        )}
      </div>
      
      <div className="mb-2">
        <div className="text-2xl font-bold text-black mb-1">{value}</div>
        <div className="text-lg font-semibold text-black">{title}</div>
      </div>
      
      <p className="text-gray-600 text-small">{description}</p>
    </AnimatedCard>
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center mb-12">
            <h1 className="text-h1 text-black mb-4">Energy Optimization Results</h1>
            <p className="text-body text-gray-600 max-w-2xl mx-auto">
              Here's how FocusWise has transformed your productivity for "Investor Pitch Preparation"
            </p>
          </div>
        </ScrollReveal>

        {/* Key Results Grid */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {optimizationResults.map((result, index) => (
              <ResultCard
                key={result.id}
                title={result.title}
                value={result.value}
                description={result.description}
                color={result.color}
                icon={result.icon}
                trend={result.trend}
                delay={index * 0.1}
              />
            ))}
          </div>
        </ScrollReveal>

        {/* Weekly Comparison */}
        <ScrollReveal direction="up" delay={0.3}>
          <AnimatedCard className="bg-white border border-gray-200 rounded-lg p-8 mb-12" tilt={true} hover={true}>
            <h3 className="text-h3 text-black mb-6 flex items-center space-x-2">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              <span>Weekly Optimization Overview</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-8 text-gray-700">
              <div>
                <p className="text-lg font-medium mb-4 text-black">Before FocusWise</p>
                <ul className="list-disc list-inside space-y-2 text-small">
                  <li>Average Focus Time: <span className="font-semibold">3.5 hours/day</span></li>
                  <li>High Priority Tasks: <span className="font-semibold">60% completed</span></li>
                  <li>Energy Dips: <span className="font-semibold">Frequent, unpredictable</span></li>
                  <li>Meetings: <span className="font-semibold">Often during peak hours</span></li>
                </ul>
              </div>
              <div>
                <p className="text-lg font-medium mb-4 text-black">With FocusWise Optimization</p>
                <ul className="list-disc list-inside space-y-2 text-small">
                  <li>Average Focus Time: <span className="font-semibold">5.2 hours/day</span> <span className="text-green-600">(+1.7h)</span></li>
                  <li>High Priority Tasks: <span className="font-semibold">92% completed</span> <span className="text-green-600">(+32%)</span></li>
                  <li>Energy Dips: <span className="font-semibold">Minimized, managed with light tasks</span></li>
                  <li>Meetings: <span className="font-semibold">Scheduled during medium energy hours</span></li>
                </ul>
              </div>
            </div>
          </AnimatedCard>
        </ScrollReveal>

        {/* Optimized Schedule */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Weekly Stats */}
            <AnimatedCard className="bg-white border border-gray-200 rounded-lg p-6" tilt={true} hover={true}>
              <h3 className="text-h3 text-black mb-4 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <span>Weekly Comparison</span>
              </h3>
              <p className="text-small text-gray-600 mb-4">This week vs last week</p>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-small text-gray-700">Focus Hours</span>
                  <div className="text-right">
                    <div className="text-lg font-bold text-black">{weeklyComparison.focusHours.current}h</div>
                    <div className="text-tiny text-gray-500">vs {weeklyComparison.focusHours.previous}h</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-small text-gray-700">Deep work time</span>
                  <div className="text-tiny text-gray-600">vs {weeklyComparison.focusHours.previous}h</div>
                </div>
              </div>
            </AnimatedCard>

            {/* Optimized Schedule */}
            <AnimatedCard className="bg-white border border-gray-200 rounded-lg p-6" tilt={true} hover={true}>
              <h3 className="text-h3 text-black mb-4 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-green-600" />
                <span>Optimized Schedule</span>
              </h3>
              <p className="text-small text-gray-600 mb-4">Energy-matched tasks for tomorrow</p>
              
              <div className="space-y-3">
                {optimizedSchedule.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                  >
                    <div>
                      <div className="font-medium text-black text-small">{item.task}</div>
                      <div className="text-tiny text-gray-600 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.time}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-small font-bold text-black">{item.energy}/10</div>
                      <div className="text-tiny text-gray-600">Energy</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        {/* Achievements */}
        <ScrollReveal direction="up" delay={0.5}>
          <div className="mb-12">
            <h3 className="text-h3 text-black mb-6 flex items-center space-x-2">
              <Award className="w-6 h-6 text-yellow-500" />
              <span>Your Achievements</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <AnimatedCard 
                  key={achievement.id} 
                  className="bg-white border border-gray-200 rounded-lg p-6 flex items-center space-x-4"
                  delay={index * 0.1}
                  tilt={true}
                  hover={true}
                >
                  <div className={`p-3 rounded-full bg-gray-100 ${achievement.color}`}>
                    <achievement.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black text-body">{achievement.title}</h4>
                    <p className="text-gray-600 text-small">{achievement.description}</p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Call to Action */}
        <ScrollReveal direction="up" delay={0.6}>
          <div className="text-center">
            <motion.button 
              onClick={() => alert('Implementing further optimization!')} 
              className="bg-black text-white px-8 py-4 rounded-lg font-medium flex items-center justify-center mx-auto space-x-2 relative overflow-hidden group"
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
              <span className="relative z-10">Continue Optimizing Your Day</span>
              <motion.div
                className="relative z-10"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default EnergyOptimizationPage;