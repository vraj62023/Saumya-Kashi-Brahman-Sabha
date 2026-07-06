import React from 'react';

const Loader = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className}`}>
      <div className={`relative ${sizeClasses[size]} flex items-end justify-center`}>
        {/* Diya Base */}
        <div className="w-10 h-4 bg-gradient-to-b from-amber-700 to-amber-900 rounded-b-full border-t-2 border-brass/50 shadow-md"></div>
        {/* Flickering Diya Flame */}
        <div className="absolute bottom-3 w-4 h-8 bg-gradient-to-t from-saffron to-marigold rounded-full animate-diya-glow origin-bottom"></div>
      </div>
      <p className="mt-4 text-stone-500 font-serif text-sm italic animate-pulse">
        कृपया प्रतीक्षा करें (Loading)...
      </p>
    </div>
  );
};

export default Loader;
