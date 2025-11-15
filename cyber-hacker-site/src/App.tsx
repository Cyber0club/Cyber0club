import { useState, useEffect } from 'react';
import BootSequence from './components/BootSequence';
import MatrixRain from './components/MatrixRain';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (bootComplete) {
      setTimeout(() => {
        setShowContent(true);
      }, 500);
    }
  }, [bootComplete]);

  return (
    <div className="relative min-h-screen bg-cyber-darker">
      {!bootComplete && <BootSequence onComplete={() => setBootComplete(true)} />}
      
      {bootComplete && (
        <>
          <MatrixRain />
          <div className={`scanline transition-opacity duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
            <Navigation />
            <main className="relative z-10">
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
