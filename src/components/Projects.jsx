import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [headingRef, headingVisible] = useScrollAnimation();

  const categories = ['All', 'SDE', 'Machine Learning', 'Full Stack'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Projects</h2>
          <p className={`section-subtitle text-gray-400 max-w-2xl mx-auto text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Click the project cards to read the full details and see the impacts in these amazing projects
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12 md:mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/50'
                  : 'bg-dark-800 text-gray-400 border border-dark-700 hover:border-primary-500/50 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-6 md:gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="card-interactive cursor-pointer group transform hover:scale-105 h-full"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-accent-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Project Header */}
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="text-xs font-medium text-primary-400 bg-primary-500/20 px-2 py-1 rounded-full border border-primary-500/50">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm mb-4 line-clamp-2 relative z-10">
                {project.description}
              </p>

              {/* Impact/Result */}
              <p className="text-sm font-medium text-accent-400 mb-4 relative z-10">
                {project.impact}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span key={tech} className="text-xs bg-dark-700/80 text-gray-300 px-2.5 py-1 rounded-full border border-dark-600 hover:border-accent-500/50 transition-colors">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-xs text-gray-500">+{project.technologies.length - 3}</span>
                )}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 pt-4 border-t border-dark-700 relative z-10">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-gray-400 hover:text-accent-400 transition-colors text-sm group"
                  >
                    <FaGithub size={16} className="group-hover:scale-110 transition-transform" /> Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-gray-400 hover:text-primary-400 transition-colors text-sm group"
                  >
                    <FaExternalLinkAlt size={14} className="group-hover:scale-110 transition-transform" /> Live
                  </a>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="ml-auto flex items-center gap-2 text-accent-400 hover:text-accent-300 text-sm font-medium group"
                >
                  Details 
                  <div className="circular-arrow w-7 h-7 sm:w-8 sm:h-8">
                    <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
};

export default Projects;
