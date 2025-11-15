const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'OFFENSIVE SECURITY',
      icon: '⚔',
      color: 'cyber-green',
      skills: [
        'Penetration Testing',
        'Exploit Development',
        'Vulnerability Assessment',
        'Red Team Operations',
        'Social Engineering',
        'Password Cracking',
      ],
    },
    {
      title: 'DEFENSIVE SECURITY',
      icon: '🛡',
      color: 'cyber-blue',
      skills: [
        'Incident Response',
        'Threat Hunting',
        'Security Monitoring',
        'Firewall Configuration',
        'IDS/IPS Management',
        'Security Hardening',
      ],
    },
    {
      title: 'PROGRAMMING',
      icon: '⌨',
      color: 'cyber-purple',
      skills: [
        'Python',
        'JavaScript/TypeScript',
        'Bash Scripting',
        'PowerShell',
        'C/C++',
        'Assembly',
      ],
    },
    {
      title: 'TOOLS & FRAMEWORKS',
      icon: '🔧',
      color: 'cyber-pink',
      skills: [
        'Metasploit',
        'Burp Suite',
        'Wireshark',
        'Nmap',
        'Kali Linux',
        'OWASP ZAP',
      ],
    },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 grid-bg opacity-10"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyber-green text-shadow-neon mb-4 font-mono">
              [ SKILL_MATRIX ]
            </h2>
            <div className="h-1 w-32 bg-cyber-green mx-auto shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
            <p className="text-cyber-green/70 mt-4 font-mono">
              &gt; COMPREHENSIVE ARSENAL OF CYBERSECURITY CAPABILITIES
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="terminal-border bg-cyber-black/80 p-6 backdrop-blur-sm hover:bg-cyber-black/90 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`text-3xl`}>{category.icon}</div>
                  <h3 className={`text-xl font-bold text-${category.color} font-mono group-hover:text-shadow-neon transition-all duration-300`}>
                    {category.title}
                  </h3>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className={`border border-${category.color}/30 bg-${category.color}/5 px-3 py-2 text-${category.color}/80 text-sm font-mono hover:bg-${category.color}/20 hover:border-${category.color}/60 transition-all duration-300 cursor-pointer`}
                    >
                      <span className="mr-2 text-${category.color}">▸</span>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="terminal-border bg-cyber-black/80 p-6 text-center backdrop-blur-sm">
              <div className="text-4xl mb-3">🎯</div>
              <div className="text-2xl font-bold text-cyber-green text-shadow-neon mb-2">100+</div>
              <div className="text-sm text-cyber-green/70 font-mono">VULNERABILITIES FOUND</div>
            </div>
            <div className="terminal-border bg-cyber-black/80 p-6 text-center backdrop-blur-sm">
              <div className="text-4xl mb-3">🏆</div>
              <div className="text-2xl font-bold text-cyber-blue text-shadow-neon mb-2">25+</div>
              <div className="text-sm text-cyber-blue/70 font-mono">CTF COMPETITIONS WON</div>
            </div>
            <div className="terminal-border bg-cyber-black/80 p-6 text-center backdrop-blur-sm">
              <div className="text-4xl mb-3">📜</div>
              <div className="text-2xl font-bold text-cyber-purple text-shadow-neon mb-2">15+</div>
              <div className="text-sm text-cyber-purple/70 font-mono">SECURITY CERTIFICATIONS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
