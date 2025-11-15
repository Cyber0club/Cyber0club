import { useState, useEffect } from 'react';
import GlitchText from './GlitchText';

const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'PENETRATING THE DIGITAL FRONTIER';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      <div className="absolute inset-0 grid-bg opacity-20"></div>
      
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-blue/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/10 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyber-green to-transparent"></div>
              <span className="text-cyber-blue text-sm font-mono">[ SYSTEM ACCESS GRANTED ]</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyber-green to-transparent"></div>
            </div>
          </div>

          <GlitchText
            text="CYBER HACKER"
            className="text-6xl md:text-8xl font-bold text-cyber-green text-shadow-glow mb-6"
          />

          <div className="h-12 mb-8">
            <p className="text-xl md:text-2xl text-cyber-blue font-mono">
              {typedText}
              <span className="inline-block w-3 h-6 bg-cyber-blue ml-1 animate-pulse"></span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="terminal-border bg-cyber-black/50 px-6 py-3 backdrop-blur-sm">
              <span className="text-cyber-green font-mono text-sm">SECURITY EXPERT</span>
            </div>
            <div className="terminal-border bg-cyber-black/50 px-6 py-3 backdrop-blur-sm">
              <span className="text-cyber-blue font-mono text-sm">NETWORK SPECIALIST</span>
            </div>
            <div className="terminal-border bg-cyber-black/50 px-6 py-3 backdrop-blur-sm">
              <span className="text-cyber-purple font-mono text-sm">CODE BREAKER</span>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button className="group relative px-8 py-4 bg-transparent border-2 border-cyber-green text-cyber-green font-mono font-bold overflow-hidden transition-all duration-300 hover:text-cyber-black">
              <span className="relative z-10">ENTER THE MATRIX</span>
              <span className="absolute inset-0 bg-cyber-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
            <button className="group relative px-8 py-4 bg-transparent border-2 border-cyber-blue text-cyber-blue font-mono font-bold overflow-hidden transition-all duration-300 hover:text-cyber-black">
              <span className="relative z-10">VIEW PROJECTS</span>
              <span className="absolute inset-0 bg-cyber-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyber-green text-shadow-neon mb-2">500+</div>
              <div className="text-sm text-cyber-green/70 font-mono">SYSTEMS SECURED</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyber-blue text-shadow-neon mb-2">99.9%</div>
              <div className="text-sm text-cyber-blue/70 font-mono">SUCCESS RATE</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-cyber-purple text-shadow-neon mb-2">24/7</div>
              <div className="text-sm text-cyber-purple/70 font-mono">MONITORING</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyber-green rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-cyber-green rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
