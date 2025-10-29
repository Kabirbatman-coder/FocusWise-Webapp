// API client for FocusWise (simulated)
import type { 
  User, 
  Task, 
  Meeting, 
  EnergyReading, 
  Email
} from './mockData';
import {
  mockUser,
  mockTasks,
  mockMeetings,
  mockEnergyReadings,
  mockEmails,
  mockProductivityMetrics
} from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth endpoints
  auth: {
    login: async (_email: string, _password: string): Promise<User> => {
      await delay(800);
      // Simulate login - any email/password works for demo
      return mockUser;
    },

    signup: async (name: string, email: string, _password: string): Promise<User> => {
      await delay(1000);
      return {
        ...mockUser,
        id: `user-${Date.now()}`,
        name,
        email,
        onboardingCompleted: false,
        energyCalibrationCompleted: false,
      };
    },

    updateProfile: async (updates: Partial<User>): Promise<User> => {
      await delay(500);
      return { ...mockUser, ...updates };
    },
  },

  // Tasks endpoints
  tasks: {
    getAll: async (): Promise<Task[]> => {
      await delay(300);
      return mockTasks;
    },

    create: async (taskData: Omit<Task, 'id'>): Promise<Task> => {
      await delay(400);
      return {
        ...taskData,
        id: `task-${Date.now()}`,
      };
    },

    update: async (id: string, updates: Partial<Task>): Promise<Task> => {
      await delay(300);
      const existingTask = mockTasks.find(t => t.id === id) || mockTasks[0];
      return { ...existingTask, ...updates };
    },

    delete: async (_id: string): Promise<void> => {
      await delay(200);
      // Simulate deletion
    },
  },

  // Meetings endpoints
  meetings: {
    getAll: async (): Promise<Meeting[]> => {
      await delay(300);
      return mockMeetings;
    },

    create: async (meetingData: Omit<Meeting, 'id'>): Promise<Meeting> => {
      await delay(500);
      return {
        ...meetingData,
        id: `meeting-${Date.now()}`,
      };
    },

    update: async (id: string, updates: Partial<Meeting>): Promise<Meeting> => {
      await delay(300);
      const existingMeeting = mockMeetings.find(m => m.id === id) || mockMeetings[0];
      return { ...existingMeeting, ...updates };
    },
  },

  // Energy endpoints
  energy: {
    getReadings: async (startDate?: Date, endDate?: Date): Promise<EnergyReading[]> => {
      await delay(200);
      let readings = mockEnergyReadings;
      
      if (startDate && endDate) {
        readings = readings.filter(r => 
          r.timestamp >= startDate && r.timestamp <= endDate
        );
      }
      
      return readings;
    },

    addReading: async (level: number, notes?: string): Promise<EnergyReading> => {
      await delay(300);
      return {
        id: `reading-${Date.now()}`,
        timestamp: new Date(),
        level,
        notes,
      };
    },

    getInsights: async (): Promise<any[]> => {
      await delay(400);
      return [
        {
          type: 'peak',
          message: 'Your peak energy consistently occurs between 9 AM - 12 PM.',
          timeRange: '9:00 AM - 12:00 PM',
        },
        {
          type: 'improvement',
          message: 'Your overall energy levels have improved by 8% compared to last week.',
          timeRange: 'This week',
        },
      ];
    },
  },

  // Email endpoints (simulated Serif.ai integration)
  emails: {
    getAll: async (): Promise<Email[]> => {
      await delay(600);
      return mockEmails;
    },

    categorize: async (): Promise<{ success: boolean; processed: number }> => {
      await delay(2000); // Simulate AI processing time
      return { success: true, processed: mockEmails.length };
    },

    markAsRead: async (_id: string): Promise<void> => {
      await delay(100);
      // Simulate marking as read
    },
  },

  // Analytics endpoints
  analytics: {
    getProductivityMetrics: async (): Promise<typeof mockProductivityMetrics> => {
      await delay(400);
      return mockProductivityMetrics;
    },

    getWeeklyReport: async (): Promise<any> => {
      await delay(500);
      return {
        weekRange: 'Oct 21 - Oct 27, 2025',
        totalFocusHours: 28.5,
        tasksCompleted: 23,
        energyUtilization: 82,
        topPerformanceDay: 'Wednesday',
        improvementAreas: ['Afternoon energy management', 'Task prioritization'],
      };
    },
  },

  // Chief of Staff (COS) simulation
  cos: {
    scheduleTask: async (_taskTitle: string, _duration: number): Promise<{ success: boolean; scheduledTime: string }> => {
      await delay(1500);
      const scheduledTime = new Date();
      scheduledTime.setHours(scheduledTime.getHours() + 1);
      
      return {
        success: true,
        scheduledTime: scheduledTime.toLocaleTimeString(),
      };
    },

    bookMeeting: async (_title: string, _duration: number, _attendees: string[]): Promise<{ success: boolean; meetingId: string }> => {
      await delay(2000);
      return {
        success: true,
        meetingId: `meeting-${Date.now()}`,
      };
    },

    blockDistractions: async (_duration: number): Promise<{ success: boolean; blocked: string[] }> => {
      await delay(800);
      return {
        success: true,
        blocked: ['Twitter', 'Instagram', 'YouTube', 'Reddit'],
      };
    },

    sortEmails: async (): Promise<{ success: boolean; categories: Record<string, number> }> => {
      await delay(3000); // Simulate AI processing
      return {
        success: true,
        categories: {
          investor: 3,
          team: 8,
          updates: 12,
          other: 4,
        },
      };
    },
  },
};

export default api;
