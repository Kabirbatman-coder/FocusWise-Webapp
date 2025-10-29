// Main App Component - Enhanced with smooth scrolling and page transitions
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { AnimatePresence, motion } from 'framer-motion';
import SmoothScroll from './components/animations/SmoothScroll';

// Pages
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import OnboardingPage from './pages/OnboardingPage';
import EnergyCalibrationPage from './pages/EnergyCalibrationPage';
import EnergyOptimizationPage from './pages/EnergyOptimizationPage';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import CalendarPage from './pages/CalendarPage';
import AnalyticsPage from './pages/AnalyticsPage';

// Components
import Layout from './components/shared/Layout';

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02
  }
};

const pageTransition = {
  type: 'tween' as const,
  ease: 'easeInOut' as const,
  duration: 0.4
};

// Animated Route Component
const AnimatedRoute = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  
  return (
    <motion.div
      key={location.pathname}
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="w-full"
    >
      {children}
    </motion.div>
  );
};

function App() {
  const { isAuthenticated, user } = useAuthStore();

  // Protected route wrapper
  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!isAuthenticated) {
      return <Navigate to="/" replace />;
    }
    return <>{children}</>;
  };

  // Onboarding flow logic
  const getNextOnboardingStep = () => {
    if (!user) return '/';
    
    if (!user.onboardingCompleted) {
      return '/onboarding';
    }
    
    return '/dashboard'; // Redirect to dashboard after onboarding
  };

  return (
    <SmoothScroll>
      <Router>
        <div className="min-h-screen bg-white font-sans antialiased">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
            <Routes>
              {/* Public routes */}
              <Route 
                path="/" 
                element={
                  isAuthenticated ? (
                    <Navigate to={getNextOnboardingStep()} replace />
                  ) : (
                    <AnimatedRoute>
                      <LandingPage />
                    </AnimatedRoute>
                  )
                } 
              />
              <Route 
                path="/signup" 
                element={
                  isAuthenticated ? (
                    <Navigate to={getNextOnboardingStep()} replace />
                  ) : (
                    <AnimatedRoute>
                      <SignUpPage />
                    </AnimatedRoute>
                  )
                } 
              />

              {/* Protected routes */}
              <Route 
                path="/onboarding" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <OnboardingPage />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/energy-calibration" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <EnergyCalibrationPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/energy-optimization" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <EnergyOptimizationPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <DashboardPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/tasks" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <TasksPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/calendar" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <CalendarPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/analytics" 
                element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Layout>
                        <AnalyticsPage />
                      </Layout>
                    </AnimatedRoute>
                  </ProtectedRoute>
                } 
              />

              {/* Redirect all other routes */}
              <Route 
                path="*" 
                element={
                  <Navigate to={isAuthenticated ? getNextOnboardingStep() : '/'} replace />
                } 
              />
            </Routes>
          </AnimatePresence>
        </div>
      </Router>
    </SmoothScroll>
  );
}

export default App;