import { useState } from 'react';
import { FaCalendar, FaClock, FaArrowRight } from 'react-icons/fa';
import { blogPosts } from '../data/portfolioData';
import BlogModal from './BlogModal';
import useScrollAnimation from '../hooks/useScrollAnimation';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [headingRef, headingVisible] = useScrollAnimation();

  return (
    <section id="blog" className="py-12 sm:py-16 md:py-20 bg-dark-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-accent-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 bg-primary-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className={`section-title mb-3 sm:mb-4 section-heading-animate ${headingVisible ? 'visible' : ''}`}>Latest Articles</h2>
          <p className={`section-subtitle text-gray-400 max-w-2xl mx-auto text-sm sm:text-base section-subtitle-animate ${headingVisible ? 'visible' : ''}`}>
            Technical deep dives and insights on software engineering, machine learning, and system design
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="card-interactive cursor-pointer flex flex-col h-full group"
            >
              {/* Meta */}
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <span className="flex items-center gap-1 bg-primary-500/20 px-2 py-1 rounded-full">
                  <FaCalendar size={12} className="text-primary-400" />
                  {new Date(post.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric'
                  })}
                </span>
                <span className="flex items-center gap-1 bg-accent-500/20 px-2 py-1 rounded-full">
                  <FaClock size={12} className="text-accent-400" /> {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-accent-400 transition-colors">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4 pt-4 border-t border-dark-700">
                {post.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-xs bg-dark-700/80 text-gray-300 px-2.5 py-1 rounded-full border border-dark-600 hover:border-accent-500/50 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Read More */}
              <div className="flex items-center gap-1 text-accent-400 text-sm font-medium group-hover:gap-2 transition-all">
                <span>Read Article</span>
                <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedPost && <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </section>
  );
};

export default Blog;
