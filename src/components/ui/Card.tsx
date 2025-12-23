import { motion } from 'framer-motion';
import { cardHover } from '../animations/motionVariants';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <motion.div
      variants={cardHover}
      initial="initial"
      whileHover="hover"
      className={`
        bg-card/50 
        border border-border-default 
        rounded-2xl 
        p-6 
        backdrop-blur-sm
        transition-all 
        duration-400
        hover:border-accent/30
        hover:shadow-lg
        hover:shadow-accent/10
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};
