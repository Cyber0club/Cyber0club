import Terminal from './Terminal';

const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 grid-bg opacity-10"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyber-green text-shadow-neon mb-4 font-mono">
              [ ABOUT_ME ]
            </h2>
            <div className="h-1 w-32 bg-cyber-green mx-auto shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="terminal-border bg-cyber-black/80 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyber-blue mb-4 font-mono">
                  &gt; PROFILE.EXE
                </h3>
                <p className="text-cyber-green/80 leading-relaxed mb-4">
                  Elite cybersecurity specialist with expertise in penetration testing, 
                  network security, and digital forensics. Dedicated to protecting digital 
                  infrastructure and exposing vulnerabilities before malicious actors can 
                  exploit them.
                </p>
                <p className="text-cyber-green/80 leading-relaxed mb-4">
                  Proficient in multiple programming languages, security frameworks, and 
                  cutting-edge hacking tools. Constantly evolving skills to stay ahead of 
                  emerging threats in the ever-changing landscape of cybersecurity.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  <span className="px-3 py-1 bg-cyber-green/20 border border-cyber-green/50 text-cyber-green text-xs font-mono">
                    ETHICAL_HACKING
                  </span>
                  <span className="px-3 py-1 bg-cyber-blue/20 border border-cyber-blue/50 text-cyber-blue text-xs font-mono">
                    PENETRATION_TESTING
                  </span>
                  <span className="px-3 py-1 bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple text-xs font-mono">
                    CRYPTOGRAPHY
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="terminal-border bg-cyber-black/80 p-4 text-center backdrop-blur-sm">
                  <div className="text-3xl font-bold text-cyber-green text-shadow-neon mb-2">10+</div>
                  <div className="text-xs text-cyber-green/70 font-mono">YEARS EXPERIENCE</div>
                </div>
                <div className="terminal-border bg-cyber-black/80 p-4 text-center backdrop-blur-sm">
                  <div className="text-3xl font-bold text-cyber-blue text-shadow-neon mb-2">50+</div>
                  <div className="text-xs text-cyber-blue/70 font-mono">CERTIFICATIONS</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Terminal />
              
              <div className="terminal-border bg-cyber-black/80 p-6 backdrop-blur-sm">
                <h4 className="text-lg font-bold text-cyber-green mb-4 font-mono">
                  &gt; SPECIALIZATIONS
                </h4>
                <div className="space-y-3">
                  {[
                    { name: 'Network Security', level: 95 },
                    { name: 'Web Application Security', level: 90 },
                    { name: 'Malware Analysis', level: 85 },
                    { name: 'Social Engineering', level: 88 },
                  ].map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-cyber-green/80 text-sm font-mono">{skill.name}</span>
                        <span className="text-cyber-blue text-sm font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-cyber-black border border-cyber-green/30">
                        <div
                          className="h-full bg-gradient-to-r from-cyber-green to-cyber-blue shadow-[0_0_10px_rgba(0,255,65,0.5)]"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
