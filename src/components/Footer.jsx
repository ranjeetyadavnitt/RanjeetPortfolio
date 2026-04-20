import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-dark-900 text-gray-100 py-8 sm:py-10 md:py-12 border-t border-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent mb-1 sm:mb-2">
              {personalInfo.name.split(' ')[0]}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">Software Development Engineer & ML Enthusiast</p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold mb-2 sm:mb-4 text-white text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
              <li><a href="#projects" className="hover:text-accent-400 transition-colors hover:translate-x-1 inline-block">→ Projects</a></li>
              <li><a href="#skills" className="hover:text-primary-400 transition-colors hover:translate-x-1 inline-block">→ Skills</a></li>
              <li><a href="#contact" className="hover:text-accent-400 transition-colors hover:translate-x-1 inline-block">→ Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="text-center sm:text-right">
            <h4 className="font-semibold mb-2 sm:mb-4 text-white text-sm sm:text-base">Follow Me On</h4>
            <div className="flex items-center justify-center sm:justify-end gap-3 sm:gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent-400 transition-colors transform hover:scale-110"
                title="GitHub"
              >
                <FaGithub size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-400 transition-colors transform hover:scale-110"
                title="LinkedIn"
              >
                <FaLinkedin size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-400 hover:text-accent-400 transition-colors transform hover:scale-110"
                title="Email"
              >
                <FaEnvelope size={18} className="sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-700 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400 text-center">
            <p>
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
            <p>
              Built with <span className="text-primary-400">React</span>, <span className="text-accent-400">Tailwind CSS</span> & <span className="text-primary-400">Vite</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
