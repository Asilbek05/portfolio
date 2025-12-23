import { GhostCodeBackground } from './components/layout/GhostCodeBackground';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen">
      {/* Fixed background layer with ghost code */}
      <GhostCodeBackground />
      
      {/* Main content */}
      <div className="relative z-10">
        <Header />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;

