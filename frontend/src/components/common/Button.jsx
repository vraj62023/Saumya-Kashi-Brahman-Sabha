import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = 'px-6 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0 text-center inline-block cursor-pointer';
  
  const variants = {
    primary: 'bg-gradient-to-r from-saffron to-amber-600 hover:from-saffron-dark hover:to-saffron text-white shadow-md hover:shadow-saffron/25 focus:ring-saffron border-none',
    secondary: 'bg-cream-light border-2 border-brass hover:bg-cream text-stone-800 focus:ring-brass',
    danger: 'bg-crimson hover:bg-crimson-light text-white shadow-md focus:ring-crimson border-none',
    ghost: 'bg-transparent text-saffron hover:bg-saffron/10 focus:ring-saffron border-none'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
