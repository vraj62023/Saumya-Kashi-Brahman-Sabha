import React from 'react';
import { useNavigate } from 'react-router-dom';

const FloatingDonate = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/donation')}
      className="fixed bottom-20 lg:bottom-8 right-6 z-[50] bg-gradient-to-r from-saffron to-amber-600 text-white font-bold py-3 px-5 rounded-full shadow-xl flex items-center gap-2 border-2 border-brass/60 transition-all duration-300 transform hover:scale-105 cursor-pointer animate-diya-glow"
    >
      <span className="text-xl">🪔</span>
      <span className="font-serif text-sm md:text-base">दान (Donate)</span>
    </button>
  );
};

export default FloatingDonate;
  
