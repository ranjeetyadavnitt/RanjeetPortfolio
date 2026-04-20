import { useEffect, useState } from 'react';

const LoadingScreen = ({ isLoading }) => {
  const [displayLoading, setDisplayLoading] = useState(isLoading);

  useEffect(() => {
    if (isLoading) {
      setDisplayLoading(true);
    } else {
      const timer = setTimeout(() => {
        setDisplayLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!displayLoading) return null;

  return (
    <div
      className={`fixed inset-0 bg-dark-950 z-[10000] flex flex-col items-center justify-center transition-opacity duration-500 ${
        isLoading ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Main Content */}
      <div className="flex flex-col items-center gap-8 sm:gap-12">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
            <span className="text-white">Ranjeet</span>
            <br />
            <span className="text-gradient">Portfolio</span>
          </h1>
        </div>

        {/* Loading Line Animation */}
        <div className="w-64 sm:w-80 md:w-96 relative">
          {/* Background Line */}
          <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
            {/* Animated Line */}
            <div className="h-full bg-gradient-to-r from-transparent via-accent-500 to-transparent loading-line"></div>
          </div>

          {/* Loading Dots */}
          <div className="flex justify-center gap-2 mt-6">
            <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-accent-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>

        {/* Loading Text */}
        <p className="text-gray-400 text-sm sm:text-base animate-pulse">
          Loading your amazing portfolio...
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-accent-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-primary-500/5 rounded-full blur-3xl"></div>
    </div>
  );
};

export default LoadingScreen;
