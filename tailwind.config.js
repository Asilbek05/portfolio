export default {
  theme: {
    extend: {
      colors: {
        primary: '#0a0a0a',
        secondary: '#111111',
        card: '#18181b',
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
        },
        text: {
          primary: '#fafafa',
          secondary: '#a1a1aa',
          muted: '#52525b',
        },
        border: {
          default: '#27272a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'ghost-float': 'ghost-float 90s linear infinite',
        'gradient-shift': 'gradient-shift 12s ease-in-out infinite',
      },
      keyframes: {
        'ghost-float': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-30px) translateX(20px)' },
          '50%': { transform: 'translateY(-50px) translateX(-20px)' },
          '75%': { transform: 'translateY(-30px) translateX(10px)' },
        },
        'gradient-shift': {
          '0%, 100%': { 
            backgroundPosition: '0% 50%',
            backgroundSize: '200% 200%'
          },
          '50%': { 
            backgroundPosition: '100% 50%',
            backgroundSize: '200% 200%'
          },
        },
      },
    },
  },
}
