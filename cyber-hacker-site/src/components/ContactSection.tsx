import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    { icon: '📧', label: 'EMAIL', value: 'cyber@hacker.net', color: 'cyber-green' },
    { icon: '🔐', label: 'PGP KEY', value: '0x1234ABCD', color: 'cyber-blue' },
    { icon: '💬', label: 'DISCORD', value: 'CyberHacker#0001', color: 'cyber-purple' },
    { icon: '🌐', label: 'DARKNET', value: 'cyber.onion', color: 'cyber-pink' },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center py-20 relative">
      <div className="absolute inset-0 grid-bg opacity-10"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-cyber-green text-shadow-neon mb-4 font-mono">
              [ ESTABLISH_CONNECTION ]
            </h2>
            <div className="h-1 w-32 bg-cyber-green mx-auto shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
            <p className="text-cyber-green/70 mt-4 font-mono">
              &gt; SECURE COMMUNICATION CHANNELS AVAILABLE
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="terminal-border bg-cyber-black/80 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyber-green mb-6 font-mono">
                  &gt; SEND_MESSAGE
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-cyber-green/80 text-sm font-mono mb-2">
                      NAME:
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-cyber-black border border-cyber-green/30 text-cyber-green px-4 py-2 font-mono focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)] transition-all duration-300"
                      placeholder="Enter your name..."
                    />
                  </div>

                  <div>
                    <label className="block text-cyber-green/80 text-sm font-mono mb-2">
                      EMAIL:
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-cyber-black border border-cyber-green/30 text-cyber-green px-4 py-2 font-mono focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)] transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-cyber-green/80 text-sm font-mono mb-2">
                      SUBJECT:
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-cyber-black border border-cyber-green/30 text-cyber-green px-4 py-2 font-mono focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)] transition-all duration-300"
                    >
                      <option value="">Select subject...</option>
                      <option value="pentest">Penetration Testing</option>
                      <option value="security">Security Consultation</option>
                      <option value="training">Training & Workshops</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-cyber-green/80 text-sm font-mono mb-2">
                      MESSAGE:
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full bg-cyber-black border border-cyber-green/30 text-cyber-green px-4 py-2 font-mono focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.3)] transition-all duration-300 resize-none"
                      placeholder="Enter your message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full group relative px-8 py-3 bg-transparent border-2 border-cyber-green text-cyber-green font-mono font-bold overflow-hidden transition-all duration-300 hover:text-cyber-black"
                  >
                    <span className="relative z-10">TRANSMIT MESSAGE</span>
                    <span className="absolute inset-0 bg-cyber-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="terminal-border bg-cyber-black/80 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyber-blue mb-6 font-mono">
                  &gt; CONTACT_METHODS
                </h3>
                <div className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <div
                      key={index}
                      className={`border border-${method.color}/30 bg-${method.color}/5 p-4 hover:bg-${method.color}/10 hover:border-${method.color}/60 transition-all duration-300 cursor-pointer`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div className="flex-1">
                          <div className={`text-${method.color}/70 text-xs font-mono mb-1`}>
                            {method.label}
                          </div>
                          <div className={`text-${method.color} font-mono font-bold`}>
                            {method.value}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="terminal-border bg-cyber-black/80 p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyber-purple mb-6 font-mono">
                  &gt; SECURITY_NOTICE
                </h3>
                <div className="space-y-3 text-cyber-green/70 text-sm font-mono">
                  <p className="flex items-start gap-2">
                    <span className="text-cyber-green">▸</span>
                    All communications are encrypted end-to-end
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-cyber-green">▸</span>
                    PGP encryption available for sensitive data
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-cyber-green">▸</span>
                    Response time: 24-48 hours
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-cyber-green">▸</span>
                    No logs are kept of communications
                  </p>
                </div>
              </div>

              <div className="terminal-border bg-cyber-black/80 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="text-cyber-green/70 font-mono text-sm">STATUS:</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></div>
                    <span className="text-cyber-green font-mono font-bold">ONLINE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
