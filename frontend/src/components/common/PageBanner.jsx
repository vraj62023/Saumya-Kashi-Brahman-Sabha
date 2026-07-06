import React from 'react';

const PageBanner = ({ title, description, bgGradient = 'from-saffron/10 to-cream', bgImage = '' }) => {
  if (bgImage) {
    return (
      <div 
        className="relative overflow-hidden py-14 md:py-20 bg-fixed bg-cover bg-center border-b border-stone-850 flex items-center justify-center text-center select-none w-screen left-[50%] right-[50%] ml-[-50vw] mr-[-50vw]"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Dark contrast gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-black/45 to-stone-950/80 z-0"></div>

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10 text-white">
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-brass mb-3 drop-shadow-[0_2.5px_4px_rgba(0,0,0,0.95)]">
            {title}
          </h1>
          {description && (
            <p className="text-stone-200 max-w-2xl mx-auto text-sm md:text-base font-bold drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.9)]">
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden py-12 md:py-16 bg-gradient-to-b ${bgGradient} border-b border-stone-200/40 mb-8`}>
      {/* Halo outline shapes */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-72 h-72 rounded-full border border-saffron/5 pointer-events-none"></div>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-96 h-96 rounded-full border border-brass/5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="text-3xl md:text-5xl font-bold font-serif text-stone-850 mb-3">
          {title}
        </h1>
        {description && (
          <p className="text-stone-600 max-w-2xl mx-auto text-sm md:text-base font-medium">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageBanner;
