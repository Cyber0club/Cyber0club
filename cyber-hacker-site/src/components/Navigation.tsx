import { useState } from 'react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'HOME', icon: '◉' },
    { id: 'about', label: 'ABOUT', icon: '◈' },
    { id: 'skills', label: 'SKILLS', icon: '◆' },
    { id: 'projects', label: 'PROJECTS', icon: '◇' },
    { id: 'contact', label: 'CONTACT', icon: '◎' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-cyber-black/80 backdrop-blur-md border-b border-cyber-green/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border-2 border-cyber-green rounded-sm flex items-center justify-center">
              <span className="text-cyber-green text-xl font-bold">C</span>
            </div>
            <span className="text-cyber-green font-bold text-lg text-shadow-neon">
              CYBER_HACKER
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 font-mono text-sm transition-all duration-300 relative group ${
                  activeSection === item.id
                    ? 'text-cyber-green text-shadow-neon'
                    : 'text-cyber-green/60 hover:text-cyber-green'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyber-green shadow-[0_0_10px_rgba(0,255,65,0.8)]"></span>
                )}
                <span className="absolute inset-0 border border-cyber-green/0 group-hover:border-cyber-green/30 transition-all duration-300"></span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
            <span className="text-cyber-green/70 text-xs font-mono">ONLINE</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
