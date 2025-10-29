// Onboarding Page - Multi-step setup process
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Briefcase, 
  Users, 
  GraduationCap, 
  User,
  Clock,
  Smartphone,
  Hash,
  Camera,
  Play,
  MessageCircle,
  Bell,
  Volume2,
  Phone,
  Settings
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import ProgressBar from '../components/shared/ProgressBar';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { user, completeOnboarding } = useAuthStore();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    role: '',
    workHours: { start: '09:00', end: '18:00' },
    distractionApps: [] as string[],
    notificationPreference: 'notify' as 'vibrate' | 'notify' | 'sound' | 'ring' | 'custom',
  });

  const totalSteps = 5;

  const roles = [
    { id: 'founder', label: 'Founder', icon: Briefcase, description: 'Building and leading a startup' },
    { id: 'executive', label: 'Executive', icon: Users, description: 'Managing teams and operations' },
    { id: 'student', label: 'Student Entrepreneur', icon: GraduationCap, description: 'Studying while building projects' },
    { id: 'freelancer', label: 'Freelancer', icon: User, description: 'Independent professional' },
  ];

  const distractionApps = [
    { id: 'twitter', label: 'Twitter', icon: Hash },
    { id: 'instagram', label: 'Instagram', icon: Camera },
    { id: 'youtube', label: 'YouTube', icon: Play },
    { id: 'reddit', label: 'Reddit', icon: MessageCircle },
    { id: 'facebook', label: 'Facebook', icon: Users },
    { id: 'tiktok', label: 'TikTok', icon: Smartphone },
  ];

  const notificationTypes = [
    { id: 'vibrate', label: 'Vibrate Only', icon: Phone, description: 'Silent vibration notifications' },
    { id: 'notify', label: 'Push Notifications', icon: Bell, description: 'Standard notification alerts' },
    { id: 'sound', label: 'Sound Alerts', icon: Volume2, description: 'Audio notification sounds' },
    { id: 'custom', label: 'Custom Settings', icon: Settings, description: 'Personalized notification setup' },
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    await completeOnboarding({
      role: formData.role as any,
      workHours: formData.workHours,
      distractionApps: formData.distractionApps,
      notificationPreference: formData.notificationPreference as any,
    });
    navigate('/dashboard');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1: return formData.role !== '';
      case 2: return formData.workHours.start && formData.workHours.end;
      case 3: return true; // Apps selection is optional
      case 4: return true; // Notification preference has a default value, so it's always valid
      case 5: return true; // Confirmation step
      default: return false;
    }
  };

  const handleRoleSelect = (roleId: string) => {
    setFormData(prev => ({ ...prev, role: roleId }));
  };

  const handleAppToggle = (appId: string) => {
    setFormData(prev => ({
      ...prev,
      distractionApps: prev.distractionApps.includes(appId)
        ? prev.distractionApps.filter(id => id !== appId)
        : [...prev.distractionApps, appId]
    }));
  };

  const handleNotificationSelect = (notificationId: string) => {
    setFormData(prev => ({ ...prev, notificationPreference: notificationId as any }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">What best describes your role?</h2>
              <p className="text-neutral-600">This helps us personalize your experience</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className={`p-6 rounded-xl border-2 transition-all text-left hover:shadow-lg ${
                    formData.role === role.id
                      ? 'border-black bg-white shadow-md'
                      : 'border-neutral-200 hover:border-neutral-300 bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      formData.role === role.id ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      <role.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-lg mb-1 ${formData.role === role.id ? 'text-black' : 'text-neutral-900'}`}>
                        {role.label}
                      </h3>
                      <p className="text-neutral-600 text-sm">{role.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">What's your typical workday?</h2>
              <p className="text-neutral-600">When do you usually start and end your work?</p>
            </div>
            
            <div className="max-w-md mx-auto space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  value={formData.workHours.start}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    workHours: { ...prev.workHours, start: e.target.value }
                  }))}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  End Time
                </label>
                <input
                  type="time"
                  value={formData.workHours.end}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    workHours: { ...prev.workHours, end: e.target.value }
                  }))}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div className="bg-primary-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 text-primary-700">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">Your work schedule</span>
                </div>
                <p className="text-primary-600 mt-1">
                  {formData.workHours.start} - {formData.workHours.end}
                </p>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Which apps hinder your focus?</h2>
              <p className="text-neutral-600">Select the platforms that distract you most (optional)</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              {distractionApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => handleAppToggle(app.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.distractionApps.includes(app.id)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className={`p-3 rounded-lg ${
                      formData.distractionApps.includes(app.id) 
                        ? 'bg-primary-100 text-primary-600' 
                        : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      <app.icon className="w-6 h-6" />
                    </div>
                    <span className="font-medium">{app.label}</span>
                    {formData.distractionApps.includes(app.id) && (
                      <Check className="w-5 h-5 text-primary-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>
            
            {formData.distractionApps.length > 0 && (
              <div className="bg-warning-50 p-4 rounded-lg">
                <p className="text-warning-700 font-medium">
                  Selected {formData.distractionApps.length} apps for distraction blocking
                </p>
              </div>
            )}
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">How should your Chief of Staff contact you?</h2>
              <p className="text-neutral-600">Choose your preferred notification style</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              {notificationTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleNotificationSelect(type.id)}
                  className={`p-6 rounded-xl border-2 transition-all text-left hover:shadow-lg ${
                    formData.notificationPreference === type.id
                      ? 'border-black bg-white shadow-md'
                      : 'border-neutral-200 hover:border-neutral-300 bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      formData.notificationPreference === type.id 
                        ? 'bg-black text-white' 
                        : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      <type.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-lg mb-1 ${formData.notificationPreference === type.id ? 'text-black' : 'text-neutral-900'}`}>
                        {type.label}
                      </h3>
                      <p className="text-neutral-600 text-sm">{type.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            key="step5"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6 text-center"
          >
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">
                Are you ready to hire your personal Chief of Staff?
              </h2>
              <p className="text-neutral-600 text-lg">
                Your productivity assistant is ready to optimize your schedule, energy, and focus.
              </p>
            </div>
            
            <div className="max-w-md mx-auto bg-neutral-50 rounded-xl p-6 text-left">
              <h3 className="font-semibold mb-4">Your Setup Summary:</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Role:</span>
                  <span className="font-medium capitalize">{formData.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Work Hours:</span>
                  <span className="font-medium">{formData.workHours.start} - {formData.workHours.end}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Distraction Apps:</span>
                  <span className="font-medium">{formData.distractionApps.length} selected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Notifications:</span>
                  <span className="font-medium capitalize">{formData.notificationPreference}</span>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <motion.header 
        className="p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg"></div>
              <span className="text-xl font-bold gradient-text">FocusWise</span>
            </div>
            <div className="text-sm text-neutral-500">
              Welcome, {user?.name}
            </div>
          </div>
          
          <ProgressBar 
            currentStep={currentStep} 
            totalSteps={totalSteps}
            label="Setup Progress"
          />
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>

          {/* Navigation */}
          <motion.div 
            className="flex justify-between items-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`btn-ghost flex items-center space-x-2 ${
                currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`btn-primary flex items-center space-x-2 ${
                !isStepValid() ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <span>{currentStep === totalSteps ? 'Complete Setup' : 'Continue'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
