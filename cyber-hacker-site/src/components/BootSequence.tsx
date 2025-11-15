import { useState, useEffect } from 'react';

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const bootMessages = [
    '> INITIALIZING SYSTEM...',
    '> LOADING KERNEL MODULES...',
    '> [OK] NEURAL NETWORK INTERFACE',
    '> [OK] QUANTUM ENCRYPTION LAYER',
    '> [OK] HOLOGRAPHIC DISPLAY DRIVER',
    '> ESTABLISHING SECURE CONNECTION...',
    '> [OK] FIREWALL PROTOCOLS ACTIVE',
    '> [OK] BIOMETRIC SCANNER ONLINE',
    '> LOADING USER INTERFACE...',
    '> [OK] CYBER MATRIX INITIALIZED',
    '> SYSTEM READY',
    '> WELCOME TO THE GRID...',
  ];

  useEffect(() => {
    if (currentIndex < bootMessages.length) {
      const timer = setTimeout(() => {
        setLines((prev) => [...prev, bootMessages[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, 200);
      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(completeTimer);
    }
  }, [currentIndex, bootMessages, onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-cyber-darker flex items-center justify-center scanline">
      <div className="w-full max-w-3xl px-4">
        <div className="terminal-border bg-cyber-black/80 p-8 rounded-lg">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-cyber-green/30">
            <div className="w-3 h-3 rounded-full bg-cyber-pink animate-pulse"></div>
            <div className="w-3 h-3 rounded-full bg-cyber-yellow animate-pulse"></div>
            <div className="w-3 h-3 rounded-full bg-cyber-green animate-pulse"></div>
            <span className="ml-4 text-cyber-green/70 text-sm">SYSTEM BOOT v3.14.159</span>
          </div>
          <div className="space-y-2 font-mono text-sm">
            {lines.map((line, index) => (
              <div
                key={index}
                className={`${
                  line.includes('[OK]')
                    ? 'text-cyber-green'
                    : line.includes('WELCOME')
                    ? 'text-cyber-blue text-shadow-neon text-lg font-bold'
                    : 'text-cyber-green/80'
                } animate-flicker`}
              >
                {line}
                {index === lines.length - 1 && (
                  <span className="inline-block w-2 h-4 bg-cyber-green ml-1 animate-pulse"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BootSequence;
