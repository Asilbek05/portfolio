import { motion } from 'framer-motion';
import { staggerScrollReveal, staggerItem } from '../animations/motionVariants';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import type { Project } from '../../types';

const projects: Project[] = [
  {
    id: '1',
    name: 'E-commerce API Platform',
    description: 'A robust REST API for modern e-commerce applications with payment processing, inventory management, and real-time notifications.',
    techStack: ['PHP', 'Laravel', 'MySQL', 'Redis', 'Docker'],
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: '2',
    name: 'Real-time Analytics Dashboard',
    description: 'High-performance backend service processing millions of events per day with real-time data aggregation and visualization.',
    techStack: ['Node.js', 'PostgreSQL', 'Redis', 'WebSocket'],
    githubUrl: '#'
  },
  {
    id: '3',
    name: 'Microservices Architecture',
    description: 'Scalable microservices system with service discovery, API gateway, and distributed tracing for enterprise applications.',
    techStack: ['PHP', 'Symfony', 'RabbitMQ', 'Kubernetes'],
    githubUrl: '#'
  },
  {
    id: '4',
    name: 'Content Management System',
    description: 'Flexible headless CMS with multi-tenancy, role-based access control, and comprehensive API for content delivery.',
    techStack: ['Laravel', 'GraphQL', 'MongoDB', 'Elasticsearch'],
    githubUrl: '#',
    liveUrl: '#'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <SectionTitle>Projects</SectionTitle>
        
        <motion.div
          variants={staggerScrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
            >
              <Card className="h-full flex flex-col">
                <h3 className="text-2xl font-semibold text-text-primary mb-3">
                  {project.name}
                </h3>
                
                <p className="text-text-secondary mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-accent/10 text-accent rounded-full border border-accent/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button href={project.liveUrl} variant="primary" className="text-sm px-4 py-2">
                    View Details
                  </Button>
                  <Button href={project.githubUrl} variant="secondary" className="text-sm px-4 py-2">
                    GitHub →
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
