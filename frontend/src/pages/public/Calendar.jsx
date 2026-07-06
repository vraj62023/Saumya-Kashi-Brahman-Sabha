import React, { useEffect, useState } from 'react';
import { eventAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { ChevronLeft, ChevronRight, CheckSquare } from 'lucide-react';
import bg2 from '../../assets/bg2.jpg';

const CalendarPage = () => {
  const { lang, t } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date('2026-05-01')); // Starts on May 2026 matching the user sketch
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDayEvents, setSelectedDayEvents] = useState([]);
  const [selectedDateKey, setSelectedDateKey] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1; // 1-indexed for backend API

  const monthNames = [
    'जनवरी (January)', 'फरवरी (February)', 'मार्च (March)', 'अप्रैल (April)',
    'मई (May)', 'जून (June)', 'जुलाई (July)', 'अगस्त (August)',
    'सितंबर (September)', 'अक्टूबर (October)', 'नवंबर (November)', 'दिसंबर (December)'
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await eventAPI.getByMonth(year, month);
        setEvents(data);
        setSelectedDayEvents([]);
        setSelectedDateKey(null);
      } catch (err) {
        console.error(err);
        setError('कैलेंडर लोड करने में त्रुटि हुई।');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [year, month]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, currentDate.getMonth() + 1, 1));
  };

  const getDaysInMonth = (y, m) => new Date(y, m, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m - 1, 1).getDay();

  const totalDays = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  const daysArray = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  for (let d = 1; d <= totalDays; d++) {
    daysArray.push(d);
  }

  const getEventsForDay = (dayNum) => {
    if (!dayNum) return [];
    return events.filter(e => {
      const eDate = new Date(e.date);
      return eDate.getDate() === dayNum && eDate.getMonth() + 1 === month && eDate.getFullYear() === year;
    });
  };

  const handleDayClick = (dayNum) => {
    if (!dayNum) return;
    const dayEvs = getEventsForDay(dayNum);
    setSelectedDayEvents(dayEvs);
    setSelectedDateKey(dayNum);
  };

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="py-4">
      <PageBanner
        title={t('calTitle')}
        description={t('calDesc')}
        bgImage={bg2}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Monthly Grid */}
        <div className="lg:col-span-6 w-full">
          <Card className="p-6 bg-white border border-stone-200">
            {/* Navigation Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={handlePrevMonth}
                className="p-2 border border-stone-200 rounded-lg hover:bg-cream hover:text-saffron transition-all cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <h3 className="text-lg md:text-xl font-bold font-serif text-stone-850">
                {monthNames[currentDate.getMonth()]} {year}
              </h3>
              <button
                onClick={handleNextMonth}
                className="p-2 border border-stone-200 rounded-lg hover:bg-cream hover:text-saffron transition-all cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Weekdays header */}
            <div className="grid grid-cols-7 gap-2 mb-4 text-center font-bold text-stone-400 text-xs md:text-sm">
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            {loading ? (
              <Loader size="small" className="py-12" />
            ) : error ? (
              <ErrorState message={error} />
            ) : (
              <div className="grid grid-cols-7 gap-2">
                {daysArray.map((day, idx) => {
                  const dayEvents = getEventsForDay(day);
                  const hasFasting = dayEvents.some(e => e.type === 'fasting');
                  const hasFestival = dayEvents.some(e => e.type === 'festival');
                  const isSelected = selectedDateKey === day;

                  let cellClass = 'aspect-square flex items-center justify-center rounded-lg text-xs md:text-sm font-semibold relative transition-all ';
                  
                  if (!day) {
                    cellClass += 'bg-transparent text-transparent pointer-events-none';
                  } else {
                    cellClass += 'cursor-pointer hover:bg-cream-light ';
                    
                    if (isSelected) {
                      cellClass += 'bg-saffron text-white ring-2 ring-saffron/20 ';
                    } else if (hasFasting) {
                      cellClass += 'border-2 border-saffron text-saffron bg-saffron/5 ';
                    } else if (hasFestival) {
                      cellClass += 'border-2 border-brass text-brass-dark bg-brass/5 ';
                    } else {
                      cellClass += 'bg-stone-50 text-stone-700 ';
                    }
                  }

                  return (
                    <div
                      key={idx}
                      onClick={() => handleDayClick(day)}
                      className={cellClass}
                    >
                      {day}
                      {day && dayEvents.length > 0 && !isSelected && (
                        <span className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${hasFasting ? 'bg-saffron' : 'bg-brass'}`}></span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            
            {/* Small Legend */}
            <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-stone-100 text-xs font-semibold text-stone-500 font-sans">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-saffron/5 border border-saffron inline-block"></span>
                <span>{t('legendFasting')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-brass/5 border border-brass inline-block"></span>
                <span>{t('legendFestival')}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right: Detailed List Sheet */}
        <div className="lg:col-span-6 w-full">
          <Card className="p-6 bg-white border border-stone-200">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
              <h3 className="text-lg font-bold font-serif text-stone-850">
                {selectedDateKey 
                  ? `${t('dayDetails')} ${selectedDateKey}` 
                  : `${monthNames[currentDate.getMonth()].split(' ')[0]} ${t('monthEvents')}`}
              </h3>
              {selectedDateKey && (
                <button
                  onClick={() => setSelectedDateKey(null)}
                  className="text-xs text-saffron hover:underline font-bold border-none bg-transparent cursor-pointer font-sans"
                >
                  {t('showMonth')}
                </button>
              )}
            </div>

            {loading ? (
              <Loader size="small" />
            ) : (
              <div className="flex flex-col gap-4">
                {selectedDateKey ? (
                  selectedDayEvents.length === 0 ? (
                    <div className="text-center text-stone-400 py-10 font-serif italic text-sm">
                      {t('noDayEvents')}
                    </div>
                  ) : (
                    selectedDayEvents.map(event => (
                      <div key={event._id} className="flex gap-4 items-start p-4 bg-cream-light/40 rounded-xl border border-stone-200">
                        <div className="p-2 bg-green-100 text-green-700 rounded-lg shrink-0">
                          <CheckSquare size={20} />
                        </div>
                        <div>
                          <span className="text-stone-850 font-bold text-base font-serif block">
                            {event.title}
                          </span>
                          <span className="text-xs text-saffron font-bold font-sans mt-0.5 block">
                            {new Date(event.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                          </span>
                          <p className="text-stone-600 text-xs md:text-sm mt-2 leading-relaxed">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    ))
                  )
                ) : (
                  events.length === 0 ? (
                    <EmptyState message={t('noEvents')} />
                  ) : (
                    events.map(event => (
                      <div key={event._id} className="flex gap-4 items-start p-4 bg-cream-light/20 rounded-xl border border-stone-100 hover:bg-cream-light/40 transition-colors">
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0">
                          <CheckSquare size={20} />
                        </div>
                        <div>
                          <span className="text-stone-850 font-bold text-base font-serif block leading-snug">
                            {event.title}
                          </span>
                          <span className="text-xs text-saffron font-bold font-sans mt-0.5 block">
                            {new Date(event.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </span>
                          <p className="text-stone-600 text-xs md:text-sm mt-2 leading-relaxed">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    ))
                  )
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
