import type { Variants } from 'framer-motion';

/**
 * Animation variants for consistent motion throughout the app
 * Following the design principle: Motion as feedback, not distraction
 */

// Fade + slide up animation
export const fadeInUp: Variants = {
  initial: { 
    opacity: 0, 
    y: 20 
  },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: "easeOut" 
    }
  }
};

// Fade in animation
export const fadeIn: Variants = {
  initial: { 
    opacity: 0 
  },
  animate: { 
    opacity: 1,
    transition: { 
      duration: 0.8, 
      ease: "easeOut" 
    }
  }
};

// Stagger container for children animations
export const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Hover scale effect
export const hoverScale = {
  scale: 1.02,
  transition: { 
    duration: 0.3,
    ease: "easeOut"
  }
};

// Card hover effect
export const cardHover: Variants = {
  initial: {},
  hover: {
    scale: 1.02,
    transition: { 
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

// Scroll reveal animation
export const scrollReveal: Variants = {
  initial: { 
    opacity: 0, 
    y: 40 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.7, 
      ease: "easeOut" 
    }
  }
};

// Stagger scroll reveal
export const staggerScrollReveal: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Item for stagger animation
export const staggerItem: Variants = {
  initial: { 
    opacity: 0, 
    y: 20 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.5, 
      ease: "easeOut" 
    }
  }
};

// Gradient glow animation (for hero section)
export const gradientGlow: Variants = {
  initial: {
    backgroundPosition: '0% 50%'
  },
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 12,
      ease: "easeInOut",
      repeat: Infinity
    }
  }
};
