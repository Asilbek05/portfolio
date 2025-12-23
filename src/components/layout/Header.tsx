import { motion } from 'framer-motion';
import { fadeIn } from '../animations/motionVariants';

export const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      variants={fadeIn}
      initial="initial"
      animate="animate"
      className="fixed top-0 left-0 right-0 z-50 bg-primary/80 backdrop-blur-md border-b border-border-default"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            Your Name
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            {['about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
              <motion.button
                key={section}
                whileHover={{ color: '#3b82f6' }}
                className="text-text-secondary hover:text-accent transition-colors capitalize"
                onClick={() => scrollToSection(section)}
              >
                {section}
              </motion.button>
            ))}
          </div>
        </div>
      </nav>
    </motion.header>
  );
};
