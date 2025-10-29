// Tasks page with AI-powered task management
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Filter, 
  Search,
  Clock,
  Zap,
  Brain,
  Target,
  Flag,
  Calendar,
  User,
  MoreVertical
} from 'lucide-react';
import Header from '../components/shared/Header';
import { useEnergy } from '../hooks/useEnergy';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'in-progress' | 'completed';
  dueDate?: Date;
  estimatedDuration: number; // in minutes
  energyRequirement: 'high' | 'medium' | 'low';
  tags: string[];
  aiScheduled?: boolean;
  optimalTime?: string;
  assignee?: string;
}

const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<'all' | 'todo' | 'in-progress' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAIInsights, setShowAIInsights] = useState(true);
  const { peakEnergyTimes } = useEnergy();

  // Mock tasks with AI optimization
  useEffect(() => {
    const mockTasks: Task[] = [
      {
        id: '1',
        title: 'Complete investor pitch deck',
        description: 'Finalize slides, add financial projections, and prepare Q&A section',
        priority: 'high',
        status: 'in-progress',
        dueDate: new Date(2025, 9, 30),
        estimatedDuration: 180,
        energyRequirement: 'high',
        tags: ['presentation', 'fundraising', 'urgent'],
        aiScheduled: true,
        optimalTime: 'Tomorrow 9:00 AM (Peak Energy)',
        assignee: 'You',
      },
      {
        id: '2',
        title: 'Review product roadmap',
        description: 'Analyze Q4 priorities and update feature timeline',
        priority: 'high',
        status: 'todo',
        dueDate: new Date(2025, 10, 5),
        estimatedDuration: 120,
        energyRequirement: 'high',
        tags: ['product', 'strategy'],
        aiScheduled: true,
        optimalTime: 'Friday 10:00 AM (High Energy)',
        assignee: 'You',
      },
      {
        id: '3',
        title: 'Team performance reviews',
        description: '1:1 meetings with all team members',
        priority: 'medium',
        status: 'todo',
        dueDate: new Date(2025, 10, 15),
        estimatedDuration: 60,
        energyRequirement: 'medium',
        tags: ['management', 'hr'],
        aiScheduled: false,
        assignee: 'You',
      },
      {
        id: '4',
        title: 'Update company blog',
        description: 'Write post about new product features',
        priority: 'low',
        status: 'todo',
        estimatedDuration: 90,
        energyRequirement: 'medium',
        tags: ['content', 'marketing'],
        aiScheduled: false,
        assignee: 'Marketing Team',
      },
      {
        id: '5',
        title: 'Legal document review',
        description: 'Review and sign partnership agreements',
        priority: 'medium',
        status: 'completed',
        dueDate: new Date(2025, 9, 25),
        estimatedDuration: 45,
        energyRequirement: 'low',
        tags: ['legal', 'partnerships'],
        aiScheduled: true,
        assignee: 'You',
      },
    ];
    
    setTasks(mockTasks);
  }, []);

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-neutral-600 bg-neutral-50 border-neutral-200';
    }
  };

  const getEnergyColor = (requirement: string) => {
    switch (requirement) {
      case 'high': return 'text-purple-600 bg-purple-50';
      case 'medium': return 'text-blue-600 bg-blue-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-neutral-600 bg-neutral-50';
    }
  };

  const toggleTaskStatus = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, status: task.status === 'completed' ? 'todo' : 'completed' as const }
        : task
    ));
  };

  const aiOptimizedTasks = tasks.filter(task => task.aiScheduled && task.status !== 'completed');
  const highEnergyTasks = tasks.filter(task => task.energyRequirement === 'high' && task.status !== 'completed');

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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                Smart Tasks ✅
              </h1>
              <p className="text-neutral-600">
                AI-powered task management optimized for your energy patterns
              </p>
            </div>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Task</span>
            </button>
          </div>
        </motion.div>

        {/* AI Insights Panel */}
        {showAIInsights && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-purple-900 mb-1">
                      🧠 AI Task Intelligence
                    </h3>
                    <p className="text-purple-700 text-sm">
                      {aiOptimizedTasks.length} tasks optimized • {highEnergyTasks.length} high-energy tasks scheduled for peak hours
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAIInsights(false)}
                  className="text-purple-400 hover:text-purple-600"
                >
                  ×
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <span className="font-semibold text-neutral-900">Energy Optimization</span>
                  </div>
                  <p className="text-sm text-neutral-700 mb-3">
                    High-energy tasks scheduled for {peakEnergyTimes[0]?.time} - {peakEnergyTimes[1]?.time} when you're most productive.
                  </p>
                  <div className="text-xs text-neutral-600">
                    ✓ Investor pitch → Tomorrow 9 AM<br/>
                    ✓ Product roadmap → Friday 10 AM
                  </div>
                </div>
                
                <div className="bg-white/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-neutral-900">Smart Prioritization</span>
                  </div>
                  <p className="text-sm text-neutral-700 mb-3">
                    AI reordered your tasks based on deadlines, energy requirements, and importance.
                  </p>
                  <div className="text-xs text-neutral-600">
                    🎯 34% productivity increase expected<br/>
                    ⚡ Peak energy utilization: 89%
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filters and Search */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-neutral-500" />
              <div className="flex space-x-1">
                {['all', 'todo', 'in-progress', 'completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => setFilter(status as any)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      filter === status
                        ? 'bg-primary-500 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Tasks List */}
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="space-y-4">
            <AnimatePresence>
              {filteredTasks.map((task) => (
                <motion.div
                  key={task.id}
                  className={`p-4 border rounded-lg transition-all hover:shadow-sm ${
                    task.status === 'completed' ? 'bg-neutral-50 opacity-75' : 'bg-white'
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start space-x-4">
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`mt-1 flex-shrink-0 transition-colors ${
                        task.status === 'completed' ? 'text-green-600' : 'text-neutral-400 hover:text-neutral-600'
                      }`}
                    >
                      {task.status === 'completed' ? (
                        <CheckSquare className="w-5 h-5" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>

                    {/* Task Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`font-semibold ${
                          task.status === 'completed' ? 'line-through text-neutral-500' : 'text-neutral-900'
                        }`}>
                          {task.title}
                        </h3>
                        <button className="text-neutral-400 hover:text-neutral-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>

                      {task.description && (
                        <p className={`text-sm mb-3 ${
                          task.status === 'completed' ? 'text-neutral-400' : 'text-neutral-600'
                        }`}>
                          {task.description}
                        </p>
                      )}

                      {/* Task Metadata */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {/* Priority */}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(task.priority)}`}>
                          <Flag className="w-3 h-3 inline mr-1" />
                          {task.priority} priority
                        </span>

                        {/* Energy Requirement */}
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getEnergyColor(task.energyRequirement)}`}>
                          <Zap className="w-3 h-3 inline mr-1" />
                          {task.energyRequirement} energy
                        </span>

                        {/* Duration */}
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-neutral-100 text-neutral-600">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {task.estimatedDuration}min
                        </span>

                        {/* AI Scheduled */}
                        {task.aiScheduled && (
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
                            <Brain className="w-3 h-3 inline mr-1" />
                            AI Optimized
                          </span>
                        )}

                        {/* Due Date */}
                        {task.dueDate && (
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700">
                            <Calendar className="w-3 h-3 inline mr-1" />
                            Due {task.dueDate.toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      {/* Tags */}
                      {task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {task.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 text-xs bg-neutral-100 text-neutral-600 rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* AI Optimization Info */}
                      {task.optimalTime && task.status !== 'completed' && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <Brain className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-900">AI Recommendation</span>
                          </div>
                          <p className="text-sm text-blue-700">
                            Optimal time: <strong>{task.optimalTime}</strong>
                          </p>
                        </div>
                      )}

                      {/* Assignee */}
                      {task.assignee && (
                        <div className="flex items-center space-x-2 mt-2 text-sm text-neutral-600">
                          <User className="w-4 h-4" />
                          <span>Assigned to {task.assignee}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredTasks.length === 0 && (
              <div className="text-center py-12 text-neutral-500">
                <CheckSquare className="w-12 h-12 mx-auto mb-4 text-neutral-300" />
                <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
                <p className="text-sm">
                  {searchQuery ? 
                    `No tasks match "${searchQuery}"` : 
                    filter === 'all' ? 
                      'You\'re all caught up!' : 
                      `No ${filter.replace('-', ' ')} tasks`
                  }
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TasksPage;