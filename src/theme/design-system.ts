// FocusWise Design System - Based on Cal.com aesthetic
// Extracted from Design.json for consistent theming

export const designSystem = {
  colors: {
    background: {
      primary: '#FFFFFF',
      secondary: '#F5F5F5',
      tertiary: '#E8E8E8',
    },
    foreground: {
      primary: '#000000',
      secondary: '#666666',
      tertiary: '#999999',
    },
    accent: {
      primary: '#000000',
      secondary: '#2D2D2D',
    },
    interactive: {
      default: '#FFFFFF',
      hover: '#F5F5F5',
      active: '#000000',
      disabled: '#CCCCCC',
    },
    status: {
      success: '#10B981',
      error: '#EF4444',
      warning: '#F59E0B',
      info: '#3B82F6',
    },
    calendar: {
      selectedDate: '#000000',
      availableSlot: '#10B981',
      todayHighlight: '#F5F5F5',
    },
  },
  typography: {
    fontFamily: {
      primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      headings: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      mono: '"SF Mono", "Monaco", "Courier New", monospace',
    },
    fontSize: {
      hero: '56px',
      h1: '32px',
      h2: '24px',
      h3: '20px',
      body: '16px',
      small: '14px',
      tiny: '12px',
    },
    lineHeight: {
      hero: '1.1',
      h1: '1.2',
      h2: '1.3',
      h3: '1.4',
      body: '1.5',
      small: '1.4',
      tiny: '1.3',
    },
    fontWeight: {
      hero: '700',
      h1: '700',
      h2: '600',
      h3: '600',
      body: '400',
      medium: '500',
    },
    letterSpacing: {
      hero: '-0.02em',
      h1: '-0.01em',
      h2: '-0.01em',
      h3: '0',
      body: '0',
    },
  },
  spacing: {
    scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128],
    component: {
      tight: '8px',
      default: '16px',
      relaxed: '24px',
      loose: '32px',
    },
    layout: {
      section: '64px',
      container: '80px',
    },
  },
  borderRadius: {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    card: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  },
  animations: {
    duration: {
      fast: '150ms',
      normal: '200ms',
      slow: '300ms',
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },
} as const;

// Component style generators
export const createButton = (variant: 'primary' | 'secondary' | 'ghost' = 'primary') => {
  const base = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800 focus:ring-black',
    secondary: 'bg-white text-black border border-gray-200 hover:bg-gray-50 focus:ring-gray-300',
    ghost: 'bg-transparent text-black hover:bg-gray-50 focus:ring-gray-300',
  };

  return `${base} ${variants[variant]}`;
};

export const createCard = (elevated = false) => {
  const base = 'bg-white border rounded-lg';
  return elevated 
    ? `${base} shadow-lg border-transparent`
    : `${base} border-gray-200 shadow-sm`;
};

export const createInput = () => {
  return 'w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-colors placeholder-gray-400';
};

// Layout utilities
export const containerStyles = 'max-w-7xl mx-auto px-6';
export const sectionStyles = 'py-16';
export const cardStyles = 'bg-white border border-gray-200 rounded-lg p-6 shadow-sm';
export const buttonPrimaryStyles = 'bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-lg font-medium transition-colors';
export const buttonSecondaryStyles = 'bg-white text-black border border-gray-200 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium transition-colors';

// Typography utilities
export const headingStyles = {
  hero: 'text-5xl font-bold leading-tight tracking-tight',
  h1: 'text-3xl font-bold leading-tight tracking-tight',
  h2: 'text-2xl font-semibold leading-tight tracking-tight',
  h3: 'text-xl font-semibold leading-normal',
  body: 'text-base leading-relaxed',
  small: 'text-sm leading-normal',
  tiny: 'text-xs leading-tight',
};

export default designSystem;
