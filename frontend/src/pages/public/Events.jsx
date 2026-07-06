import React, { useEffect, useState } from 'react';
import { eventAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import Button from '../../components/common/Button';
import { Bell, Calendar, Eye } from 'lucide-react';

const Events = () => {
  const { lang, t } = useLanguage();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await eventAPI.getAll();
      const sorted = data.sort((a, b) => new Date(a.date) - new Date(b.date));
      setEvents(sorted);
    } catch (err) {
      console.error(err);
      setError(lang === 'hi' ? 'कार्यक्रम सूची लोड करने में त्रुटि हुई।' : 'Failed to load events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  if (loading) return <Loader size="large" />;
  if (error) return <ErrorState message={error} onRetry={fetchEvents} />;

  return (
    <div className="py-4 text-left">
      <PageBanner
        title={t('eventTitle')}
        description={t('eventDesc')}
        bgImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80"
      />

      {events.length === 0 ? (
        <EmptyState message={t('noEventsRecorded')} icon={Bell} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            return (
              <Card key={event._id} className="flex flex-col h-full bg-white border border-stone-200">
                {/* Image header */}
                <div className="aspect-video w-full bg-stone-100 relative overflow-hidden">
                  {event.image ? (
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-stone-300 gap-2 bg-gradient-to-br from-saffron/10 to-brass/10">
                      <span className="text-4xl">🔔</span>
                    </div>
                  )}
                  <span className={`absolute top-3 right-3 text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wider font-sans text-white
                    ${event.type === 'fasting' ? 'bg-saffron' : event.type === 'festival' ? 'bg-brass-dark' : 'bg-crimson'}
                  `}>
                    {event.type}
                  </span>
                </div>

                {/* Details body */}
                <div className="p-5 flex flex-col flex-grow font-sans">
                  <span className="text-xs text-stone-400 font-bold flex items-center gap-1.5 mb-1.5 font-sans">
                    <Calendar size={12} className="text-saffron" />
                    {new Date(event.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  <h4 className="font-serif font-bold text-stone-800 text-lg leading-tight mb-2">
                    {event.title}
                  </h4>
                  <p className="text-stone-500 text-xs md:text-sm leading-relaxed mb-4 line-clamp-3">
                    {event.description}
                  </p>
                  
                  <div className="mt-auto pt-2">
                    <Button 
                      variant="secondary" 
                      className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <Eye size={14} />
                      <span>{t('readMore')}</span>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Details Dialog */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl border border-stone-200 max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="aspect-video w-full bg-stone-100 relative shrink-0">
              {selectedEvent.image ? (
                <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-saffron/15 to-brass/15">
                  🔔
                </div>
              )}
            </div>
            <div className="p-6 overflow-y-auto">
              <span className="text-[10px] text-saffron font-bold uppercase tracking-wider block mb-1 font-sans">
                {selectedEvent.type}
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-serif text-stone-850 leading-tight mb-3">
                {selectedEvent.title}
              </h3>
              <span className="text-xs text-stone-400 font-bold block mb-4 font-sans">
                {new Date(selectedEvent.date).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-line font-sans">
                {selectedEvent.description || (lang === 'hi' ? 'कोई विवरण उपलब्ध नहीं है।' : 'No details available.')}
              </p>
              <div className="mt-6 flex justify-end font-sans">
                <Button variant="primary" onClick={() => setSelectedEvent(null)} className="py-2 px-5 text-sm border-none">
                  {t('close')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
