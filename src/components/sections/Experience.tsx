import { motion } from 'framer-motion';
import { staggerScrollReveal, staggerItem } from '../animations/motionVariants';
import { SectionTitle } from '../ui/SectionTitle';
import type { Experience as ExperienceType } from '../../types';

const experiences: ExperienceType[] = [
  {
    id: '1',
    position: 'Senior Backend Developer',
    company: 'Company A',
    dateRange: '2022 - Present',
    achievements: [
      'Led migration of monolithic application to microservices architecture, improving scalability by 300%',
      'Implemented CI/CD pipeline reducing deployment time from hours to minutes',
      'Mentored team of 5 junior developers on best practices and code quality'
    ]
  },
  {
    id: '2',
    position: 'Backend Developer',
    company: 'Company B',
    dateRange: '2020 - 2022',
    achievements: [
      'Developed high-performance REST APIs handling 10M+ requests per day',
      'Optimized database queries reducing response time by 60%',
      'Built real-time notification system using WebSocket and Redis'
    ]
  },
  {
    id: '3',
    position: 'Junior Developer',
    company: 'Company C',
    dateRange: '2018 - 2020',
    achievements: [
      'Built internal tools for content management and reporting',
      'Collaborated on e-commerce platform serving 50K+ users',
      'Learned TDD practices and implemented comprehensive test coverage'
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <SectionTitle>Experience</SectionTitle>
        
        <motion.div
          variants={staggerScrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border-default hidden md:block" />
          
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={staggerItem}
              className="relative pl-0 md:pl-12 mb-16 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-accent hidden md:block" 
                   style={{ left: '-6px' }} />
              
              <div className="bg-card/30 border border-border-default rounded-xl p-6">
                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  {exp.position}
                </h3>
                
                <div className="flex items-center gap-3 mb-4 text-text-secondary">
                  <span className="font-medium">{exp.company}</span>
                  <span>•</span>
                  <span>{exp.dateRange}</span>
                </div>
                
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li 
                      key={achIndex}
                      className="text-text-secondary flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
