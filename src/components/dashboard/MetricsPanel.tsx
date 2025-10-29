// Metrics Panel component - Productivity analytics
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Clock, 
  Zap, 
  Shield,
  Calendar,
  Users
} from 'lucide-react';
import { mockProductivityMetrics, mockMeetings } from '../../api/mockData';
import { format, isToday, isTomorrow } from 'date-fns';

const MetricsPanel = () => {
  const metrics = mockProductivityMetrics;
  const upcomingMeetings = mockMeetings
    .filter(meeting => meeting.startTime >= new Date())
    .slice(0, 3);

  const metricCards = [
    {
      title: 'Tasks Completed',
      value: metrics.tasksCompleted.today,
      change: metrics.tasksCompleted.change,
      icon: Target,
      color: 'from-blue-400 to-blue-600',
      trend: 'up'
    },
    {
      title: 'Focus Time',
      value: `${metrics.focusTime.today}h`,
      change: metrics.focusTime.change,
      icon: Clock,
      color: 'from-green-400 to-green-600',
      trend: 'up'
    },
    {
      title: 'Energy Utilization',
      value: `${metrics.energyUtilization.today}%`,
      change: metrics.energyUtilization.change,
      icon: Zap,
      color: 'from-yellow-400 to-yellow-600',
      trend: 'up'
    },
    {
      title: 'Distractions Blocked',
      value: metrics.distractionsBlocked.today,
      change: metrics.distractionsBlocked.change,
      icon: Shield,
      color: 'from-red-400 to-red-600',
      trend: 'down'
    }
  ];

  const getMeetingTimeLabel = (startTime: Date) => {
    if (isToday(startTime)) {
      return `Today, ${format(startTime, 'h:mm a')}`;
    } else if (isTomorrow(startTime)) {
      return `Tomorrow, ${format(startTime, 'h:mm a')}`;
    } else {
      return format(startTime, 'MMM d, h:mm a');
    }
  };

  const getMeetingTypeColor = (type: string) => {
    switch (type) {
      case 'investor': return 'bg-red-100 text-red-700';
      case 'team': return 'bg-blue-100 text-blue-700';
      case 'client': return 'bg-green-100 text-green-700';
      case 'personal': return 'bg-purple-100 text-purple-700';
      default: return 'bg-neutral-100 text-neutral-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((metric, index) => (
          <motion.div
            key={metric.title}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${metric.color}`}>
                <metric.icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-medium ${
                metric.change.startsWith('+') ? 'text-success-600' : 
                metric.change.startsWith('-') ? 'text-error-600' : 'text-neutral-600'
              }`}>
                {metric.change.startsWith('+') ? (
                  <TrendingUp className="w-3 h-3" />
                ) : metric.change.startsWith('-') ? (
                  <TrendingDown className="w-3 h-3" />
                ) : null}
                <span>{metric.change}</span>
              </div>
            </div>
            
            <div className="text-2xl font-bold text-neutral-900 mb-1">
              {metric.value}
            </div>
            <div className="text-sm text-neutral-600">
              {metric.title}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Meetings */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary-600" />
            Upcoming Meetings
          </h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            View All
          </button>
        </div>

        {upcomingMeetings.length > 0 ? (
          <div className="space-y-3">
            {upcomingMeetings.map((meeting, index) => (
              <motion.div
                key={meeting.id}
                className="flex items-center space-x-4 p-3 rounded-lg border border-neutral-100 hover:border-primary-200 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-neutral-900 truncate">
                    {meeting.title}
                  </h4>
                  <p className="text-sm text-neutral-600">
                    {getMeetingTimeLabel(meeting.startTime)}
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMeetingTypeColor(meeting.type)}`}>
                    {meeting.type}
                  </span>
                  {meeting.attendees.length > 1 && (
                    <div className="flex items-center space-x-1 text-xs text-neutral-500">
                      <Users className="w-3 h-3" />
                      <span>{meeting.attendees.length}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-neutral-500">
            <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No upcoming meetings</p>
          </div>
        )}
      </motion.div>

      {/* Weekly Performance Summary */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <h3 className="text-lg font-semibold mb-4">Weekly Performance</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">
              {metrics.tasksCompleted.thisWeek}
            </div>
            <div className="text-sm text-neutral-600">Tasks Completed</div>
            <div className="text-xs text-success-600 font-medium mt-1">
              +{metrics.tasksCompleted.thisWeek - metrics.tasksCompleted.lastWeek} from last week
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-success-600 mb-1">
              {metrics.focusTime.thisWeek}h
            </div>
            <div className="text-sm text-neutral-600">Focus Time</div>
            <div className="text-xs text-success-600 font-medium mt-1">
              {metrics.focusTime.change} from last week
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-primary-50 rounded-lg">
          <div className="flex items-center space-x-2 text-primary-700 text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>Great week! You're 8% more productive than last week.</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MetricsPanel;
