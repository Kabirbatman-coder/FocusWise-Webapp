// Chief of Staff popup interface - Cal.com inspired
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Calendar, 
  Mail, 
  Shield, 
  Clock,
  CheckCircle,
  Loader2,
  Brain,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react';
import { api } from '../../api/client';
import { useEnergy } from '../../hooks/useEnergy';

interface COSPopupProps {
  onClose: () => void;
}

const COSPopup = ({ onClose }: COSPopupProps) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'assistant' as const,
      content: "Hi! I'm your personal Chief of Staff. I can analyze your energy patterns, schedule tasks optimally, and manage your entire productivity workflow. Try saying something like: 'I need to finish my investor pitch by tomorrow, schedule 3 hours of deep work'",
      timestamp: new Date(),
    }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const { dailyEnergyData, peakEnergyTimes } = useEnergy();

  // Proactive suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 1) {
        const proactiveMessage = {
          id: 'proactive-1',
          type: 'assistant' as const,
          content: `💡 I noticed your peak energy is at ${peakEnergyTimes[0]?.time}. Would you like me to schedule your most important tasks during this high-energy window?`,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, proactiveMessage]);
      }
    }, 10000); // After 10 seconds

    return () => clearTimeout(timer);
  }, [peakEnergyTimes]);

  const quickActions = [
    {
      id: 'schedule',
      label: 'Smart Schedule',
      icon: Brain,
      description: 'AI-optimized task scheduling',
      prompt: 'I need to finish my investor pitch by tomorrow, schedule 3 hours of deep work'
    },
    {
      id: 'optimize',
      label: 'Energy Optimization',
      icon: Target,
      description: 'See productivity results',
      prompt: 'Show me my energy optimization results for this week'
    },
    {
      id: 'meeting',
      label: 'Smart Meeting',
      icon: Calendar,
      description: 'Find optimal meeting time',
      prompt: 'Schedule a 1-hour investor meeting for next week during my peak energy hours'
    },
    {
      id: 'focus',
      label: 'Focus Block',
      icon: Zap,
      description: 'Energy-based focus time',
      prompt: 'Block my highest energy hours tomorrow for deep work on the product roadmap'
    }
  ];

  const handleQuickAction = async (action: typeof quickActions[0]) => {
    setMessage(action.prompt);
    await handleSendMessage(action.prompt);
  };

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || message;
    if (!textToSend.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      type: 'user' as const,
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsProcessing(true);

    // Show thinking process for complex requests
    if (textToSend.toLowerCase().includes('schedule') || textToSend.toLowerCase().includes('optimize')) {
      setIsThinking(true);
      
      const thinkingMessage = {
        id: `thinking-${Date.now()}`,
        type: 'assistant' as const,
        content: "🧠 Analyzing your request...\n\n⚡ Checking your energy patterns...\n📅 Scanning your calendar for conflicts...\n🎯 Finding optimal time slots...",
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, thinkingMessage]);
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsThinking(false);
    }

    try {
      let response = '';
      let delay = 1500;

      // Enhanced natural language processing simulation
      if (textToSend.toLowerCase().includes('investor pitch') || textToSend.toLowerCase().includes('pitch deck')) {
        response = `🎯 **Task Scheduled: Investor Pitch Preparation**

**Analysis Complete:**
• Your peak energy: ${peakEnergyTimes[0]?.time} - ${peakEnergyTimes[1]?.time} (${peakEnergyTimes[0]?.energy}/10 energy level)
• Available tomorrow: 9:00 AM - 12:00 PM (3 hours)
• Task complexity: HIGH → Requires peak cognitive performance

**✅ Scheduled:**
• **Tomorrow 9:00 AM - 12:00 PM** (3 hours deep work)
• **Task:** Finish investor pitch deck
• **Energy Match:** Perfect! Your highest energy window
• **Distraction shield:** Activated automatically
• **Buffer time:** 30min added before your 2 PM meeting

**💡 Pro tip:** I've blocked social media and set your phone to Do Not Disturb during this session. Your pitch will be ready for that investor meeting!`;
        delay = 3000;
        
      } else if (textToSend.toLowerCase().includes('optimize') && textToSend.toLowerCase().includes('schedule')) {
        response = `🚀 **Schedule Optimization Complete**

**Today's Energy Analysis:**
• **Peak Energy:** ${peakEnergyTimes[0]?.time} (${peakEnergyTimes[0]?.energy}/10) - Best for deep work
• **Medium Energy:** 2:00 PM - 4:00 PM (6/10) - Good for meetings
• **Low Energy:** 4:00 PM - 6:00 PM (4/10) - Admin tasks only

**✅ Optimized Schedule:**
• **9:00 AM - 11:00 AM:** Product roadmap (moved to peak energy)
• **11:00 AM - 12:00 PM:** Team standup (collaborative work)
• **2:00 PM - 3:00 PM:** Investor calls (medium energy, perfect for presentations)
• **4:00 PM - 5:00 PM:** Email review & admin (low energy tasks)

**📈 Expected improvement:** 34% increase in productivity based on your energy patterns!`;
        delay = 3500;
        
      } else if (textToSend.toLowerCase().includes('meeting') && textToSend.toLowerCase().includes('investor')) {
        response = `📅 **Smart Meeting Scheduled**

**Optimal Time Found:**
• **Wednesday 10:00 AM - 11:00 AM**
• **Your energy level:** 8.5/10 (Peak performance zone)
• **Reasoning:** Mid-week timing when you're sharpest

**✅ Meeting Details:**
• **Type:** Investor presentation
• **Duration:** 1 hour (with 15min buffer)
• **Prep time:** 30min scheduled beforehand (9:30 AM)
• **Location:** Your office (optimal environment)

**🎯 Pre-meeting optimization:**
• Coffee break: 9:15 AM (caffeine peak timing)
• Pitch deck review: 9:30 AM
• 5min meditation: 9:55 AM (calm confidence)

**💪 You'll be at 100% capacity for this important meeting!**`;
        delay = 3000;
        
      } else if (textToSend.toLowerCase().includes('focus') || textToSend.toLowerCase().includes('deep work')) {
        response = `🛡️ **Focus Mode: ACTIVATED**

**Tomorrow's Peak Energy Block Reserved:**
• **Time:** ${peakEnergyTimes[0]?.time} - 12:00 PM
• **Duration:** 3 hours of uninterrupted deep work
• **Task:** Product roadmap development

**🔒 Distraction Shield Enabled:**
• Social media: BLOCKED
• Non-urgent notifications: SILENCED  
• Phone: Do Not Disturb mode
• Slack: Away status with auto-reply

**🧠 Cognitive Enhancement:**
• Room temperature optimized (68°F)
• Ambient lighting adjusted
• Background music: Focus playlist ready
• Hydration reminder: Every 45 minutes

**🎯 Predicted output:** 3x normal productivity during this high-energy window!`;
        delay = 2500;
        
      } else if (textToSend.toLowerCase().includes('email') || textToSend.toLowerCase().includes('sort')) {
        const result = await api.cos.sortEmails();
        response = `📧 **Inbox Intelligence: Complete**

**AI Categorization Results:**
• **🔥 High Priority:** ${result.categories.investor} investor emails (action needed)
• **👥 Team Updates:** ${result.categories.team} messages (review by 5 PM)
• **📰 Industry News:** ${result.categories.updates} newsletters (weekend reading)
• **📝 Other:** ${result.categories.other} misc emails (low priority)

**⚡ Smart Actions Taken:**
• Urgent emails moved to top
• Meeting invites auto-accepted (based on calendar)
• Newsletters scheduled for Saturday morning
• Spam filtered (12 emails removed)

**🎯 Inbox Zero Strategy:** You now have 3 emails requiring immediate action. Handle them during your 4 PM admin block!`;
        delay = 3000;
        
      } else {
        response = `I'm your AI Chief of Staff! I can help you with:

🧠 **Smart Scheduling:** Natural language requests like "finish my presentation by Friday"
📅 **Energy Optimization:** Schedule based on your peak performance hours  
🎯 **Proactive Management:** Anticipate your needs and handle routine tasks
📧 **Communication:** Sort emails, schedule meetings, send updates

📊 **Pro Tip:** Check out your Energy Calibration page to track patterns and Energy Optimization page to see amazing results!

Try asking me something like:
• "I need to prepare for the board meeting next week, schedule 4 hours"
• "Optimize my Thursday schedule for maximum productivity"
• "Block my peak energy hours for the product launch plan"`;
        delay = 1000;
      }

      // Simulate intelligent processing time
      await new Promise(resolve => setTimeout(resolve, delay));

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: "I'm experiencing a temporary issue. As your Chief of Staff, I'm working to resolve this immediately. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      className="fixed bottom-24 right-6 w-full max-w-2xl lg:max-w-3xl bg-white rounded-lg shadow-xl border border-gray-200 z-40 overflow-hidden"
      style={{
        right: 'clamp(1.5rem, 5vw, 3rem)',
        width: 'clamp(320px, 90vw, 768px)' // Responsive width with min/max constraints
      }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="bg-black text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center relative">
              <Brain className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h3 className="font-semibold">AI Chief of Staff</h3>
              <p className="text-tiny text-white/90">🧠 Analyzing patterns • 🎯 Optimizing schedule</p>
            </div>
          </div>
          
          <div className="text-tiny text-white/80">
            Energy: {peakEnergyTimes[0]?.energy}/10
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                msg.type === 'user'
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-black shadow-sm border border-gray-200'
              }`}
            >
              <div className="text-small whitespace-pre-wrap">{msg.content}</div>
              {msg.type === 'assistant' && (
                <div className="text-tiny text-gray-500 mt-2 flex items-center space-x-1">
                  <Brain className="w-3 h-3" />
                  <span>AI Analysis</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        
        {isProcessing && (
          <motion.div
            className="flex justify-start"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
              <div className="flex items-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-gray-600" />
                <span className="text-small text-gray-600">Thinking...</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick Actions */}
      {messages.length <= 2 && (
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="text-tiny font-medium text-gray-700 mb-3">Quick Actions</div>
          <div className="grid grid-cols-2 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action)}
                className="p-2 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <action.icon className="w-3 h-3 text-gray-600" />
                  <span className="text-tiny font-medium text-black">{action.label}</span>
                </div>
                <div className="text-tiny text-gray-500">{action.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask your Chief of Staff..."
            className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg text-small focus:outline-none focus:ring-2 focus:ring-black focus:border-black placeholder-gray-400"
            disabled={isProcessing}
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isProcessing || !message.trim()}
            className="bg-black text-white p-2 rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default COSPopup;