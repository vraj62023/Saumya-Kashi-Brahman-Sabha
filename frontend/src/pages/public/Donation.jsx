import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import { Copy, Check, HeartHandshake } from 'lucide-react';

const DonationPage = () => {
  const { lang, t } = useLanguage();
  const [donationInfo, setDonationInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedField, setCopiedField] = useState('');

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

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  if (loading) return <Loader size="large" />;
  if (!donationInfo) return null;

  return (
    <div className="py-4 text-center">
      <PageBanner
        title={t('donTitle')}
        description={t('donDesc')}
        bgImage="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80"
      />

      <div className="max-w-4xl mx-auto px-4 flex flex-col gap-8 text-left">
        {/* Sanskrit Quote Panel */}
        <Card className="p-6 md:p-8 bg-gradient-to-r from-saffron/5 via-brass/10 to-saffron/5 border-2 border-brass/40 text-center rounded-2xl shadow-sm">
          <span className="text-3xl block mb-3 text-saffron">🕉️</span>
          <p className="font-serif font-bold text-stone-800 text-xl md:text-2xl leading-relaxed mb-4">
            {t('donQuote')} <br />
            <span className="text-sm md:text-base text-stone-600 block mt-2.5 font-sans font-medium">
              {t('donQuoteMeaning')}
            </span>
          </p>
          <div className="w-16 h-0.5 bg-brass mx-auto mb-4"></div>
          <p className="font-serif italic text-stone-500 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            {t('donQuoteDesc')}
          </p>
        </Card>

        {/* Why Donate Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4 border-b border-stone-250/20">
          <div>
            <h4 className="font-serif font-bold text-stone-850 text-xl md:text-2xl mb-4">
              {t('donSankalp')}
            </h4>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-4 font-sans">
              {t('donSankalpDesc')}
            </p>
            <ul className="list-none flex flex-col gap-2.5 font-medium text-stone-700 text-sm md:text-base font-sans">
              <li className="flex items-center gap-2">
                <span className="text-saffron font-bold">✔</span> {lang === 'hi' ? 'मंदिर निर्माण एवं परिसर संवर्धन' : 'Temple construction and extension'}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-saffron font-bold">✔</span> {lang === 'hi' ? 'नित्य साधु-संत एवं निर्धन भोजन (भंडारा)' : 'Daily saint and needy food distribution'}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-saffron font-bold">✔</span> {lang === 'hi' ? 'वेद एवं संस्कृत पाठशाला संचालन सहयोग' : 'Vedic and Sanskrit school operations'}
              </li>
            </ul>
          </div>

          {/* Current Yagya Details */}
          <Card className="p-6 bg-white border border-saffron/30 shadow-md border-t-4 border-t-saffron">
            <span className="text-xs text-saffron font-bold uppercase tracking-wider block mb-1 font-sans">
              {t('donActiveProject')}
            </span>
            <h4 className="font-serif font-bold text-stone-800 text-lg mb-3">
              {t('donActiveTitle')}
            </h4>
            <p className="text-stone-600 text-sm leading-relaxed mb-5 font-sans">
              {donationInfo.currentYagyaDescription}
            </p>
            <div className="p-3 bg-cream rounded-lg border border-stone-150 flex items-center justify-center gap-2 font-serif text-stone-700 text-xs md:text-sm font-bold">
              <HeartHandshake size={18} className="text-saffron animate-pulse shrink-0" />
              <span>{t('donSecured')}</span>
            </div>
          </Card>
        </div>

        {/* Banking and QR Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start py-4 font-sans">
          {/* Bank Transfer Details */}
          <div className="md:col-span-7 flex flex-col gap-4 w-full">
            <Card className="p-6 bg-white border border-stone-200">
              <h4 className="font-serif font-bold text-stone-850 text-lg mb-4 border-b border-stone-100 pb-2">
                🏦 {t('bankTransfer')}
              </h4>
              <div className="flex flex-col gap-3.5 text-sm">
                <div className="flex justify-between border-b border-stone-100 pb-2 items-center">
                  <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'नाम' : 'Holder'}:</span>
                  <span className="text-stone-800 font-bold font-serif text-right text-xs md:text-sm">{donationInfo.accountHolderName}</span>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2 items-center">
                  <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'खाता संख्या' : 'Account No'}:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-stone-850 font-mono font-bold text-sm select-all">{donationInfo.accountNumber}</span>
                    <button
                      onClick={() => handleCopy(donationInfo.accountNumber, 'acc')}
                      className="p-1 text-stone-500 hover:text-saffron transition-all border-none bg-transparent cursor-pointer"
                    >
                      {copiedField === 'acc' ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between border-b border-stone-100 pb-2 items-center">
                  <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'बैंक' : 'Bank'}:</span>
                  <span className="text-stone-800 font-bold text-xs md:text-sm font-serif">{donationInfo.bankName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">IFSC:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-stone-855 font-mono font-bold text-sm select-all">{donationInfo.ifscCode}</span>
                    <button
                      onClick={() => handleCopy(donationInfo.ifscCode, 'ifsc')}
                      className="p-1 text-stone-500 hover:text-saffron transition-all border-none bg-transparent cursor-pointer"
                    >
                      {copiedField === 'ifsc' ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white border border-stone-200">
              <h4 className="font-serif font-bold text-stone-850 text-lg mb-4 border-b border-stone-100 pb-2">
                📱 {t('upiTransfer')}
              </h4>
              <span className="text-xs text-stone-400 font-bold block mb-1.5 font-sans">BHIM / GPay / PhonePe / Paytm</span>
              <div className="flex items-center justify-between bg-stone-50 border border-stone-200 p-2.5 rounded-lg">
                <span className="text-stone-800 font-mono font-bold select-all text-sm">{donationInfo.upiId}</span>
                <button
                  onClick={() => handleCopy(donationInfo.upiId, 'upi')}
                  className="p-1 text-stone-500 hover:text-saffron transition-all border-none bg-transparent cursor-pointer"
                >
                  {copiedField === 'upi' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                </button>
              </div>
            </Card>
          </div>

          {/* QR Code display */}
          <div className="md:col-span-5 flex flex-col items-center w-full">
            {donationInfo.qrImageUrl ? (
              <Card className="p-5 bg-white border border-stone-200 flex flex-col items-center shadow-lg w-full max-w-[280px]">
                <span className="text-xs text-stone-400 font-bold uppercase tracking-wider mb-2 font-sans">{t('scanToPay')}</span>
                <img
                  src={donationInfo.qrImageUrl}
                  alt="UPI QR Code"
                  className="w-48 h-48 object-contain mb-3"
                />
                <span className="text-stone-800 font-mono font-bold text-xs select-all text-center max-w-[240px] truncate">
                  {donationInfo.upiId}
                </span>
              </Card>
            ) : (
              <div className="p-8 bg-white rounded-2xl shadow-inner border-2 border-dashed border-stone-200 text-center flex flex-col items-center justify-center w-full max-w-[280px] min-h-[280px]">
                <span className="text-5xl text-saffron mb-3 animate-pulse">🪔</span>
                <span className="text-sm text-stone-400 font-bold font-sans">
                  {lang === 'hi' ? 'क्यूआर कोड अनुपलब्ध' : 'QR code unavailable'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Thank you banner */}
        <Card className="p-6 bg-gradient-to-r from-stone-900 to-stone-800 border-none text-white text-center rounded-2xl shadow-md mt-4">
          <span className="text-2xl block mb-2">🙏</span>
          <h4 className="font-serif font-bold text-lg mb-1">{t('donThankYouTitle')}</h4>
          <p className="text-stone-400 text-xs md:text-sm font-sans max-w-xl mx-auto leading-relaxed">
            {t('donThankYouDesc')}
          </p>
        </Card>
      </div>
    </div>
  );
};

export default DonationPage;
