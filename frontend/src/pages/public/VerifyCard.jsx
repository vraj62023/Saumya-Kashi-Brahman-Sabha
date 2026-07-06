import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { devoteeAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import { ShieldCheck, User, MapPin, Calendar, Heart, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const VerifyCard = () => {
  const { devoteeId } = useParams();
  const { lang } = useLanguage();
  const [devotee, setDevotee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVerification = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await devoteeAPI.verify(devoteeId);
        setDevotee(data);
      } catch (err) {
        console.error(err);
        setError(
          lang === 'hi' 
            ? 'यह देव कार्ड अमान्य है अथवा इस नाम से कोई पंजीकरण नहीं है।' 
            : 'Invalid Devotee ID. This membership record is not authenticated.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (devoteeId) {
      fetchVerification();
    }
  }, [devoteeId, lang]);

  if (loading) return <div className="py-20"><Loader size="large" /></div>;

  return (
    <div className="py-12 flex items-center justify-center min-h-[70vh] font-sans px-4">
      {error ? (
        <Card className="max-w-md w-full p-8 text-center bg-white border-t-4 border-t-crimson shadow-xl">
          <div className="w-16 h-16 bg-red-50 text-crimson rounded-full flex items-center justify-center mx-auto mb-5">
            <AlertTriangle size={32} />
          </div>
          <h3 className="font-serif font-bold text-stone-850 text-xl mb-3">
            {lang === 'hi' ? 'सत्यापन विफल' : 'Verification Failed'}
          </h3>
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            {error}
          </p>
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-lg text-sm transition-all"
          >
            {lang === 'hi' ? 'मुख्य पृष्ठ पर जाएँ' : 'Back to Home'}
          </Link>
        </Card>
      ) : devotee ? (
        <Card className="max-w-md w-full p-8 bg-white border-[6px] border-brass border-double shadow-2xl relative text-left">
          
          {/* Subtle watermarks */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none"></div>
          
          {/* Top verified badge header */}
          <div className="flex flex-col items-center text-center border-b border-stone-100 pb-5 mb-5 relative z-10">
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-3 ring-4 ring-green-50">
              <ShieldCheck size={32} />
            </div>
            <span className="text-[10px] bg-green-100 text-green-800 font-bold uppercase tracking-widest px-3 py-1 rounded-full font-sans">
              {lang === 'hi' ? 'सत्यापित देव कार्ड' : 'Verified Devotee ID'}
            </span>
            <h3 className="font-serif font-extrabold text-stone-850 text-lg mt-3 leading-none">
              {lang === 'hi' ? 'श्री सौम्य काशी ब्राह्मण सभा' : 'Shri Saumya Kashi Brahman Sabha'}
            </h3>
            <span className="text-[9px] text-stone-400 font-bold uppercase tracking-widest mt-1 block">
              Uttarkashi, Uttarakhand
            </span>
          </div>

          {/* Devotee Info */}
          <div className="flex gap-5 items-start mb-6 relative z-10">
            <div className="w-20 h-24 bg-stone-50 border border-stone-300 rounded overflow-hidden flex items-center justify-center text-stone-300 shrink-0 shadow-inner">
              {devotee.avatar ? (
                <img src={devotee.avatar} alt="Devotee Avatar" className="w-full h-full object-cover" />
              ) : (
                <User size={36} />
              )}
            </div>
            <div className="flex flex-col gap-2.5 text-xs text-stone-700">
              <div>
                <span className="text-[9px] text-stone-400 font-bold block uppercase tracking-wider">{lang === 'hi' ? 'नाम (Name)' : 'Name'}</span>
                <span className="font-bold text-stone-850 font-serif text-base">{devotee.fullName}</span>
              </div>
              <div>
                <span className="text-[9px] text-stone-400 font-bold block uppercase tracking-wider">{lang === 'hi' ? 'पिता (Father)' : 'Father'}</span>
                <span className="font-semibold text-stone-800 font-serif text-sm">{devotee.fathersName}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-stone-100 pt-5 font-medium relative z-10 text-stone-600 text-xs">
            <div className="flex items-center gap-3">
              <ShieldCheck size={16} className="text-saffron shrink-0" />
              <div>
                <span className="text-[9px] text-stone-400 font-bold block uppercase tracking-wider">Devotee ID</span>
                <span className="font-mono font-bold text-stone-850 text-sm">{devotee.devoteeId}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-saffron shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-stone-400 font-bold block uppercase tracking-wider">Address</span>
                <span className="text-stone-700 leading-relaxed font-sans">{devotee.address}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-saffron shrink-0" />
              <div>
                <span className="text-[9px] text-stone-400 font-bold block uppercase tracking-wider">Registration Date</span>
                <span className="text-stone-700 font-mono">{new Date(devotee.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Verification Declaration */}
          <div className="bg-cream-light/60 p-4 rounded-xl border border-stone-200 mt-6 flex gap-2.5 items-start relative z-10">
            <Heart size={16} className="text-crimson shrink-0 mt-0.5 fill-crimson" />
            <p className="text-[10px] md:text-[11px] text-stone-500 leading-normal font-sans">
              {lang === 'hi'
                ? 'यह प्रमाणित किया जाता है कि यह सदस्य श्री राधा कृष्ण मंदिर, उत्तरकाशी के अधिकृत सेवा प्रकल्पों से जुड़े हुए हैं। धर्म एवं सेवा कार्यों में इनके सहयोग की हम सराहना करते हैं।'
                : 'This certifies that this devotee is registered with Shri Radha Krishna Mandir, Uttarkashi. We appreciate their participation and support in temple community welfare projects.'}
            </p>
          </div>

          {/* Footer Back Home */}
          <div className="text-center mt-6 pt-4 border-t border-stone-100 relative z-10">
            <Link to="/" className="text-xs text-saffron hover:underline font-bold font-sans">
              {lang === 'hi' ? '← मुख्य वेबसाइट पर जाएँ' : '← Visit Main Website'}
            </Link>
          </div>

        </Card>
      ) : null}
    </div>
  );
};

export default VerifyCard;
