// Mock data for FocusWise prototype
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'founder' | 'executive' | 'student' | 'freelancer' | 'other';
  workHours: {
    start: string;
    end: string;
  };
  distractionApps: string[];
  notificationPreference: 'vibrate' | 'notify' | 'sound' | 'ring' | 'custom';
  onboardingCompleted: boolean;
  energyCalibrationCompleted: boolean;
}

export interface EnergyReading {
  id: string;
  timestamp: Date;
  level: number; // 0-10
  notes?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  category: 'deep-work' | 'meetings' | 'admin' | 'creative';
  estimatedDuration: number; // minutes
  energyRequirement: 'high' | 'medium' | 'low';
  completed: boolean;
  dueDate?: Date;
  scheduledTime?: Date;
}

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  attendees: string[];
  type: 'investor' | 'team' | 'client' | 'personal';
}

export interface EnergyInsight {
  id: string;
  type: 'peak' | 'dip' | 'pattern' | 'improvement';
  message: string;
  timeRange: string;
  metric?: string;
}

// Mock user data
export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Chen',
  email: 'alex@focuswise.com',
  role: 'founder',
  workHours: {
    start: '09:00',
    end: '18:00',
  },
  distractionApps: ['Twitter', 'Instagram', 'YouTube', 'Reddit'],
  notificationPreference: 'notify',
  onboardingCompleted: true,
  energyCalibrationCompleted: true,
};

// Mock energy readings for the past week
export const mockEnergyReadings: EnergyReading[] = [
  // Day 1
  { id: 'e1', timestamp: new Date('2025-10-21T09:00:00'), level: 7 },
  { id: 'e2', timestamp: new Date('2025-10-21T12:00:00'), level: 8 },
  { id: 'e3', timestamp: new Date('2025-10-21T15:00:00'), level: 6 },
  { id: 'e4', timestamp: new Date('2025-10-21T18:00:00'), level: 4 },
  
  // Day 2
  { id: 'e5', timestamp: new Date('2025-10-22T09:00:00'), level: 6 },
  { id: 'e6', timestamp: new Date('2025-10-22T12:00:00'), level: 9 },
  { id: 'e7', timestamp: new Date('2025-10-22T15:00:00'), level: 7 },
  { id: 'e8', timestamp: new Date('2025-10-22T18:00:00'), level: 5 },
  
  // Day 3
  { id: 'e9', timestamp: new Date('2025-10-23T09:00:00'), level: 8 },
  { id: 'e10', timestamp: new Date('2025-10-23T12:00:00'), level: 8 },
  { id: 'e11', timestamp: new Date('2025-10-23T15:00:00'), level: 5 },
  { id: 'e12', timestamp: new Date('2025-10-23T18:00:00'), level: 3 },
  
  // Day 4
  { id: 'e13', timestamp: new Date('2025-10-24T09:00:00'), level: 7 },
  { id: 'e14', timestamp: new Date('2025-10-24T12:00:00'), level: 9 },
  { id: 'e15', timestamp: new Date('2025-10-24T15:00:00'), level: 8 },
  { id: 'e16', timestamp: new Date('2025-10-24T18:00:00'), level: 6 },
  
  // Day 5
  { id: 'e17', timestamp: new Date('2025-10-25T09:00:00'), level: 6 },
  { id: 'e18', timestamp: new Date('2025-10-25T12:00:00'), level: 7 },
  { id: 'e19', timestamp: new Date('2025-10-25T15:00:00'), level: 9 },
  { id: 'e20', timestamp: new Date('2025-10-25T18:00:00'), level: 7 },
  
  // Day 6
  { id: 'e21', timestamp: new Date('2025-10-26T09:00:00'), level: 8 },
  { id: 'e22', timestamp: new Date('2025-10-26T12:00:00'), level: 8 },
  { id: 'e23', timestamp: new Date('2025-10-26T15:00:00'), level: 6 },
  { id: 'e24', timestamp: new Date('2025-10-26T18:00:00'), level: 4 },
  
  // Day 7
  { id: 'e25', timestamp: new Date('2025-10-27T09:00:00'), level: 9 },
  { id: 'e26', timestamp: new Date('2025-10-27T12:00:00'), level: 9 },
  { id: 'e27', timestamp: new Date('2025-10-27T15:00:00'), level: 7 },
  { id: 'e28', timestamp: new Date('2025-10-27T18:00:00'), level: 5 },
];

// Mock tasks
export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Review Q4 financial projections',
    description: 'Analyze revenue forecasts and budget allocations',
    priority: 'high',
    category: 'deep-work',
    estimatedDuration: 120,
    energyRequirement: 'high',
    completed: false,
    dueDate: new Date('2025-10-30'),
    scheduledTime: new Date('2025-10-29T10:00:00'),
  },
  {
    id: 't2',
    title: 'Team standup meeting',
    description: 'Daily sync with engineering team',
    priority: 'medium',
    category: 'meetings',
    estimatedDuration: 30,
    energyRequirement: 'medium',
    completed: true,
    scheduledTime: new Date('2025-10-28T09:30:00'),
  },
  {
    id: 't3',
    title: 'Product roadmap planning',
    description: 'Define priorities for next quarter',
    priority: 'high',
    category: 'creative',
    estimatedDuration: 180,
    energyRequirement: 'high',
    completed: false,
    dueDate: new Date('2025-11-02'),
  },
  {
    id: 't4',
    title: 'Expense reports review',
    description: 'Approve team expense submissions',
    priority: 'low',
    category: 'admin',
    estimatedDuration: 45,
    energyRequirement: 'low',
    completed: false,
    scheduledTime: new Date('2025-10-29T16:00:00'),
  },
  {
    id: 't5',
    title: 'Investor pitch deck updates',
    description: 'Revise slides based on feedback',
    priority: 'high',
    category: 'creative',
    estimatedDuration: 90,
    energyRequirement: 'high',
    completed: false,
    dueDate: new Date('2025-11-01'),
  },
  {
    id: 't6',
    title: 'Customer feedback analysis',
    description: 'Review and categorize user feedback',
    priority: 'medium',
    category: 'deep-work',
    estimatedDuration: 60,
    energyRequirement: 'medium',
    completed: false,
  },
];

// Mock meetings
export const mockMeetings: Meeting[] = [
  {
    id: 'm1',
    title: 'Series A Pitch - Sequoia Capital',
    description: 'Present our growth metrics and expansion plans',
    startTime: new Date('2025-10-29T14:00:00'),
    endTime: new Date('2025-10-29T15:00:00'),
    attendees: ['investor@sequoia.com', 'partner@sequoia.com'],
    type: 'investor',
  },
  {
    id: 'm2',
    title: 'Weekly Team Retrospective',
    description: 'Review sprint progress and plan improvements',
    startTime: new Date('2025-10-30T16:00:00'),
    endTime: new Date('2025-10-30T17:00:00'),
    attendees: ['team@focuswise.com'],
    type: 'team',
  },
  {
    id: 'm3',
    title: 'Product Demo - Enterprise Client',
    description: 'Showcase new features to potential enterprise customer',
    startTime: new Date('2025-10-31T11:00:00'),
    endTime: new Date('2025-10-31T12:00:00'),
    attendees: ['client@enterprise.com', 'cto@enterprise.com'],
    type: 'client',
  },
  {
    id: 'm4',
    title: 'Quarterly Planning Session',
    description: 'Strategic planning for Q1 2026',
    startTime: new Date('2025-11-01T09:00:00'),
    endTime: new Date('2025-11-01T12:00:00'),
    attendees: ['leadership@focuswise.com'],
    type: 'team',
  },
];

// Mock energy insights
export const mockEnergyInsights: EnergyInsight[] = [
  {
    id: 'i1',
    type: 'peak',
    message: 'Your peak energy consistently occurs between 9 AM - 12 PM. Schedule your most demanding tasks during this window.',
    timeRange: '9:00 AM - 12:00 PM',
    metric: 'Average energy: 8.2/10',
  },
  {
    id: 'i2',
    type: 'dip',
    message: 'Energy typically drops after 3 PM. Consider scheduling lighter tasks or breaks during this time.',
    timeRange: '3:00 PM - 6:00 PM',
    metric: 'Average energy: 5.4/10',
  },
  {
    id: 'i3',
    type: 'improvement',
    message: 'Your overall energy levels have improved by 8% compared to last week. Great progress!',
    timeRange: 'This week',
    metric: '+8% from last week',
  },
  {
    id: 'i4',
    type: 'pattern',
    message: 'You perform best on Tuesdays and Wednesdays. Plan important meetings and deep work for these days.',
    timeRange: 'Weekly pattern',
    metric: 'Peak days: Tue, Wed',
  },
];

// Mock productivity metrics
export const mockProductivityMetrics = {
  tasksCompleted: {
    today: 4,
    thisWeek: 23,
    lastWeek: 21,
    change: '+9.5%',
  },
  focusTime: {
    today: 4.2, // hours
    thisWeek: 28.5,
    lastWeek: 25.1,
    change: '+13.5%',
  },
  energyUtilization: {
    today: 78, // percentage
    thisWeek: 82,
    lastWeek: 76,
    change: '+7.9%',
  },
  distractionsBlocked: {
    today: 12,
    thisWeek: 87,
    lastWeek: 102,
    change: '-14.7%',
  },
};

// Mock quotes for energy calibration
export const mockQuotes = [
  "Focus is the key to achieving extraordinary results. - Cal Newport",
  "The successful warrior is the average person with laser-like focus. - Bruce Lee",
  "Where attention goes, energy flows and results show. - T. Harv Eker",
  "Concentrate all your thoughts upon the work at hand. - Alexander Graham Bell",
  "The art of being wise is knowing what to overlook. - William James",
  "You can do anything, but not everything. - David Allen",
  "Focus is a matter of deciding what things you're not going to do. - John Carmack",
];

// Email mock data for integration simulation
export interface Email {
  id: string;
  from: string;
  subject: string;
  preview: string;
  category: 'investor' | 'team' | 'updates' | 'other';
  timestamp: Date;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

export const mockEmails: Email[] = [
  {
    id: 'email1',
    from: 'sarah@sequoia.com',
    subject: 'Re: Series A Discussion - Next Steps',
    preview: 'Thanks for the comprehensive pitch deck. We\'d like to schedule a follow-up...',
    category: 'investor',
    timestamp: new Date('2025-10-28T08:30:00'),
    isRead: false,
    priority: 'high',
  },
  {
    id: 'email2',
    from: 'team@focuswise.com',
    subject: 'Sprint Review - Week 43 Achievements',
    preview: 'Great progress this week! We successfully deployed the new energy tracking...',
    category: 'team',
    timestamp: new Date('2025-10-28T07:45:00'),
    isRead: true,
    priority: 'medium',
  },
  {
    id: 'email3',
    from: 'newsletter@techcrunch.com',
    subject: 'Daily Crunch: Productivity tools raise $50M in funding',
    preview: 'The latest funding round highlights growing investor interest in workplace...',
    category: 'updates',
    timestamp: new Date('2025-10-28T06:00:00'),
    isRead: false,
    priority: 'low',
  },
];
