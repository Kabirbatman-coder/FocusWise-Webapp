# FocusWise Animation & Micro-Interactions Guide

## Overview

FocusWise now features a comprehensive animation system that enhances user experience through smooth micro-interactions, maintaining the clean Cal.com aesthetic while adding delightful motion design.

## 🎭 Animation Features Implemented

### 1. Smooth Hover Effects
- **Button Hovers**: Scale transformations, background slides, and color transitions
- **Card Hovers**: Gentle lift effects with enhanced shadows and subtle scale changes
- **Navigation**: Smooth hover states with animated underlines and background fills
- **Interactive Elements**: Scale animations, color transitions, and ripple effects

### 2. Gentle Tilt Effects
- **Cards**: Subtle 3D perspective tilts on hover (2-5 degrees)
- **Interactive Elements**: Micro-rotations on icons and buttons
- **Floating Elements**: Natural swaying motions with CSS transforms

### 3. Scroll-Based Animations
- **ScrollReveal Component**: Directional entrance animations (up, down, left, right, fade)
- **Parallax Effects**: Background and hero section subtle movement
- **Progressive Disclosure**: Elements animate in as they become visible
- **Staggered Animations**: Sequential reveals with calculated delays

### 4. Animated Glitch-Style Effects
- **AI Elements**: Glitch text effects for AI Chief of Staff
- **Processing States**: RGB color shifts and micro-translations
- **Data Loading**: Cyberpunk-inspired loading states
- **Energy Readings**: Digital-style number transitions

### 5. Inertia-Based Smooth Scrolling
- **Lenis Integration**: High-performance smooth scrolling
- **Natural Physics**: Momentum-based scroll behavior
- **Enhanced UX**: Smooth page transitions and anchor navigation
- **Performance Optimized**: GPU-accelerated transforms

## 🔧 Technical Implementation

### Core Animation Components

#### `AnimatedCard.tsx`
```typescript
// Provides consistent card animations with:
- Entrance animations with stagger support
- Hover effects with scale and tilt
- Optional glitch effects for AI elements
- GPU-optimized transforms
```

#### `ScrollReveal.tsx`
```typescript
// Scroll-triggered animations with:
- Directional entrance effects
- Intersection Observer integration
- Configurable thresholds and delays
- Performance-optimized rendering
```

#### `GlitchText.tsx`
```typescript
// AI-themed text effects with:
- RGB color separation effects
- Micro-translation animations
- Configurable intensity levels
- Trigger-based activation
```

#### `SmoothScroll.tsx`
```typescript
// Enhanced scrolling experience with:
- Lenis library integration
- Natural momentum physics
- Touch device optimization
- Performance monitoring
```

### Animation Utilities

#### Custom Hooks
- `useScrollAnimation`: Intersection Observer wrapper for scroll effects
- `useParallax`: Parallax motion calculations
- `useMousePosition`: Mouse tracking for advanced interactions

#### CSS Animation Classes
- Keyframe animations for complex motions
- Utility classes for common effects
- Responsive animation scaling
- Reduced motion support

## 🎨 Design System Integration

### Motion Tokens
- **Duration**: Fast (0.2s), Medium (0.4s), Slow (0.6s)
- **Easing**: Custom cubic-bezier curves for natural motion
- **Scale**: Subtle micro-interactions (1.02x to 1.1x)
- **Shadows**: Dynamic elevation changes

### Accessibility
- **Reduced Motion**: Respects user preferences
- **Focus States**: Enhanced keyboard navigation
- **High Contrast**: Maintains visibility
- **Performance**: 60fps animations with GPU acceleration

## 📱 Page-Specific Enhancements

### Landing Page
- Hero parallax effects
- Staggered feature card reveals
- Interactive stat counters
- Smooth CTA button interactions
- Background pattern animations

### Dashboard
- Card hover tilts and lifts
- Animated metric counters
- Smooth navigation transitions
- AI assistant pulse effects
- Real-time data animations

### Energy Calibration
- Slider interaction feedback
- Energy level color transitions
- Chart animation reveals
- Success state celebrations
- Performance indicator pulses

### Header & Navigation
- Logo rotation animations
- Active tab indicators
- Notification badges with pulses
- Automation button state changes
- User menu hover effects

### AI Components
- COS button with activity indicators
- Proactive suggestions with slides
- Chat interface typing effects
- Processing state glitches
- Smart loading animations

## 🚀 Performance Optimizations

### GPU Acceleration
- `transform3d` usage for all animations
- `will-change` properties for smooth rendering
- Composite layer optimization
- Hardware acceleration triggers

### Bundle Optimization
- Tree-shaking compatible imports
- Lazy-loaded animation components
- Conditional effect loading
- Efficient re-render patterns

### Battery Awareness
- Reduced animation intensity on low battery
- Frame rate adaptation
- Background animation pausing
- Performance monitoring

## 🛠 Developer Guidelines

### Adding New Animations
1. Use the provided animation components
2. Follow the design system motion tokens
3. Test on various devices and connections
4. Include reduced motion fallbacks
5. Document performance impact

### Best Practices
- Keep animations purposeful, not decorative
- Maintain 60fps performance
- Use transform properties over layout changes  
- Provide loading states for async operations
- Test with accessibility tools

### Performance Monitoring
- Use React DevTools Profiler
- Monitor Core Web Vitals
- Test on lower-end devices
- Measure battery impact
- Check animation frame consistency

## 🎯 Animation Hierarchy

### Priority Levels
1. **Critical**: Page transitions, loading states
2. **Important**: User feedback, hover states  
3. **Enhanced**: Decorative elements, background effects
4. **Delight**: Easter eggs, advanced interactions

### Timing Guidelines
- **Immediate Feedback**: 0-100ms
- **Micro-interactions**: 100-300ms
- **Transitions**: 300-500ms
- **Complex Animations**: 500ms-1s
- **Background Effects**: >1s

This animation system transforms FocusWise into a premium, engaging productivity platform while maintaining the clean, professional aesthetic that users expect from modern productivity tools.
