import { personalInfo } from '../data/portfolioData';
import useScrollAnimation from '../hooks/useScrollAnimation';

const About = () => {
  const [headingRef, headingVisible] = useScrollAnimation();

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute bottom-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-accent-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-0 w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 bg-primary-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>About Me</h2>
          <p className={`section-subtitle text-gray-400 text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>Full-stack developer & designer crafting digital solutions</p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Hi! I'm a <span className="text-gradient">{personalInfo.degree}</span> student at <span className="text-accent-400 font-semibold">{personalInfo.college}</span>, graduating in {personalInfo.graduationYear}. I'm passionate about building scalable software systems and creating intelligent ML solutions that solve real-world problems.
            </p>
            
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              My expertise spans full-stack development, system design, and machine learning. I focus on writing clean, maintainable code and solving complex problems efficiently. I've built production systems that handle high-concurrency scenarios and ML models achieving <span className="text-accent-400 font-semibold">94.5% accuracy</span> in fraud detection.
            </p>
            
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              When I'm not coding, I'm solving algorithmic problems on competitive programming platforms, contributing to open-source projects, or exploring new technologies. I'm committed to continuous learning and sharing knowledge with the developer community.
            </p>
          </div>

          {/* Cards */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            <div className="card-gradient-pink">
              <h3 className="font-semibold text-white mb-3 sm:mb-4 text-base sm:text-lg">🎓 Education</h3>
              <div className="space-y-2 sm:space-y-3">
                <p>
                  <span className="text-primary-400 font-semibold text-sm sm:text-base">{personalInfo.degree}</span>
                </p>
                <p className="text-gray-300 text-sm sm:text-base">
                  {personalInfo.college}
                </p>
                <p className="text-accent-400 text-sm sm:text-base">
                  Expected Graduation: <span className="font-semibold">{personalInfo.graduationYear}</span>
                </p>
              </div>
            </div>
            
            <div className="card">
              <h3 className="font-semibold text-white mb-3 sm:mb-4 text-base sm:text-lg">💬 Get in Touch</h3>
              <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                I'm always interested in discussing new projects and opportunities.
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-semibold transition-colors text-xs sm:text-sm truncate"
              >
                📧 <span className="truncate">{personalInfo.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
