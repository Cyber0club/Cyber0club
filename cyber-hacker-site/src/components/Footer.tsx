const Footer = () => {
  return (
    <footer className="relative py-8 border-t border-cyber-green/30 bg-cyber-black/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 border-2 border-cyber-green rounded-sm flex items-center justify-center">
                  <span className="text-cyber-green text-xl font-bold">C</span>
                </div>
                <span className="text-cyber-green font-bold text-lg text-shadow-neon">
                  CYBER_HACKER
                </span>
              </div>
              <p className="text-cyber-green/60 text-sm font-mono">
                Elite cybersecurity specialist protecting the digital frontier.
              </p>
            </div>

            <div>
              <h4 className="text-cyber-green font-bold font-mono mb-4">QUICK LINKS</h4>
              <div className="space-y-2">
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-cyber-green/60 hover:text-cyber-green text-sm font-mono transition-colors duration-300"
                  >
                    ▸ {link}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-cyber-green font-bold font-mono mb-4">SOCIAL MATRIX</h4>
              <div className="flex gap-4">
                {['G', 'T', 'L', 'D'].map((social, index) => (
                  <div
                    key={index}
                    className="w-10 h-10 border border-cyber-green/30 flex items-center justify-center text-cyber-green hover:bg-cyber-green hover:text-cyber-black transition-all duration-300 cursor-pointer"
                  >
                    {social}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-cyber-green/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-cyber-green/60 text-sm font-mono">
                © 2025 CYBER_HACKER. All rights reserved.
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                <span className="text-cyber-green/60 text-xs font-mono">
                  ENCRYPTED CONNECTION ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
