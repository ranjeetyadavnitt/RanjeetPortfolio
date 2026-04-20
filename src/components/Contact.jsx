import { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

import useScrollAnimation from '../hooks/useScrollAnimation';

const Contact = () => {
  const [headingRef, headingVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitStatus(null), 3000);
  };

  const contactMethods = [
    { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FaGithub, label: 'GitHub', value: 'View Profile', href: personalInfo.github },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'View Profile', href: personalInfo.linkedin },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Contact With Me</h2>
          <p className={`section-subtitle text-gray-400 max-w-2xl mx-auto text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Feel free to reach out for opportunities or just to chat. I'm always interested in discussing new projects!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {/* Contact Methods */}
          <div className="md:col-span-1 space-y-3 sm:space-y-4">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith('http') && !method.href.startsWith('mailto') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') && !method.href.startsWith('mailto') ? 'noopener noreferrer' : undefined}
                  className="card group cursor-pointer"
                >
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="text-accent-400 flex-shrink-0 mt-0.5 sm:mt-1 p-1.5 sm:p-2 bg-accent-500/20 rounded-lg group-hover:bg-accent-500/40 transition-all">
                      <Icon size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">
                        {method.label}
                      </p>
                      <p className="text-white font-medium text-xs sm:text-sm group-hover:text-accent-400 transition-colors truncate">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="card-gradient-pink space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Send me a message</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-dark-800/50 border border-dark-600 text-gray-100 placeholder-gray-500 text-xs sm:text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-dark-800/50 border border-dark-600 text-gray-100 placeholder-gray-500 text-xs sm:text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                />
              </div>
              <textarea
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Your Message"
                required
                rows="4"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-dark-800/50 border border-dark-600 text-gray-100 placeholder-gray-500 text-xs sm:text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all resize-none"
              />
              <button
                type="submit"
                className="btn-primary"
              >
                Send Message
              </button>
              {submitStatus === 'success' && (
                <p className="text-primary-400 text-sm text-center font-medium animate-pulse">
                  ✓ Opening your email client...
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
