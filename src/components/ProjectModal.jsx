import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-dark-800 border border-dark-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-primary-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8">
          {/* Close button */}
          <div className="flex justify-end mb-6">
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-dark-700 rounded-lg">
              <FaTimes size={20} />
            </button>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{project.title}</h2>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.map((tech) => (
              <span key={tech} className="text-xs bg-primary-500/20 border border-primary-500/30 text-primary-400 px-3 py-1.5 rounded-full font-medium hover:bg-primary-500/30 transition-all">
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-accent-400 uppercase tracking-wide mb-3">Overview</h3>
            <p className="text-gray-300 leading-relaxed text-lg">{project.description}</p>
          </div>

          {/* Impact */}
          {project.impact && (
            <div className="bg-gradient-to-r from-accent-500/20 to-primary-500/20 border border-accent-500/30 rounded-lg p-4 mb-8">
              <p className="text-accent-300 text-sm font-medium">{project.impact}</p>
            </div>
          )}

          {/* Case Study */}
          {project.caseStudy && (
            <div className="space-y-4 mb-8">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide">Case Study</h3>
              
              <div className="space-y-3">
                <div className="bg-dark-700/50 border border-dark-600 p-4 rounded-lg hover:border-primary-500/30 transition-all">
                  <h4 className="text-primary-400 font-semibold mb-2">Problem</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{project.caseStudy.problem}</p>
                </div>

                <div className="bg-dark-700/50 border border-dark-600 p-4 rounded-lg hover:border-accent-500/30 transition-all">
                  <h4 className="text-accent-400 font-semibold mb-2">Approach</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{project.caseStudy.approach}</p>
                </div>

                <div className="bg-dark-700/50 border border-dark-600 p-4 rounded-lg hover:border-primary-500/30 transition-all">
                  <h4 className="text-primary-400 font-semibold mb-2">Challenges</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{project.caseStudy.challenges}</p>
                </div>

                <div className="bg-gradient-to-r from-accent-500/20 to-accent-500/10 border border-accent-500/30 rounded-lg p-4">
                  <h4 className="text-accent-300 font-semibold mb-2">Results</h4>
                  <p className="text-accent-200 text-sm leading-relaxed font-medium">{project.caseStudy.results}</p>
                </div>
              </div>
            </div>
          )}

          {/* Links */}
          <div className="flex gap-3 pt-6 border-t border-dark-700">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-dark-700 hover:bg-dark-600 text-gray-300 hover:text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 text-sm border border-dark-600 hover:border-primary-500/50"
              >
                <FaGithub /> View Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-primary py-3 px-4 flex items-center justify-center gap-2 text-sm font-semibold"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
