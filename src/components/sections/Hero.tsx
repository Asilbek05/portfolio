import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../animations/motionVariants';
import { Button } from '../ui/Button';

export const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6">
      {/* Animated gradient glow behind name */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.h1
          variants={staggerItem}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          Your Name
        </motion.h1>
        
        <motion.h2
          variants={staggerItem}
          className="text-2xl md:text-3xl text-accent mb-8 font-medium"
        >
          PHP Backend Developer
        </motion.h2>
        
        <motion.p
          variants={staggerItem}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Building robust, scalable backend systems with clean code and architectural excellence
        </motion.p>
        
        <motion.div
          variants={staggerItem}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Button onClick={() => scrollToSection('projects')}>
            View Projects
          </Button>
          <Button 
            variant="secondary"
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};
