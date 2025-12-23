import { motion } from 'framer-motion';

/**
 * GhostCodeBackground - Creates an atmospheric code mist effect
 * with barely visible, heavily blurred code snippets that drift slowly
 * 
 * Performance: GPU-accelerated transforms, no layout thrashing
 * Opacity: 4-8% for subtle presence
 * Blur: 40-60px for abstract texture
 * Duration: 90s for calm, barely noticeable movement
 */

const codeSnippets = [
  '{ function() }',
  'class Backend',
  '=> Promise',
  'async await',
  'interface{}',
  'const data',
  'return void',
  '// TODO',
  'export default',
  'import from',
  'try { catch }',
  'new Instance',
  'this.props',
  'extends Base',
  'implements',
  'private static',
  'public void',
  'namespace App',
  '<?php',
  '$variable',
  'SELECT * FROM',
  'WHERE id =',
  'GROUP BY',
  'ORDER BY',
  'LEFT JOIN'
];

export const GhostCodeBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Multiple layers of ghost code for depth */}
      <div className="absolute inset-0 opacity-[0.06]">
        {codeSnippets.map((snippet, index) => {
          // Distribute code snippets across the viewport
          const top = (index * 97) % 100; // Pseudo-random vertical positioning
          const left = ((index * 73) % 100); // Pseudo-random horizontal positioning
          const delay = (index * 3) % 90; // Stagger animation starts
          
          return (
            <motion.div
              key={`ghost-${index}`}
              className="absolute text-text-secondary font-mono text-lg md:text-xl select-none"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                filter: 'blur(50px)',
              }}
              animate={{
                y: [-20, -50, -30, -20],
                x: [0, 20, -10, 0],
                opacity: [0.06, 0.08, 0.05, 0.06]
              }}
              transition={{
                duration: 90,
                delay: delay,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {snippet}
            </motion.div>
          );
        })}
      </div>
      
      {/* Second layer with different movement for depth */}
      <div className="absolute inset-0 opacity-[0.04]">
        {codeSnippets.slice(0, 12).map((snippet, index) => {
          const top = ((index * 113) % 100);
          const left = ((index * 89) % 100);
          const delay = (index * 5) % 90;
          
          return (
            <motion.div
              key={`ghost-layer2-${index}`}
              className="absolute text-accent font-mono text-2xl md:text-3xl select-none"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                filter: 'blur(60px)',
              }}
              animate={{
                y: [0, -40, -10, 0],
                x: [0, -15, 15, 0],
              }}
              transition={{
                duration: 120,
                delay: delay,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {snippet}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
