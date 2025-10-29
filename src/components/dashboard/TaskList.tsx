// Task List component - MU20 Competition Priority tasks
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckSquare, 
  Square, 
  Clock, 
  Calendar,
  Flame,
  Trophy,
  Target,
  Plus
} from 'lucide-react';

const TaskList = () => {
  // MU20 Competition Tasks
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Win MU20 Elevator Pitch',
      description: 'Perfect 90-second pitch presentation',
      priority: 'high',
      energyRequirement: 'high',
      estimatedDuration: 120,
      completed: true,
      dueDate: new Date('2025-11-01'),
    },
    {
      id: '2', 
      title: 'Win MU20 Marketing Track',
      description: 'Develop comprehensive marketing strategy',
      priority: 'high',
      energyRequirement: 'high',
      estimatedDuration: 180,
      completed: false,
      dueDate: new Date('2025-11-02'),
    },
    {
      id: '3',
      title: 'Win MU20 Finance Track', 
      description: 'Financial projections and budget planning',
      priority: 'high',
      energyRequirement: 'medium',
      estimatedDuration: 160,
      completed: false,
      dueDate: new Date('2025-11-02'),
    },
    {
      id: '4',
      title: 'Win MU20 Product Development Track',
      description: 'Product roadmap and technical architecture',
      priority: 'high', 
      energyRequirement: 'high',
      estimatedDuration: 200,
      completed: false,
      dueDate: new Date('2025-11-03'),
    }
  ]);

  const handleToggleTask = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <Flame className="w-3 h-3 text-red-500" />;
      default: return <Target className="w-3 h-3 text-blue-500" />;
    }
  };

  const getEnergyColor = (energyRequirement: string) => {
    switch (energyRequirement) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <motion.div 
      className="w-full flex flex-col cursor-pointer"
      style={{
        height: window.innerWidth >= 1024 ? '360px' : 'auto', // Responsive height
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E5E5',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        padding: '20px',
        overflow: 'hidden'
      }}
      whileHover={{ 
        scale: 1.02,
        y: -5,
        boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)",
        borderColor: "#000"
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#000', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy className="w-4 h-4 text-yellow-600" />
            <span>🏆 Priority Tasks</span>
          </h3>
          <p style={{ fontSize: '12px', color: '#666666', marginTop: '4px' }}>
            {completedTasks} of {totalTasks} completed today
          </p>
        </div>
        <div 
          className="text-center"
          style={{
            backgroundColor: '#F8F9FA',
            padding: '8px 12px',
            borderRadius: '8px'
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#000' }}>
            {Math.round((completedTasks / totalTasks) * 100)}%
          </div>
          <p style={{ fontSize: '10px', color: '#666666' }}>Progress</p>
        </div>
      </div>

      {/* Scrollable Task List Area */}
      <div 
        className="flex-1 overflow-y-auto"
        style={{ 
          maxHeight: window.innerWidth >= 1024 ? 'calc(360px - 120px)' : 'none', // Responsive max height
          gap: '12px',
          display: 'flex',
          flexDirection: 'column',
          marginBottom: '12px'
        }}
      >
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            className={`cursor-pointer transition-all hover:shadow-sm ${
              task.completed
                ? 'bg-gray-50 opacity-70'
                : 'bg-white hover:border-blue-300 hover:bg-blue-50/30'
            }`}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #F0F0F0'
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => handleToggleTask(task.id)}
            whileHover={{ y: -1 }}
          >
            <div className="flex items-start" style={{ gap: '8px' }}>
              <button className="mt-0.5">
                {task.completed ? (
                  <CheckSquare className="w-4 h-4 text-green-600" />
                ) : (
                  <Square className="w-4 h-4 text-gray-400 hover:text-blue-500 transition-colors" />
                )}
              </button>
              
              <div className="flex-1" style={{ minWidth: 0 }}>
                {/* Single-line title with ellipsis */}
                <div className="flex items-center" style={{ gap: '4px', marginBottom: '4px' }}>
                  {getPriorityIcon(task.priority)}
                  <h4 
                    className={`font-medium ${
                      task.completed ? 'line-through text-gray-500' : 'text-black'
                    }`}
                    style={{
                      fontSize: '14px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      flex: 1
                    }}
                  >
                    {task.title}
                  </h4>
                </div>
                
                {/* Subtitle on second line */}
                <p 
                  className={`${
                    task.completed ? 'text-gray-400' : 'text-gray-600'
                  }`}
                  style={{
                    fontSize: '12px',
                    marginBottom: '8px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {task.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center" style={{ gap: '8px' }}>
                    <span 
                      className={`rounded-full font-medium ${
                        getEnergyColor(task.energyRequirement)
                      }`}
                      style={{
                        fontSize: '10px',
                        padding: '2px 6px'
                      }}
                    >
                      {task.energyRequirement} energy
                    </span>
                    
                    <div className="flex items-center text-gray-500" style={{ gap: '2px' }}>
                      <Clock className="w-3 h-3" />
                      <span style={{ fontSize: '10px' }}>{task.estimatedDuration}m</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-gray-500" style={{ gap: '2px' }}>
                    <Calendar className="w-3 h-3" />
                    <span style={{ fontSize: '10px' }}>
                      Nov {task.dueDate.getDate()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Task Button - Anchored at bottom */}
      <motion.button
        className="w-full border border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-blue-600 hover:border-blue-300 transition-colors font-medium"
        style={{
          padding: '12px',
          fontSize: '12px',
          marginTop: 'auto' // Anchor at bottom
        }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        + Add new task
      </motion.button>
    </motion.div>
  );
};

export default TaskList;