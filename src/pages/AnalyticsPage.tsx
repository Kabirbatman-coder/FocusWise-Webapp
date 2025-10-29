// Analytics Page - Productivity insights and metrics
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Clock, Zap } from 'lucide-react';
import Header from '../components/shared/Header';
import MetricsPanel from '../components/dashboard/MetricsPanel';
import { useEnergy } from '../hooks/useEnergy';

const AnalyticsPage = () => {
  const { weeklyEnergyData, energyStats } = useEnergy();

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Analytics</h1>
          <p className="text-neutral-600">Track your productivity patterns and energy trends</p>
        </motion.div>

        {/* Energy Overview */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="card">
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="w-6 h-6 mr-2 text-primary-600" />
              Weekly Energy Pattern
            </h3>
            
            <div className="grid grid-cols-7 gap-4">
              {weeklyEnergyData.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-sm font-medium text-neutral-600 mb-2">{day.day}</div>
                  <div className="relative">
                    <div 
                      className={`w-full h-24 rounded-lg bg-gradient-to-t ${day.color} flex items-end justify-center pb-2`}
                      style={{ opacity: day.energy / 10 }}
                    >
                      <span className="text-white font-bold text-lg">{day.energy}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600 mb-1">{energyStats.average}/10</div>
                <div className="text-sm text-neutral-600">Average Energy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success-600 mb-1">{energyStats.highest}/10</div>
                <div className="text-sm text-neutral-600">Peak Energy</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold mb-1 ${
                  energyStats.trend === 'increasing' ? 'text-success-600' :
                  energyStats.trend === 'decreasing' ? 'text-error-600' : 'text-neutral-600'
                }`}>
                  {energyStats.trend === 'increasing' ? '↗️' :
                   energyStats.trend === 'decreasing' ? '↘️' : '➡️'}
                </div>
                <div className="text-sm text-neutral-600 capitalize">{energyStats.trend}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <MetricsPanel />
        </motion.div>

        {/* Insights Summary */}
        <motion.div
          className="mt-8 card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-primary-600" />
            Weekly Insights
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-neutral-900">Peak Performance Window</h4>
                <p className="text-neutral-600 text-sm">Your highest energy levels occur between 9 AM - 12 PM. Continue scheduling demanding tasks during this window.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-warning-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-neutral-900">Energy Optimization</h4>
                <p className="text-neutral-600 text-sm">You've improved your overall energy utilization by 8% this week compared to last week.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-neutral-900">Task Completion Rate</h4>
                <p className="text-neutral-600 text-sm">You completed 92% of high-priority tasks this week, up from 84% last week.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
