import React from 'react';

const Card = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl shadow-md border-2 border-stone-100 hover:border-brass/30 transition-all duration-300 overflow-hidden ${onClick ? 'cursor-pointer hover:shadow-lg transform hover:-translate-y-1' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
