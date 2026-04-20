import { FaTimes, FaCalendar, FaClock } from 'react-icons/fa';

const BlogModal = ({ post, onClose }) => {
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
          {/* Header with close */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1 bg-primary-500/20 px-2 py-1 rounded-full">
                <FaCalendar size={12} className="text-primary-400" />
                {new Date(post.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-1 bg-accent-500/20 px-2 py-1 rounded-full">
                <FaClock size={12} className="text-accent-400" /> {post.readTime}
              </span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-dark-700 rounded-lg">
              <FaTimes size={20} />
            </button>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{post.title}</h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs bg-primary-500/20 border border-primary-500/30 text-primary-400 px-3 py-1.5 rounded-full font-medium hover:bg-primary-500/30 transition-all">
                {tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-dark-700 mb-8" />

          {/* Content */}
          <div className="space-y-5 mb-8">
            {post.fullContent ? (
              post.fullContent.split('\n\n').map((para, i) => (
                para.trim() && (
                  <p key={i} className="text-gray-300 text-base leading-relaxed">
                    {para}
                  </p>
                )
              ))
            ) : (
              <p className="text-gray-300 text-base leading-relaxed">{post.excerpt}</p>
            )}
          </div>

          {/* Link */}
          {post.url && post.url !== '#' && (
            <div className="pt-6 border-t border-dark-700">
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="text-accent-400 hover:text-accent-300 text-sm font-medium transition-colors flex items-center gap-2">
                <span>Read original post</span>
                <span>→</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogModal;
