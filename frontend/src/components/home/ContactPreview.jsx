import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import SectionTitle from '../common/SectionTitle';
import Loader from '../common/Loader';
import { MapPin, Phone, Mail } from 'lucide-react';
import Card from '../common/Card';

const ContactPreview = () => {
  const { lang, t } = useLanguage();
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const { data } = await templeAPI.getInfo();
        setInfo(data);
      } catch (err) {
        console.error('Failed to load contact info', err);
      } finally {
        setLoading(false);
      }
    };
    fetchInfo();
  }, []);

  if (loading) return <Loader size="small" />;
  if (!info) return null;

  return (
    <section className="py-10 font-sans">
      <SectionTitle
        title={t('contactTitle')}
        subtitle={lang === 'hi' ? 'स्थान एवं मार्ग' : 'Location Map'}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Contact details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <Card className="p-6 bg-white border border-stone-150 flex-grow flex flex-col justify-center text-left">
            <h4 className="font-serif font-bold text-stone-850 text-lg mb-4 border-b border-stone-100 pb-2">
              {t('contactSub')}
            </h4>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-saffron/10 text-saffron rounded-full shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold block mb-0.5">{t('address')}</span>
                  <p className="text-stone-700 text-sm font-semibold leading-relaxed">
                    {lang === 'hi' ? info.address : 'Ganga Marg, Bhatwari Road, near Kashi Vishwanath Temple, Uttarkashi, Uttarakhand 249193'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-saffron/10 text-saffron rounded-full shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold block mb-0.5">{t('phone')}</span>
                  <a href={`tel:${info.phone || '+919876543210'}`} className="text-stone-700 text-sm font-bold hover:underline font-mono">
                    {info.phone || '+91-9876543210'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-saffron/10 text-saffron rounded-full shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-xs text-stone-400 font-bold block mb-0.5">Email</span>
                  <a href={`mailto:${info.email || 'info@uttarkashimandir.org'}`} className="text-stone-700 text-sm font-bold hover:underline font-mono">
                    {info.email || 'info@uttarkashimandir.org'}
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Embedded Map */}
        <div className="lg:col-span-7 h-[300px] lg:h-auto rounded-xl overflow-hidden shadow-md border-2 border-stone-100 min-h-[300px]">
          <iframe
            src={info.mapCoordinatesUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
