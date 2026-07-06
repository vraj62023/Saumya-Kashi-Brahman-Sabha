import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { Copy, Check } from 'lucide-react';

const DonateSection = () => {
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

  if (loading) return <Loader size="small" />;
  if (!donationInfo) return null;

  return (
    <section className="py-10 border-b border-stone-250/20 font-sans">
      <div className="max-w-4xl mx-auto px-2">
        <h4 className="font-serif font-bold text-stone-850 text-xl text-center mb-8">
          {t('bankUpiTitle')}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* UPI Card */}
          <Card className="p-6 bg-white border border-stone-150">
            <h5 className="font-bold text-stone-850 text-sm md:text-base border-b border-stone-100 pb-2.5 mb-4 flex items-center justify-between font-serif">
              <span>{t('upiTransfer')}</span>
              <span className="text-[10px] text-saffron uppercase font-bold tracking-widest font-sans">Immediate</span>
            </h5>
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-xs text-stone-450 font-bold block mb-1.5 font-sans">BHIM / GooglePay / PhonePe UPI ID</span>
                <div className="flex items-center justify-between bg-stone-50 border border-stone-200 p-2.5 rounded-lg">
                  <span className="text-stone-800 font-mono font-bold select-all text-sm">{donationInfo.upiId}</span>
                  <button
                    onClick={() => handleCopy(donationInfo.upiId, 'upi')}
                    className="p-1 text-stone-500 hover:text-saffron transition-all border-none bg-transparent cursor-pointer"
                  >
                    {copiedField === 'upi' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed font-sans mt-2 text-left">
                {lang === 'hi'
                  ? '* दान करने के उपरांत आप देव संपर्क सूत्र पर रसीद साझा कर सकते हैं ताकि मंदिर समिति आपका धन्यवाद पत्र प्रेषित कर सके।'
                  : '* Please share the transaction receipt with the temple office to receive an official acknowledgment letter.'}
              </p>
            </div>
          </Card>

          {/* Bank Card */}
          <Card className="p-6 bg-white border border-stone-150">
            <h5 className="font-bold text-stone-855 text-sm md:text-base border-b border-stone-100 pb-2.5 mb-4 font-serif">
              {t('bankTransfer')}
            </h5>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between border-b border-stone-100 pb-1.5 items-center">
                <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'नाम' : 'Holder'}:</span>
                <span className="text-stone-800 font-bold font-serif text-right text-xs md:text-sm">{donationInfo.accountHolderName}</span>
              </div>
              <div className="flex justify-between border-b border-stone-100 pb-1.5 items-center">
                <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'खाता संख्या' : 'A/C No'}:</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-stone-800 font-bold font-mono text-sm">{donationInfo.accountNumber}</span>
                  <button
                    onClick={() => handleCopy(donationInfo.accountNumber, 'acc')}
                    className="p-1 text-stone-500 hover:text-saffron transition-all border-none bg-transparent cursor-pointer"
                  >
                    {copiedField === 'acc' ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              <div className="flex justify-between border-b border-stone-100 pb-1.5 items-center">
                <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">{lang === 'hi' ? 'बैंक' : 'Bank'}:</span>
                <span className="text-stone-800 font-bold text-xs md:text-sm">{donationInfo.bankName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-400 font-bold text-xs uppercase tracking-wider font-sans">IFSC:</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-stone-850 font-bold font-mono text-sm">{donationInfo.ifscCode}</span>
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
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
