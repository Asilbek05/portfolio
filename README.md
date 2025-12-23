# Premium PHP Backend Developer Portfolio

A high-end, minimal, dark-mode, animated personal portfolio website built with modern web technologies. This portfolio demonstrates quiet confidence, depth, and elegance while maintaining exceptional performance and accessibility.

![Portfolio Preview](https://github.com/user-attachments/assets/e4b19f18-5db4-4752-9b33-d65a85e461c3)

## 🎨 Design Philosophy

- **Minimalism over decoration** - Every element has purpose
- **Motion as feedback, not distraction** - Subtle, meaningful animations
- **Depth through layers** - Strategic use of blur, opacity, and z-index
- **Calm, professional, confident** - Recruiter-focused visual clarity
- **Apple-level minimalism** + subtle cyber aesthetic + developer sensibility

## 🚀 Tech Stack

- **Framework**: React 18+ with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Font**: Inter (Google Fonts)

## ✨ Key Features

### Ghost Code Background System
A sophisticated atmospheric background layer with:
- Blurred code snippets at 4-8% opacity
- Heavy blur (50-60px) for abstract texture
- Very slow, calm animations (90-120 second loops)
- GPU-accelerated for smooth 60fps performance
- Creates "code mist" effect that reinforces developer identity

### Sections
1. **Hero** - Full viewport height with animated gradient glow and staggered text animations
2. **About** - Clean, focused description with scroll-triggered fade-in
3. **Skills** - Four category cards with hover effects (Backend, Databases, DevOps, Tools)
4. **Projects** - Grid layout with 4 sample projects, tech stack tags, and hover animations
5. **Experience** - Vertical timeline with 3 positions and achievements
6. **Contact** - Form with validation and social links

### Animations
- Fade + slide on scroll reveals
- Staggered children animations
- Hover scale effects on interactive elements
- Smooth transitions (0.4-0.8s duration)
- No bounce, overshoot, or elastic easing
- GPU-accelerated transforms

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Asilbek05/portfolio.git
cd portfolio/new-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Customization Guide

### Personal Information

1. **Update Name and Title**
   - Edit `src/components/sections/Hero.tsx` - Change "Your Name" and tagline
   - Edit `src/components/layout/Header.tsx` - Update brand name
   - Edit `index.html` - Update page title

2. **About Section**
   - Edit `src/components/sections/About.tsx` - Replace placeholder text with your story

3. **Skills**
   - Edit `src/components/sections/Skills.tsx` - Modify the `skills` array

4. **Projects**
   - Edit `src/components/sections/Projects.tsx` - Update the `projects` array with your actual projects
   - Add real GitHub URLs and live demo links

5. **Experience**
   - Edit `src/components/sections/Experience.tsx` - Update the `experiences` array with your work history

6. **Contact**
   - Edit `src/components/sections/Contact.tsx` - Update social links with your profiles
   - Integrate with a backend service or form handler (e.g., Formspree, EmailJS) for actual form submission

### Design Customization

#### Colors
Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  primary: '#0a0a0a',     // Main background
  secondary: '#111111',   // Secondary background
  card: '#18181b',        // Card background
  accent: {
    DEFAULT: '#3b82f6',   // Primary accent (blue)
    hover: '#2563eb',     // Hover state
  },
  // ... other colors
}
```

**Accent color options**:
- Blue: `#3b82f6` (default)
- Purple: `#8b5cf6`
- Emerald: `#10b981`

#### Typography
Change fonts in `index.html` and `tailwind.config.js`:

```js
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
}
```

#### Animations
Modify animation variants in `src/components/animations/motionVariants.ts`

## 📂 Project Structure

```
new-portfolio/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Fixed header with navigation
│   │   │   ├── Footer.tsx              # Footer component
│   │   │   └── GhostCodeBackground.tsx # Atmospheric background effect
│   │   ├── sections/
│   │   │   ├── Hero.tsx                # Landing section
│   │   │   ├── About.tsx               # About section
│   │   │   ├── Skills.tsx              # Skills grid
│   │   │   ├── Projects.tsx            # Projects showcase
│   │   │   ├── Experience.tsx          # Work experience timeline
│   │   │   └── Contact.tsx             # Contact form and social links
│   │   ├── ui/
│   │   │   ├── Button.tsx              # Reusable button component
│   │   │   ├── Card.tsx                # Card component with hover effects
│   │   │   ├── Input.tsx               # Form input components
│   │   │   └── SectionTitle.tsx        # Section heading component
│   │   └── animations/
│   │       └── motionVariants.ts       # Framer Motion animation presets
│   ├── types/
│   │   └── index.ts                    # TypeScript type definitions
│   ├── App.tsx                         # Main app component
│   ├── main.tsx                        # React entry point
│   └── index.css                       # Global styles and CSS variables
├── public/                             # Static assets
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript configuration
├── tailwind.config.js                  # Tailwind CSS configuration
├── vite.config.ts                      # Vite configuration
└── README.md                           # This file
```

## 🎨 Color Palette

### Background
- Primary: `#0a0a0a` (near-black)
- Secondary: `#111111` (charcoal)
- Card: `#18181b` (zinc-900)

### Text
- Primary: `#fafafa` (neutral-50)
- Secondary: `#a1a1aa` (zinc-400)
- Muted: `#52525b` (zinc-600)

### Accent
- Blue: `#3b82f6` (blue-500)
- Hover: `#2563eb` (blue-600)

### Borders
- Default: `#27272a` (zinc-800)
- Hover: Accent at 30% opacity

## 🚀 Performance Features

- GPU-accelerated animations using transform and opacity
- Optimized bundle size with Vite code splitting
- CSS variables for efficient theme management
- `will-change` property for animated elements
- Smooth 60fps animations
- Production build optimized with tree-shaking

## ♿ Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Focus visible states on interactive elements
- ARIA labels where appropriate
- Sufficient color contrast (WCAG AA compliant)
- Smooth scroll behavior

## 🌐 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- No IE11 support

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface (44x44px minimum hit areas)
- Tested on iPhone SE, iPad, and Desktop (1920px)

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Your Name**
- GitHub: [@Asilbek05](https://github.com/Asilbek05)

---

Built with ❤️ using React, TypeScript, Tailwind CSS, and Framer Motion
