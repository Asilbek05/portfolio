import { motion } from 'framer-motion';

interface InputProps {
  type?: 'text' | 'email' | 'textarea';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  className?: string;
}

export const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange,
  rows = 4,
  className = ''
}: InputProps) => {
  const baseStyles = `
    w-full 
    bg-card/50 
    border border-border-default 
    rounded-lg 
    px-4 py-3 
    text-text-primary 
    placeholder:text-text-muted
    focus:border-accent 
    focus:outline-none 
    focus:ring-2 
    focus:ring-accent/20
    transition-all 
    duration-300
    ${className}
  `;

  if (type === 'textarea') {
    return (
      <motion.textarea
        whileFocus={{ scale: 1.01 }}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className={baseStyles}
      />
    );
  }

  return (
    <motion.input
      whileFocus={{ scale: 1.01 }}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={baseStyles}
    />
  );
};
