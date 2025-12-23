import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit';
}

export const Button = ({ 
  children, 
  onClick, 
  href, 
  variant = 'primary',
  className = '',
  type = 'button'
}: ButtonProps) => {
  const baseStyles = "px-8 py-3 rounded-lg font-medium transition-all duration-300 cursor-pointer inline-block";
  
  const variantStyles = {
    primary: "bg-accent text-white hover:bg-accent-hover border border-accent",
    secondary: "bg-transparent text-text-primary border border-border-default hover:border-accent hover:text-accent"
  };

  const Component = motion.a;

  if (href) {
    return (
      <Component
        href={href}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3 }}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {children}
      </Component>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};
