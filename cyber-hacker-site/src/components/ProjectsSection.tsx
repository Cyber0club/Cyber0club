const ProjectsSection = () => {
  const projects = [
    {
      title: 'QUANTUM_BREACH',
      description: 'Advanced penetration testing framework with AI-powered vulnerability detection',
      status: 'CLASSIFIED',
      threat: 'CRITICAL',
      color: 'cyber-green',
      tags: ['Python', 'Machine Learning', 'Network Security'],
    },
    {
      title: 'GHOST_PROTOCOL',
      description: 'Stealth network monitoring system for real-time threat detection and analysis',
      status: 'ACTIVE',
      threat: 'HIGH',
      color: 'cyber-blue',
      tags: ['C++', 'Network Analysis', 'IDS/IPS'],
    },
    {
      title: 'CIPHER_NEXUS',
      description: 'Next-generation encryption suite with quantum-resistant algorithms',
      status: 'DEPLOYED',
      threat: 'MEDIUM',
      color: 'cyber-purple',
      tags: ['Cryptography', 'Rust', 'Security'],
    },
    {
      title: 'SHADOW_NET',
      description: 'Distributed honeypot network for tracking and analyzing cyber threats',
      status: 'MONITORING',
      threat: 'HIGH',
      color: 'cyber-pink',
      tags: ['Docker', 'Python', 'Threat Intelligence'],
    },
    {
      title: 'ZERO_DAY_HUNTER',
      description: 'Automated vulnerability scanner with exploit verification capabilities',
      status: 'OPERATIONAL',
      threat: 'CRITICAL',
      color: 'cyber-green',
      tags: ['Go', 'Automation', 'Exploit Dev'],
    },
    {
      title: 'FIREWALL_OMEGA',
      description: 'Next-gen firewall with machine learning-based traffic analysis',
      status: 'BETA',
      threat: 'MEDIUM',
      color: 'cyber-blue',
      tags: ['Network Security', 'ML', 'Real-time'],
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 grid-bg opacity-10"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyber-green text-shadow-neon mb-4 font-mono">
              [ PROJECT_DATABASE ]
            </h2>
            <div className="h-1 w-32 bg-cyber-green mx-auto shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
            <p className="text-cyber-green/70 mt-4 font-mono">
              &gt; CLASSIFIED OPERATIONS AND SECURITY INITIATIVES
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="terminal-border bg-cyber-black/80 p-6 backdrop-blur-sm hover:bg-cyber-black/90 transition-all duration-300 group hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-3 h-3 rounded-full bg-${project.color} animate-pulse`}></div>
                  <span className={`text-xs font-mono px-2 py-1 border border-${project.color}/50 text-${project.color}`}>
                    {project.status}
                  </span>
                </div>

                <h3 className={`text-xl font-bold text-${project.color} mb-3 font-mono group-hover:text-shadow-neon transition-all duration-300`}>
                  {project.title}
                </h3>

                <p className="text-cyber-green/70 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs font-mono px-2 py-1 bg-cyber-green/10 border border-cyber-green/30 text-cyber-green/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-cyber-green/20">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-cyber-green/60 font-mono">THREAT:</span>
                    <span className={`text-xs font-bold font-mono ${
                      project.threat === 'CRITICAL' ? 'text-cyber-pink' :
                      project.threat === 'HIGH' ? 'text-cyber-yellow' :
                      'text-cyber-blue'
                    }`}>
                      {project.threat}
                    </span>
                  </div>
                  <button className={`text-xs font-mono text-${project.color} hover:text-shadow-neon transition-all duration-300`}>
                    ACCESS →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 terminal-border bg-cyber-black/80 p-8 text-center backdrop-blur-sm">
            <p className="text-cyber-green/80 font-mono mb-4">
              &gt; MORE CLASSIFIED PROJECTS AVAILABLE UPON REQUEST
            </p>
            <button className="group relative px-8 py-3 bg-transparent border-2 border-cyber-green text-cyber-green font-mono font-bold overflow-hidden transition-all duration-300 hover:text-cyber-black">
              <span className="relative z-10">VIEW ALL PROJECTS</span>
              <span className="absolute inset-0 bg-cyber-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
