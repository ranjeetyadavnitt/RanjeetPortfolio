import { FaDownload, FaGraduationCap, FaAward } from 'react-icons/fa';
import { resume } from '../data/portfolioData';

import useScrollAnimation from '../hooks/useScrollAnimation';

const Resume = () => {
  const [headingRef, headingVisible] = useScrollAnimation();
  return (
    <section id="resume" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Resume</h2>
          <p className={`section-subtitle text-gray-400 text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Download my resume or explore my key qualifications
          </p>
        </div>

        {/* Download Button */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <a
            href="/resume.pdf"
            download
            className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base lg:text-lg"
          >
            <FaDownload size={16} className="sm:w-4.5 sm:h-4.5" /> Download Resume (PDF)
          </a>
        </div>

        {/* Education & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Education */}
          <div className="card group">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-primary-500/20 rounded-lg text-primary-400 group-hover:bg-primary-500/40 transition-all">
                <FaGraduationCap size={20} className="sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">Education</h3>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <p className="font-semibold text-accent-400 text-base sm:text-lg">
                {resume.education.degree}
              </p>
              <p className="text-gray-300 text-sm sm:text-base">{resume.education.institution}</p>
              <p className="text-gray-400 text-xs sm:text-sm">{resume.education.period}</p>
              <p className="text-primary-400 font-medium pt-2 sm:pt-3 text-xs sm:text-sm">
                📊 CGPA: {resume.education.gpa}
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="card group">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 sm:p-3 bg-accent-500/20 rounded-lg text-accent-400 group-hover:bg-accent-500/40 transition-all">
                <FaAward size={20} className="sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">Highlights</h3>
            </div>
            <ul className="space-y-2 sm:space-y-3">
              {resume.achievements.map((item, i) => (
                <li key={i} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300 group-hover:text-gray-200 transition-colors">
                  <span className="text-accent-400 font-bold mt-0.5 flex-shrink-0 text-lg">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Summary */}
        <div className="card-gradient">
          <h3 className="text-lg sm:text-2xl font-semibold text-white mb-4 sm:mb-6">📝 Professional Summary</h3>
          <p className="text-gray-300 leading-relaxed text-sm sm:text-base lg:text-lg">{resume.summary}</p>
        </div>
      </div>
    </section>
  );
};

export default Resume;
