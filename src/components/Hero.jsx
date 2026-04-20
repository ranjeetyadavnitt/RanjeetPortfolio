import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      
      {/* Geometric Shapes */}
      <div className="absolute top-40 left-2 sm:left-10 w-16 sm:w-24 md:w-32 h-16 sm:h-24 md:h-32 opacity-20 transform -rotate-45">
        <div className="w-full h-full border-4 border-accent-500"></div>
      </div>
      <div className="absolute bottom-32 right-4 sm:right-20 w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 opacity-10 rounded-full bg-primary-500"></div>
      <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-accent-500 rounded-full opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          
          {/* Left Side - Content */}
          <div className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10">
            {/* Badge */}
            <div>
              <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent-500/20 border border-accent-500/50 text-accent-400 text-xs sm:text-sm font-semibold rounded-full">
                ✨ Welcome to my world
              </span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="text-gradient">{personalInfo.name.split(' ')[0]}</span>
            </h1>
            
            {/* Role & Description */}
            <div>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-accent-400 mb-2 sm:mb-3">
                {personalInfo.role}
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed max-w-lg">
                I'm a full-stack developer & designer. I can develop the website you want, & build your website as you see it.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 md:pb-12 border-t border-dark-700">
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">500+</div>
                <div className="text-xs text-gray-400 mt-1">Problems Solved</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">10+</div>
                <div className="text-xs text-gray-400 mt-1">Projects Built</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">94.5%</div>
                <div className="text-xs text-gray-400 mt-1">ML Accuracy</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 md:pt-8 mt-2 sm:mt-4">
              <a
                href="#projects"
                className="btn-primary flex items-center justify-center gap-3 group text-sm sm:text-base"
              >
                <span>View My Work</span>
                <div className="circular-arrow">
                  <FaArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
              <div className="flex gap-2 sm:gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center gap-2 text-sm sm:text-base flex-1 sm:flex-none"
                >
                  <FaGithub size={16} /> <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center gap-2 text-sm sm:text-base flex-1 sm:flex-none"
                >
                  <FaLinkedin size={16} /> <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div className="flex justify-center items-center mt-8 md:mt-0">
            <div className="relative w-full max-w-md md:max-w-lg">
              {/* Gradient Background Card */}
              <div className="bg-gradient-to-br from-accent-500/20 to-primary-500/20 rounded-3xl sm:rounded-4xl border border-accent-500/30 backdrop-blur-sm aspect-square flex items-center justify-center"></div>
              
              {/* Profile Image Frame */}
              {personalInfo.photo && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 sm:w-64 md:w-80 h-56 sm:h-64 md:h-80 rounded-3xl sm:rounded-4xl border-4 border-accent-500 overflow-hidden shadow-2xl shadow-accent-500/50 animate-float">
                    <img 
                      src={personalInfo.photo} 
                      alt={personalInfo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
              
              {/* Decorative Circle */}
              <div className="absolute -bottom-12 -left-12 w-32 sm:w-40 md:w-48 h-32 sm:h-40 md:h-48 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 opacity-10 blur-2xl"></div>
              <div className="absolute -top-12 -right-12 w-28 sm:w-36 md:w-44 h-28 sm:h-36 md:h-44 rounded-full bg-gradient-to-r from-accent-500 to-primary-500 opacity-10 blur-2xl"></div>
            </div>

          </div>
        </div>


      </div>
    </section>
  );
};

export default Hero;
