import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../ui/Button';
import { List, X } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';

// Brain Logo SVG Component - Properly sized
const BrainLogo = () => (
  <svg 
    width="40" 
    height="40" 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="flex-shrink-0"
    preserveAspectRatio="xMidYMid meet"
  >
    <path 
      d="M50 10C50 10 45 10 40 15C35 20 32 25 32 32C32 32 25 32 22 38C19 44 20 52 25 58C25 58 20 62 20 70C20 78 25 85 35 88C35 88 38 95 50 95C62 95 65 88 65 88C75 85 80 78 80 70C80 62 75 58 75 58C80 52 81 44 78 38C75 32 68 32 68 32C68 25 65 20 60 15C55 10 50 10 50 10Z" 
      stroke="white" 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      fill="none"
    />
    <path 
      d="M50 25V75" 
      stroke="white" 
      strokeWidth="5" 
      strokeLinecap="round"
    />
    <path 
      d="M50 40C50 40 40 45 35 50" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
    <path 
      d="M50 40C50 40 60 45 65 50" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
    <path 
      d="M50 55C50 55 38 58 33 65" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
    <path 
      d="M50 55C50 55 62 58 67 65" 
      stroke="white" 
      strokeWidth="4" 
      strokeLinecap="round"
    />
  </svg>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/features' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'About', href: '/about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/30 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 relative z-50 group">
            {/* Brain Logo - Properly sized */}
            <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
              <BrainLogo />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">FocusWise</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href ? 'text-white font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button variant="secondary" size="sm">
              Join Waitlist
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden relative z-50 p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </button>

          {/* Mobile Navigation Tray */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-black/80 backdrop-blur-xl shadow-2xl z-50 p-8 pt-24 flex flex-col border-l border-white/10"
                >
                  <div className="flex flex-col gap-6 mb-8">
                    {navLinks.map((link) => (
                      <Link 
                        key={link.name} 
                        to={link.href}
                        className="text-xl font-medium text-white/90 hover:text-white transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                  <Button variant="secondary" className="w-full justify-center">
                    Join Waitlist
                  </Button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
};

export default Header;
