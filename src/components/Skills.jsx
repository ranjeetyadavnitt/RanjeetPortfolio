import { skills } from '../data/portfolioData';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Skills = () => {
  const [headingRef, headingVisible] = useScrollAnimation();

  const categories = [
    { 
      key: 'languages', 
      title: 'Languages', 
      description: 'Primary programming languages for system design and development'
    },
    { 
      key: 'web', 
      title: 'Web Development', 
      description: 'Frontend and backend frameworks for building scalable web applications'
    },
    { 
      key: 'machineLearning', 
      title: 'Machine Learning', 
      description: 'Libraries and frameworks for data science and ML development'
    },
    { 
      key: 'tools', 
      title: 'Tools & Technologies', 
      description: 'Development tools and DevOps technologies'
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Skills & Certifications</h2>
          <p className={`section-subtitle text-gray-400 max-w-2xl mx-auto text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Expertise spanning multiple domains of software engineering
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {categories.map((category) => (
            <div key={category.key} className="card group">
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2 group-hover:text-accent-400 transition-colors">
                {category.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6">
                {category.description}
              </p>
              
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {skills[category.key].map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center px-2.5 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-primary-500/20 to-accent-600/20 border border-primary-500/30 text-gray-300 rounded-lg text-xs sm:text-sm font-medium hover:from-primary-500/40 hover:to-accent-600/40 hover:border-accent-500/50 transition-all transform hover:scale-105"
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="card-gradient">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 sm:mb-8">
            💼 Core Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div>
              <h4 className="font-semibold text-accent-400 mb-4">Backend Development</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> RESTful API design and development</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> Database design and optimization</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> System design and architecture</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> Microservices architecture</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-accent-400 mb-4">Data & ML</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Feature engineering and preprocessing</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Model training and evaluation</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Ensemble methods</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Data visualization and analysis</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-400 mb-4">Problem Solving</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> Data structures and algorithms</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> System design interviews</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> Competitive programming</li>
                <li className="flex items-start gap-2"><span className="text-primary-400 mt-1">▸</span> Performance optimization</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-accent-400 mb-4">DevOps & Tools</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Git version control</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Docker containerization</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> CI/CD pipelines</li>
                <li className="flex items-start gap-2"><span className="text-accent-400 mt-1">▸</span> Cloud platforms (AWS)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
