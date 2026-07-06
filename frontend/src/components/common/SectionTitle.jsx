import React from 'react';

const SectionTitle = ({ title, subtitle, align = 'center', className = '' }) => {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const flexAlign = align === 'center' ? 'justify-center' : 'justify-start';

  return (
    <div className={`mb-8 ${alignClass} ${className}`}>
      {subtitle && (
        <span className="text-saffron font-bold tracking-widest text-xs uppercase block mb-1.5 font-sans">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold font-serif text-stone-800 leading-tight">
        {title}
      </h2>
      <div className={`flex items-center mt-3 ${flexAlign}`}>
        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-saffron"></div>
        <div className="w-2 h-2 rounded-full bg-brass mx-2"></div>
        <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-saffron"></div>
      </div>
    </div>
  );
};

export default SectionTitle;
