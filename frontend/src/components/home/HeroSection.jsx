import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

import bg1 from '../../assets/bg1.jpg'; 
import bg2 from '../../assets/bg2.jpg'; 
import bg3 from '../../assets/bg3.avif';

const HeroSection = () => {
  const { lang } = useLanguage();
  const [bgIndex, setBgIndex] = useState(0);
  const [prevBgIndex, setPrevBgIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const bgImages = [
    bg1,
    bg2,
    bg3
  ];

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setPrevBgIndex(bgIndex);
      setBgIndex(prev => (prev + 1) % bgImages.length);
    }, 6000);

    return () => clearInterval(bgInterval);
  }, [bgIndex]);

useEffect(() => {
  let ticking = false;
  
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking = false;
      });
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

  const parallaxY = scrollY * 0.35; 
  const parallaxOpacity = Math.max(0, 1 - scrollY / 550);

  return (
    <div className="w-full">
      {/* 1. Cinematic Full-Bleed Slideshow Hero Banner */}
      <div className="relative w-full h-[68vh] md:h-[88vh] min-h-[460px] md:min-h-[620px] overflow-hidden shadow-2xl bg-stone-950 select-none flex items-center justify-center">
        
        {/* Background Image Stack with Overlapping Z-Index Logic */}
        {bgImages.map((img, idx) => {
          let zClass = 'z-0';
          let opacityClass = 'opacity-0';
          
          if (idx === bgIndex) {
            zClass = 'z-10';
            opacityClass = 'opacity-100';
          } else if (idx === prevBgIndex && bgIndex !== prevBgIndex) {
            zClass = 'z-[5]';
            opacityClass = 'opacity-100 animate-[fadeOut_2500ms_ease-in-out_forwards]';
          }

          return (
            <div
              key={idx}
              style={{ backgroundImage: `url(${img})` }}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2500ms] ease-in-out transform
                ${zClass} ${opacityClass}
              `}
            ></div>
          );
        })}

        {/* Dark contrast gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-black/70 pointer-events-none z-20"></div>

        {/* Crossed Diagonal lines (from wireframe layout) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.2" />
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.2" />
        </svg>

        {/* TOP Centered Branding Title Overlay with GPU Scroll Parallax */}
        <div 
          className="absolute top-[12%] md:top-[15%] inset-x-0 text-center flex flex-col items-center z-40 px-4 pointer-events-none transition-transform duration-75 will-change-transform"
          style={{
            transform: `translateY(${parallaxY}px)`,
            opacity: parallaxOpacity
          }}
        >
          <h1 className="font-serif font-extrabold text-2xl md:text-5xl text-brass drop-shadow-[0_4px_10px_rgba(0,0,0,1)] tracking-wide pointer-events-auto">
            {lang === 'hi' ? 'श्री सौम्य काशी ब्राह्मण सभा' : 'Shri Saumya Kashi Brahman Sabha'}
          </h1>
          <p className="text-[10px] md:text-sm text-saffron uppercase font-black tracking-[0.2em] mt-2 md:mt-3.5 drop-shadow-[0_2.5px_5px_rgba(0,0,0,0.95)] pointer-events-auto">
            {lang === 'hi' ? 'उत्तरकाशी, उत्तराखंड' : 'Uttarkashi, Uttarakhand'}
          </p>
        </div>

        {/* CENTRAL Rotating 3D Plaque: Om & Swastika slow continuous rotation */}
        <div className="relative w-40 h-40 md:w-56 md:h-56 z-30 perspective-1000">
          <div className="w-full h-full relative preserve-3d animate-3d-spin-y">
            
            {/* FRONT SIDE: 3D Beveled medallion with golden Om */}
            <div className="absolute inset-0 w-full h-full backface-hidden rounded-full bg-[radial-gradient(circle_at_35%_35%,_#2c251e_0%,_#0a0806_100%)] border-[5px] border-double border-brass flex flex-col items-center justify-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.1),_0_15px_35px_rgba(0,0,0,0.85)] backdrop-blur-[1px]">
              {/* Outer Golden Circle */}
              <div className="absolute inset-2 border border-brass/35 rounded-full animate-[pulse_4s_infinite_ease-in-out]"></div>
              
              {/* Central Om (Floating 3D view on top) */}
              <span className="text-brass font-serif text-5xl md:text-7xl font-extrabold leading-none filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] select-none">
                ॐ
              </span>
            </div>

            {/* REVERSE SIDE: 3D Beveled medallion with Swastika (backed 180 deg) */}
            <div className="absolute inset-0 w-full h-full backface-hidden [transform:rotateY(180deg)] rounded-full bg-[radial-gradient(circle_at_35%_35%,_#2c251e_0%,_#0a0806_100%)] border-[5px] border-double border-brass flex flex-col items-center justify-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.1),_0_15px_35px_rgba(0,0,0,0.85)] backdrop-blur-[1px]">
              {/* Outer Golden Circle */}
              <div className="absolute inset-2 border border-brass/35 rounded-full animate-[pulse_4s_infinite_ease-in-out]"></div>
              
              {/* Central Swastika */}
              <span className="text-brass font-serif text-5xl md:text-7xl font-extrabold leading-none filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] select-none">
                卐
              </span>
            </div>

          </div>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-4 right-4 z-20 hidden md:block">
          <span className="text-[9px] text-stone-300 uppercase tracking-widest font-sans font-bold drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.95)]">
            SKBS • {new Date().getFullYear()}
          </span>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
