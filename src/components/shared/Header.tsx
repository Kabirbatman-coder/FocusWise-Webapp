// Header Component - Enhanced with smooth animations and micro-interactions
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, LogOut, User, Home, Calendar, CheckSquare, BarChart3, Zap, Mail, Plane, Target, Brain } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useState } from 'react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();
  const [emailAutomationActive, setEmailAutomationActive] = useState(false);
  const [meetTravelActive, setMeetTravelActive] = useState(false);
  const [showEmailNotification, setShowEmailNotification] = useState(false);
  const [showMeetTravelNotification, setShowMeetTravelNotification] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/tasks', label: 'Tasks', icon: CheckSquare },
    { path: '/calendar', label: 'Calendar', icon: Calendar },
    { path: '/energy-calibration', label: 'Energy Check-in', icon: Zap },
    { path: '/energy-optimization', label: 'Energy Results', icon: Target },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const handleEmailAutomation = () => {
    setEmailAutomationActive(!emailAutomationActive);
    setShowEmailNotification(true);
    setTimeout(() => setShowEmailNotification(false), 3000);
  };

  const handleMeetTravel = () => {
    setMeetTravelActive(!meetTravelActive);
    setShowMeetTravelNotification(true);
    setTimeout(() => setShowMeetTravelNotification(false), 3000);
  };

  return (
    <motion.header 
      className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-sm bg-white/90"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className="w-8 h-8 bg-black rounded-lg flex items-center justify-center relative overflow-hidden"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.3)"
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Brain className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              />
            </motion.div>
            <h1 className="text-xl font-bold text-black">FocusWise</h1>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative group ${
                      isActive 
                        ? 'text-black bg-gray-100' 
                        : 'text-gray-600 hover:text-black hover:bg-gray-50'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <item.icon className="w-4 h-4" />
                    </motion.div>
                    <span className="relative">
                      {item.label}
                      {isActive && (
                        <motion.div
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-black rounded-full"
                          layoutId="activeTab"
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </span>
                    
                    {/* Hover Effect */}
                    <motion.div
                      className="absolute inset-0 bg-black/5 rounded-lg opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Automation Controls */}
            <div className="hidden md:flex items-center space-x-2">
              <motion.button
                onClick={handleEmailAutomation}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all relative overflow-hidden ${
                  emailAutomationActive 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  animate={emailAutomationActive ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <Mail className="w-4 h-4" />
                </motion.div>
                <span>Email Sorting</span>
                {emailAutomationActive && (
                  <motion.div
                    className="absolute inset-0 bg-green-500/10"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.button>

              <motion.button
                onClick={handleMeetTravel}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all relative overflow-hidden ${
                  meetTravelActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  animate={meetTravelActive ? { y: [-2, 2, -2] } : {}}
                  transition={{ duration: 1, repeat: meetTravelActive ? Infinity : 0 }}
                >
                  <Plane className="w-4 h-4" />
                </motion.div>
                <span>Meet & Travel</span>
                {meetTravelActive && (
                  <motion.div
                    className="absolute inset-0 bg-blue-500/10"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.button>
            </div>

            {/* Notifications */}
            <motion.button 
              className="p-2 text-gray-600 hover:text-black rounded-lg hover:bg-gray-100 transition-colors relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Bell className="w-5 h-5" />
              <motion.div 
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>

            {/* User Menu */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div 
                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center relative overflow-hidden"
                whileHover={{ 
                  boxShadow: "0 5px 15px -3px rgba(0, 0, 0, 0.2)"
                }}
                transition={{ duration: 0.3 }}
              >
                <User className="w-4 h-4 text-gray-600" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
                />
              </motion.div>
              <motion.button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors relative overflow-hidden group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="absolute inset-0 bg-red-100 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <LogOut className="w-5 h-5 relative z-10" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Notification Popups */}
      <AnimatePresence>
        {showEmailNotification && (
          <motion.div
            className="fixed top-20 right-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
          >
            <div className="flex items-center space-x-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: 2 }}
              >
                <Mail className="w-4 h-4" />
              </motion.div>
              <span className="text-sm font-medium">
                {emailAutomationActive ? 'Email sorting activated!' : 'Email sorting deactivated!'}
              </span>
            </div>
          </motion.div>
        )}

        {showMeetTravelNotification && (
          <motion.div
            className="fixed top-20 right-6 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg z-50"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
          >
            <div className="flex items-center space-x-2">
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 1, repeat: 2 }}
              >
                <Plane className="w-4 h-4" />
              </motion.div>
              <span className="text-sm font-medium">
                {meetTravelActive ? 'Meet & Travel Booking Activated!' : 'Meet & Travel Booking Deactivated!'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;