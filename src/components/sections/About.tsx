import { motion } from 'framer-motion';
import { scrollReveal } from '../animations/motionVariants';
import { SectionTitle } from '../ui/SectionTitle';

export const About = () => {
  return (
    <section id="about" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-3xl">
        <SectionTitle>About</SectionTitle>
        
        <motion.div
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6 text-text-secondary text-lg leading-relaxed"
        >
          <p>
            I'm a backend developer specializing in PHP and modern web technologies. 
            With a focus on clean architecture and scalable solutions, I build systems 
            that are both powerful and maintainable.
          </p>
          
          <p>
            My approach combines deep technical expertise with a commitment to code quality. 
            I believe in writing code that not only works today but remains elegant and 
            comprehensible for years to come.
          </p>
          
          <p>
            From API design to database optimization, I craft backend solutions that form 
            the solid foundation of exceptional digital products.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
