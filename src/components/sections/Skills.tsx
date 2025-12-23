import { motion } from 'framer-motion';
import { staggerScrollReveal, staggerItem } from '../animations/motionVariants';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import type { Skill } from '../../types';

const skills: Skill[] = [
  {
    category: 'Backend',
    technologies: ['PHP', 'Laravel', 'Symfony', 'Node.js'],
    icon: '⚙️'
  },
  {
    category: 'Databases',
    technologies: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB'],
    icon: '🗄️'
  },
  {
    category: 'DevOps',
    technologies: ['Docker', 'CI/CD', 'Linux', 'Git'],
    icon: '🚀'
  },
  {
    category: 'Tools',
    technologies: ['REST APIs', 'GraphQL', 'Testing', 'Design Patterns'],
    icon: '🛠️'
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle>Skills & Expertise</SectionTitle>
        
        <motion.div
          variants={staggerScrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
            >
              <Card className="h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{skill.icon}</span>
                  <h3 className="text-xl font-semibold text-text-primary">
                    {skill.category}
                  </h3>
                </div>
                
                <ul className="space-y-2">
                  {skill.technologies.map((tech, techIndex) => (
                    <li 
                      key={techIndex}
                      className="text-text-secondary flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
