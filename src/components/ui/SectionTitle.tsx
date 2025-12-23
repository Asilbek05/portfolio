import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/motionVariants';

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionTitle = ({ children, className = '' }: SectionTitleProps) => {
  return (
    <motion.h2
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className={`text-4xl md:text-5xl font-bold text-text-primary mb-12 ${className}`}
    >
      {children}
    </motion.h2>
  );
};
