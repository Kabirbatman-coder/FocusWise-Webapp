// Calendar page with smart scheduling integration
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  Users,
  Zap,
  Brain,
  MapPin,
  Video
} from 'lucide-react';
import Header from '../components/shared/Header';
import { useEnergy } from '../hooks/useEnergy';

interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'focus' | 'task' | 'break';
  energyMatch: 'high' | 'medium' | 'low';
  attendees?: string[];
  location?: string;
  isVirtual?: boolean;
}

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const { peakEnergyTimes } = useEnergy();

  // Mock events with energy optimization
  useEffect(() => {
    const mockEvents: CalendarEvent[] = [
      {
        id: '1',
        title: 'Investor Pitch Preparation',
        description: 'AI-scheduled during peak energy hours',
        start: new Date(2025, 9, 29, 9, 0),
        end: new Date(2025, 9, 29, 12, 0),
        type: 'focus',
        energyMatch: 'high',
      },
      {
        id: '2', 
        title: 'Team Standup',
        start: new Date(2025, 9, 29, 14, 0),
        end: new Date(2025, 9, 29, 14, 30),
        type: 'meeting',
        energyMatch: 'medium',
        attendees: ['Sarah', 'Mike', 'Alex'],
        isVirtual: true,
      },
      {
        id: '3',
        title: 'Product Roadmap Review',
        description: 'COS scheduled this during your high-energy window',
        start: new Date(2025, 9, 30, 10, 0),
        end: new Date(2025, 9, 30, 12, 0),
        type: 'focus',
        energyMatch: 'high',
      },
      {
        id: '4',
        title: 'Investor Meeting',
        description: 'Optimally scheduled for mid-morning peak performance',
        start: new Date(2025, 10, 2, 10, 0),
        end: new Date(2025, 10, 2, 11, 0),
        type: 'meeting',
        energyMatch: 'high',
        attendees: ['Venture Capital Partners'],
        location: 'Conference Room A',
      },
      {
        id: '5',
        title: 'Administrative Tasks',
        description: 'AI placed during low-energy period',
        start: new Date(2025, 9, 29, 16, 0),
        end: new Date(2025, 9, 29, 17, 0),
        type: 'task',
        energyMatch: 'low',
      }
    ];
    
    setEvents(mockEvents);
  }, []);

  const getEnergyColor = (match: string) => {
    switch (match) {
      case 'high': return 'bg-green-100 border-green-500 text-green-800';
      case 'medium': return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'low': return 'bg-neutral-100 border-neutral-400 text-neutral-600';
      default: return 'bg-neutral-100 border-neutral-400 text-neutral-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meeting': return Users;
      case 'focus': return Zap;
      case 'task': return Clock;
      default: return CalendarIcon;
    }
  };

  const getDayEvents = (date: Date) => {
    return events.filter(event => 
      event.start.toDateString() === date.toDateString()
    ).sort((a, b) => a.start.getTime() - b.start.getTime());
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const todayEvents = getDayEvents(selectedDate);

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
                Smart Calendar 📅
              </h1>
              <p className="text-neutral-600">
                AI-optimized scheduling based on your energy patterns
              </p>
            </div>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Event</span>
            </button>
          </div>
        </motion.div>

        {/* AI Optimization Banner */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Brain className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900 mb-1">
                  🧠 AI Calendar Optimization Active
                </h3>
                <p className="text-blue-700 text-sm">
                  Your events are automatically scheduled during optimal energy windows. 
                  Peak performance time: <strong>{peakEnergyTimes[0]?.time} - {peakEnergyTimes[1]?.time}</strong>
                </p>
              </div>
              <div className="text-blue-600">
                <div className="text-lg font-bold">{peakEnergyTimes[0]?.energy}/10</div>
                <div className="text-xs">Energy Score</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar View */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
                    className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
                    className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Mini Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-neutral-500 py-2">
                    {day}
                  </div>
                ))}
                
                {/* Calendar days */}
                {Array.from({ length: 35 }, (_, i) => {
                  const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i - 6);
                  const hasEvents = getDayEvents(date).length > 0;
                  const isToday = date.toDateString() === new Date().toDateString();
                  const isSelected = date.toDateString() === selectedDate.toDateString();
                  
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedDate(date)}
                      className={`
                        relative p-2 text-sm rounded-lg transition-colors
                        ${isSelected ? 'bg-primary-500 text-white' : 
                          isToday ? 'bg-primary-100 text-primary-700 font-semibold' :
                          hasEvents ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' :
                          'hover:bg-neutral-100'
                        }
                        ${date.getMonth() !== currentDate.getMonth() ? 'text-neutral-300' : ''}
                      `}
                    >
                      {date.getDate()}
                      {hasEvents && (
                        <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-primary-500'
                        }`} />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Energy Zones Visualization */}
              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-yellow-50 rounded-lg">
                <h4 className="font-semibold text-neutral-900 mb-3 flex items-center">
                  <Zap className="w-4 h-4 mr-2 text-yellow-600" />
                  Today's Energy Zones
                </h4>
                <div className="grid grid-cols-4 gap-2">
                  <div className="text-center">
                    <div className="w-full h-8 bg-green-200 rounded mb-1"></div>
                    <div className="text-xs font-medium">9-11 AM</div>
                    <div className="text-xs text-neutral-600">Peak (9/10)</div>
                  </div>
                  <div className="text-center">
                    <div className="w-full h-6 bg-yellow-200 rounded mb-1"></div>
                    <div className="text-xs font-medium">2-4 PM</div>
                    <div className="text-xs text-neutral-600">Good (7/10)</div>
                  </div>
                  <div className="text-center">
                    <div className="w-full h-4 bg-orange-200 rounded mb-1"></div>
                    <div className="text-xs font-medium">4-6 PM</div>
                    <div className="text-xs text-neutral-600">Medium (5/10)</div>
                  </div>
                  <div className="text-center">
                    <div className="w-full h-2 bg-neutral-200 rounded mb-1"></div>
                    <div className="text-xs font-medium">6-8 PM</div>
                    <div className="text-xs text-neutral-600">Low (3/10)</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Today's Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">
                {selectedDate.toDateString() === new Date().toDateString() ? 
                  "Today's Schedule" : 
                  selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
                }
              </h3>
              
              {todayEvents.length === 0 ? (
                <div className="text-center py-8 text-neutral-500">
                  <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-neutral-300" />
                  <p>No events scheduled</p>
                  <button className="mt-3 text-primary-600 hover:text-primary-700 text-sm font-medium">
                    + Add Event
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {todayEvents.map((event) => {
                    const Icon = getTypeIcon(event.type);
                    return (
                      <div
                        key={event.id}
                        className={`p-4 rounded-lg border-l-4 ${getEnergyColor(event.energyMatch)}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Icon className="w-4 h-4" />
                            <h4 className="font-semibold text-sm">{event.title}</h4>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Zap className="w-3 h-3" />
                            <span className="text-xs capitalize">{event.energyMatch}</span>
                          </div>
                        </div>
                        
                        <div className="text-xs text-neutral-600 mb-2">
                          {formatTime(event.start)} - {formatTime(event.end)}
                        </div>
                        
                        {event.description && (
                          <p className="text-xs text-neutral-600 mb-2">{event.description}</p>
                        )}
                        
                        {event.attendees && (
                          <div className="flex items-center space-x-1 mb-1">
                            <Users className="w-3 h-3 text-neutral-400" />
                            <span className="text-xs text-neutral-600">{event.attendees.join(', ')}</span>
                          </div>
                        )}
                        
                        {event.location && (
                          <div className="flex items-center space-x-1 mb-1">
                            <MapPin className="w-3 h-3 text-neutral-400" />
                            <span className="text-xs text-neutral-600">{event.location}</span>
                          </div>
                        )}
                        
                        {event.isVirtual && (
                          <div className="flex items-center space-x-1">
                            <Video className="w-3 h-3 text-blue-500" />
                            <span className="text-xs text-blue-600">Video Call</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 card">
              <h4 className="font-semibold mb-3">Quick Actions</h4>
              <div className="space-y-2">
                <button className="w-full text-left p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Brain className="w-4 h-4 text-primary-600" />
                    <div>
                      <div className="font-medium text-primary-900 text-sm">Optimize Schedule</div>
                      <div className="text-xs text-primary-600">Reorganize based on energy</div>
                    </div>
                  </div>
                </button>
                
                <button className="w-full text-left p-3 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Zap className="w-4 h-4 text-green-600" />
                    <div>
                      <div className="font-medium text-green-900 text-sm">Block Focus Time</div>
                      <div className="text-xs text-green-600">Reserve peak energy hours</div>
                    </div>
                  </div>
                </button>
                
                <button className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Users className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-blue-900 text-sm">Smart Meeting</div>
                      <div className="text-xs text-blue-600">Find optimal meeting time</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;