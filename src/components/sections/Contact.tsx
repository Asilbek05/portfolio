import { useState } from 'react';
import { motion } from 'framer-motion';
import { scrollReveal, staggerScrollReveal, staggerItem } from '../animations/motionVariants';
import { SectionTitle } from '../ui/SectionTitle';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { ContactForm as ContactFormType } from '../../types';

const socialLinks = [
  { platform: 'GitHub', url: 'https://github.com', icon: '💻' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
  { platform: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
  { platform: 'Email', url: 'mailto:hello@example.com', icon: '✉️' }
];

export const Contact = () => {
  const [formData, setFormData] = useState<ContactFormType>({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Show success message
    alert('Thanks for reaching out! This is a demo form.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative z-10 py-32 px-6">
      <div className="container mx-auto max-w-2xl">
        <SectionTitle className="text-center">Get In Touch</SectionTitle>
        
        <motion.form
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-6 mb-12"
        >
          <Input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(value) => setFormData({ ...formData, name: value })}
          />
          
          <Input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
          />
          
          <Input
            type="textarea"
            placeholder="Your Message"
            value={formData.message}
            onChange={(value) => setFormData({ ...formData, message: value })}
            rows={6}
          />
          
          <Button type="submit" className="w-full">
            Send Message
          </Button>
        </motion.form>
        
        <motion.div
          variants={staggerScrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {socialLinks.map((link) => (
            <motion.a
              key={link.platform}
              variants={staggerItem}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-card/50 border border-border-default rounded-lg hover:border-accent hover:text-accent transition-all duration-300"
            >
              <span className="text-xl">{link.icon}</span>
              <span className="font-medium">{link.platform}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
