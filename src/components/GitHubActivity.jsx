import { useState, useEffect } from 'react';
import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

import useScrollAnimation from '../hooks/useScrollAnimation';

const GitHubActivity = () => {
  const [headingRef, headingVisible] = useScrollAnimation();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const username = personalInfo.github.split('/').pop();
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  return (
    <section id="github" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Latest Repositories</h2>
          <p className={`section-subtitle text-gray-400 text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Check out my recent projects on GitHub
          </p>
        </div>

        {loading ? (
          <div className="text-center py-8 sm:py-10 md:py-12">
            <p className="text-gray-400 animate-pulse text-sm sm:text-base">Loading repositories...</p>
          </div>
        ) : repos.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-10 sm:mb-12">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-interactive group"
                >
                  {/* Repo Name */}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors truncate flex-1">
                      {repo.name}
                    </h3>
                    <FaExternalLinkAlt className="text-gray-400 group-hover:text-accent-400 transition-colors flex-shrink-0 ml-2 group-hover:scale-110" size={14} />
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2 h-10">
                    {repo.description || 'No description provided'}
                  </p>

                  {/* Language and Stats */}
                  <div className="flex items-center gap-3 text-xs text-gray-400 pt-4 border-t border-dark-700">
                    {repo.language && (
                      <span className="bg-primary-500/20 text-primary-400 px-2.5 py-1 rounded-full border border-primary-500/30">
                        {repo.language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="flex items-center gap-1 bg-accent-500/20 text-accent-400 px-2.5 py-1 rounded-full border border-accent-500/30">
                        <FaStar size={12} /> {repo.stargazers_count}
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="flex items-center gap-1 bg-dark-700 text-gray-300 px-2.5 py-1 rounded-full border border-dark-600">
                        <FaCodeBranch size={12} /> {repo.forks_count}
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <FaGithub /> View All Repositories
              </a>
            </div>
          </>
        ) : (
          <p className="text-center text-gray-400">No repositories found</p>
        )}
      </div>
    </section>
  );
};

export default GitHubActivity;
