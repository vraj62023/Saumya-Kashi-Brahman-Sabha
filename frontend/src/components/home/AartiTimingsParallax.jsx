import React, { useEffect, useState } from 'react';
import { templeAPI, eventAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Calendar, Clock } from 'lucide-react';
import Loader from '../common/Loader';

const AartiTimingsParallax = () => {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [info, setInfo] = useState(null);
  const [nextEvent, setNextEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const [infoRes, eventsRes] = await Promise.all([
          templeAPI.getInfo(),
          eventAPI.getAll()
        ]);
        setInfo(infoRes.data);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = eventsRes.data
          .filter(e => new Date(e.date) >= today)
          .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
        setNextEvent(upcoming);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  if (loading) return null;

  const aarti = info?.aartiTimings || { morning: '6:00 AM', evening: '6:30 PM' };

  return (
    <div className="relative w-full overflow-hidden select-none">
      {/* Parallax Container with fixed background image */}
      <div 
        className="w-full py-20 md:py-28 bg-fixed bg-cover bg-center flex flex-col items-center justify-center text-center relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80')`
        }}
      >
        {/* Shading gets darker as you scroll down to blend seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/65 via-black/45 to-stone-950/95 z-0"></div>

        {/* Content wrapper */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-white flex flex-col items-center gap-6 w-full">
          
          {/* Sanskrit Sloka */}
          <div className="mb-2">
            <span className="text-saffron font-serif text-2xl md:text-3xl font-extrabold tracking-wide drop-shadow-[0_2.5px_4px_rgba(0,0,0,0.95)] block">
              “सत्यं शिवं सुन्दरम्”
            </span>
            <span className="text-stone-300 font-sans text-xs uppercase font-bold tracking-widest mt-1 block drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.9)]">
              {lang === 'hi' ? 'गंगा तट, उत्तरकाशी' : 'Ganges Bank, Uttarkashi'}
            </span>
          </div>

          <div className="w-24 h-0.5 bg-brass/65 rounded shadow-sm"></div>

          {/* Timings & Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mt-4">
            
            {/* Card 1: Darshan & Aarti Times */}
            <div className="bg-stone-950/75 backdrop-blur-[2.5px] p-6 rounded-2xl border border-brass/20 text-left flex flex-col gap-5 shadow-[0_10px_25px_rgba(0,0,0,0.6)]">
              <h4 className="font-serif font-bold text-brass text-base md:text-lg border-b border-white/10 pb-2 flex items-center gap-2">
                <Clock size={18} className="text-saffron" />
                <span>{lang === 'hi' ? 'दैनिक आरती व दर्शन समय' : 'Daily Aarti & Darshan Timings'}</span>
              </h4>

              <div className="flex flex-col gap-3 font-sans text-xs md:text-sm text-stone-200">
                <div>
                  <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px] block mb-0.5">
                    {lang === 'hi' ? 'दर्शन स्लॉट' : 'Darshan Hours'}
                  </span>
                  <p className="font-bold text-white">06:00 AM {lang === 'hi' ? 'से' : 'to'} 12:00 PM</p>
                  <p className="text-[10px] text-stone-500 font-normal italic my-0.5">
                    {lang === 'hi' ? '— दोपहर पट बंद (12:00 PM से 04:00 PM) —' : '— Midday Closed (12:00 PM to 04:00 PM) —'}
                  </p>
                  <p className="font-bold text-white">04:00 PM {lang === 'hi' ? 'से' : 'to'} 09:00 PM</p>
                </div>

                <div className="w-full h-px bg-white/5 my-1"></div>

                <div>
                  <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px] block mb-0.5">
                    {lang === 'hi' ? 'आरती समय' : 'Aarti Timings'}
                  </span>
                  <div className="flex justify-between font-bold text-saffron">
                    <span>{lang === 'hi' ? 'मंगला आरती:' : 'Mangal Aarti:'}</span>
                    <span className="text-white">{aarti.morning}</span>
                  </div>
                  <div className="flex justify-between font-bold text-saffron mt-0.5">
                    <span>{lang === 'hi' ? 'संध्या आरती:' : 'Sandhya Aarti:'}</span>
                    <span className="text-white">{aarti.evening}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Next Festival Info */}
            <div className="bg-stone-950/75 backdrop-blur-[2.5px] p-6 rounded-2xl border border-brass/20 text-left flex flex-col justify-between shadow-[0_10px_25px_rgba(0,0,0,0.6)]">
              <div className="flex flex-col gap-4">
                <h4 className="font-serif font-bold text-brass text-base md:text-lg border-b border-white/10 pb-2 flex items-center gap-2">
                  <Calendar size={18} className="text-saffron" />
                  <span>{t('nextFestival')}</span>
                </h4>

                {nextEvent ? (
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-saffron/10 text-saffron border border-saffron/20 rounded-xl flex flex-col items-center justify-center font-bold leading-none w-12 h-12 shrink-0 font-sans">
                      <span className="text-base font-serif">{new Date(nextEvent.date).getDate()}</span>
                      <span className="text-[7.5px] uppercase mt-0.5 font-bold">
                        {new Date(nextEvent.date).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-US', { month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-white font-bold text-sm md:text-base font-serif block leading-snug">
                        {nextEvent.title}
                      </span>
                      <span className="text-[10px] text-stone-400 font-bold block mt-1 font-sans">
                        {new Date(nextEvent.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                      <p className="text-stone-300 text-xs mt-2 line-clamp-3 leading-relaxed font-sans">
                        {nextEvent.description}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-stone-400 text-xs italic font-serif">
                    {lang === 'hi' ? 'कोई आगामी उत्सव नहीं पाया गया।' : 'No upcoming festivals found.'}
                  </p>
                )}
              </div>

              {nextEvent && (
                <button
                  onClick={() => navigate('/calendar')}
                  className="text-saffron font-bold text-xs flex items-center gap-1 mt-4 hover:underline border-none bg-transparent cursor-pointer font-sans"
                >
                  <span>{lang === 'hi' ? 'त्योहार कैलेंडर देखें' : 'View Festival Calendar'}</span>
                  <ChevronRight size={13} className="text-saffron mt-0.5" />
                </button>
              )}
            </div>

          </div>

          <div className="w-24 h-0.5 bg-brass/65 rounded shadow-sm mt-4"></div>

          {/* Guidelines */}
          <p className="text-stone-400 text-xs md:text-sm font-semibold max-w-md text-center leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] font-sans">
            {lang === 'hi' 
              ? 'सौम्य काशी ब्राह्मण सभा द्वारा सभी भक्तों के लिए दर्शन एवं आरती पूर्णतः निःशुल्क हैं।' 
              : 'All Darshan slot access and Aarti participation are completely free of charge for all devotees.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AartiTimingsParallax;
