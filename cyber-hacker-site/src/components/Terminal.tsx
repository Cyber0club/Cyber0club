import { useState, useEffect } from 'react';

interface TerminalProps {
  commands?: string[];
}

const Terminal = ({ commands = [] }: TerminalProps) => {
  const [displayedCommands, setDisplayedCommands] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const defaultCommands = [
    '$ whoami',
    '> cyber_hacker_elite',
    '$ ls -la /skills',
    '> penetration_testing.exe',
    '> network_security.dll',
    '> cryptography.sys',
    '> web_exploitation.sh',
    '$ cat /status',
    '> SYSTEM: OPERATIONAL',
    '> THREAT LEVEL: MINIMAL',
    '> ENCRYPTION: ACTIVE',
  ];

  const commandList = commands.length > 0 ? commands : defaultCommands;

  useEffect(() => {
    if (currentIndex < commandList.length) {
      const timer = setTimeout(() => {
        setDisplayedCommands((prev) => [...prev, commandList[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, commandList]);

  return (
    <div className="terminal-border bg-cyber-black/90 p-6 rounded-lg backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-cyber-green/30">
        <div className="w-3 h-3 rounded-full bg-cyber-pink"></div>
        <div className="w-3 h-3 rounded-full bg-cyber-yellow"></div>
        <div className="w-3 h-3 rounded-full bg-cyber-green"></div>
        <span className="ml-4 text-cyber-green/70 text-xs">terminal@cyberspace:~</span>
      </div>
      <div className="space-y-2 font-mono text-sm min-h-[200px]">
        {displayedCommands.map((cmd, index) => (
          <div
            key={index}
            className={`${
              cmd.startsWith('$')
                ? 'text-cyber-blue'
                : cmd.startsWith('>')
                ? 'text-cyber-green'
                : 'text-cyber-green/80'
            }`}
          >
            {cmd}
          </div>
        ))}
        {currentIndex < commandList.length && (
          <span className="inline-block w-2 h-4 bg-cyber-green animate-pulse"></span>
        )}
      </div>
    </div>
  );
};

export default Terminal;
