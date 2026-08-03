import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

import bg1 from '../../assets/bg1.jpg';
import bg2 from '../../assets/bg2.jpg';
import bg3 from '../../assets/bg3.avif';
import logo from '../../assets/logo.png';

const HeroSection = () => {
  const { lang } = useLanguage();
  const [bgIndex, setBgIndex] = useState(0);
  const [prevBgIndex, setPrevBgIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  const bgImages = [bg1, bg2, bg3];

  useEffect(() => {
    // trigger the one-time medallion entrance shortly after mount
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);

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
      <style>{`
        @keyframes riseSettle {
          0%   { opacity: 0; transform: translateY(18px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes emberGlow {
          0%, 100% { box-shadow: 0 0 22px 2px rgba(232,137,12,0.18), inset 0 4px 10px rgba(255,255,255,0.08); }
          50%      { box-shadow: 0 0 34px 6px rgba(232,137,12,0.30), inset 0 4px 10px rgba(255,255,255,0.08); }
        }
        @keyframes mistDrift {
          0%   { transform: translateX(-6%); }
          50%  { transform: translateX(4%); }
          100% { transform: translateX(-6%); }
        }
        .medallion-enter {
          animation: riseSettle 1100ms cubic-bezier(0.22, 1, 0.36, 1) forwards, emberGlow 5000ms ease-in-out 1100ms infinite;
        }
        .mist-layer {
          animation: mistDrift 48s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .medallion-enter, .mist-layer { animation: none; }
        }
      `}</style>

      <div className="relative w-full h-[68vh] md:h-[88vh] min-h-[460px] md:min-h-[620px] overflow-hidden shadow-2xl bg-[#1B2A3D] select-none flex items-center justify-center">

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
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[2500ms] ease-in-out ${zClass} ${opacityClass}`}
            ></div>
          );
        })}

        {/* Single considered vignette: dusk-aarti mood — cool at the top, warm ember glow low where the diyas would be */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B2A3D]/75 via-black/25 to-[#8B2635]/25 pointer-events-none z-20"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-20"></div>

        {/* Low, slow-drifting mist — the valley at dusk, real ambient motion instead of a decorative spin */}
        <div className="mist-layer absolute -inset-x-10 bottom-0 h-1/4 bg-gradient-to-t from-white/10 via-white/5 to-transparent blur-2xl pointer-events-none z-20"></div>

        {/* Title */}
        <div
          className="absolute top-[12%] md:top-[15%] inset-x-0 text-center flex flex-col items-center z-40 px-4 pointer-events-none transition-transform duration-75 will-change-transform"
          style={{
            transform: `translateY(${parallaxY}px)`,
            opacity: parallaxOpacity
          }}
        >
          <h1 className="font-serif font-extrabold text-2xl md:text-5xl text-[#E8890C] drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)] tracking-wide pointer-events-auto">
            {lang === 'hi' ? 'सौम्य काशी ब्राह्मण सभा' : 'Saumya Kashi Brahman Sabha'}
          </h1>

          <div className="flex items-center mt-3 md:mt-4 pointer-events-auto">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#B8935A]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8935A] mx-2"></div>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-[#B8935A]"></div>
          </div>

          <p className="text-[10px] md:text-sm text-[#F0E6D2] uppercase font-black tracking-[0.2em] mt-2 md:mt-3 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] pointer-events-auto">
            {lang === 'hi' ? 'उत्तरकाशी, उत्तराखंड' : 'Uttarkashi, Uttarakhand'}
          </p>
        </div>

        {/* Medallion: still, unveiled once, softly breathing — not spinning */}
        <div className="relative w-36 h-36 md:w-52 md:h-52 z-30">
          <div
            className={`w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_35%,_#2c251e_0%,_#0a0806_100%)] border-[5px] border-double border-[#B8935A] flex items-center justify-center overflow-hidden ${
              mounted ? 'medallion-enter' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-2 border border-[#B8935A]/35 rounded-full"></div>
            <img src={logo} alt="Temple Logo" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Bottom marker: a real place, not a timestamp */}
        <div className="absolute bottom-4 right-4 z-20 hidden md:flex items-center gap-1.5">
          <span className="text-[9px] text-[#F0E6D2]/80 uppercase tracking-widest font-sans font-bold drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.9)]">
            {lang === 'hi' ? 'गंगोत्री का प्रवेशद्वार' : 'Gateway to Gangotri'}
          </span>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;