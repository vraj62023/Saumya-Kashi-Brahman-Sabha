import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { useNavigate } from 'react-router-dom';
import { HeartHandshake } from 'lucide-react';

const ContributionSection = () => {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const [donationInfo, setDonationInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonation = async () => {
      try {
        const { data } = await templeAPI.getDonation();
        setDonationInfo(data);
      } catch (err) {
        console.error('Failed to load donation details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonation();
  }, []);

  if (loading) return <Loader size="small" />;

  return (
    <section className="py-10 border-b border-stone-250/20">
      <div className="bg-gradient-to-br from-amber-500/5 via-saffron/5 to-cream-light rounded-2xl p-6 md:p-10 border border-stone-200">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Text */}
          <div className="md:col-span-8 text-left">
            <span className="text-saffron font-bold text-xs uppercase tracking-widest block mb-1.5 font-sans">
              {t('contributionSub')}
            </span>
            <h3 className="font-serif font-bold text-stone-850 text-2xl md:text-3xl mb-4 leading-tight">
              {t('contributionTitle')}
            </h3>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-6 font-sans">
              {lang === 'hi' 
                ? (donationInfo?.currentYagyaDescription || t('contributionDesc'))
                : (donationInfo?.currentYagyaDescription || t('contributionDesc'))
              }
            </p>
            <button
              onClick={() => navigate('/donation')}
              className="px-6 py-3 bg-saffron hover:bg-amber-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-md hover:shadow-saffron/25 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-sm border-none font-sans"
            >
              <HeartHandshake size={18} />
              <span>{t('donateDetailsBtn')}</span>
            </button>
          </div>

          {/* Right QR Preview card */}
          <div className="md:col-span-4 flex justify-center">
            {donationInfo?.qrImageUrl ? (
              <Card className="p-4 bg-white border border-stone-200 flex flex-col items-center max-w-[200px] shadow-md">
                <img
                  src={donationInfo.qrImageUrl}
                  alt="UPI QR Code"
                  className="w-36 h-36 object-contain mb-2"
                />
                <span className="text-[10px] text-stone-500 font-bold tracking-wider font-sans select-all">
                  {donationInfo.upiId}
                </span>
              </Card>
            ) : (
              <div className="p-8 bg-white rounded-2xl shadow-inner border-2 border-dashed border-stone-200 text-center flex flex-col items-center justify-center max-w-[200px] h-[200px]">
                <span className="text-3xl text-saffron mb-2 animate-pulse">🪔</span>
                <span className="text-xs text-stone-400 font-bold font-sans">
                  {lang === 'hi' ? 'स्कैन करें' : 'Scan to Donate'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContributionSection;
