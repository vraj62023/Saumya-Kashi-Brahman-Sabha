import React, { useState, useEffect } from 'react';
import { devoteeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { User, Phone, Check, ArrowRight, Camera, ShieldAlert, Key, Edit2, LogOut, Mail, MapPin, UserCheck, QrCode } from 'lucide-react';

const ProfilePage = () => {
  const { lang, t } = useLanguage();
  
  // App States
  const [devotee, setDevotee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  // View Toggle (true = Login, false = Register)
  const [isLoginView, setIsLoginView] = useState(true);

  // Registration Form State
  const [fullName, setFullName] = useState('');
  const [fathersName, setFathersName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [avatar, setAvatar] = useState('');
  
  // OTP Login State
  const [phoneLookup, setPhoneLookup] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [mockOtp, setMockOtp] = useState('');
  
  // Edit Profile State
  const [editMode, setEditMode] = useState(false);
  const [editEmail, setEditEmail] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editAvatar, setEditAvatar] = useState('');

  // Check for active login session on mount
  useEffect(() => {
    const savedDevotee = localStorage.getItem('devoteeInfo');
    if (savedDevotee) {
      try {
        setDevotee(JSON.parse(savedDevotee));
      } catch (e) {
        console.error('Error parsing devotee session', e);
      }
    }
  }, []);

  // Handle file input to base64
  const handlePhotoChange = (e, isEdit = false) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        setError(lang === 'hi' ? 'कृपया 1.5MB से छोटे आकार का चित्र चुनें।' : 'Image size must be less than 1.5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit) {
          setEditAvatar(reader.result);
        } else {
          setAvatar(reader.result);
        }
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  // 1. Send OTP Request
  const handleSendOTP = async (e) => {
    e.preventDefault();
    if (!phoneLookup) return;
    setLoading(true);
    setError('');
    setShowOtpInput(false);
    try {
      const { data } = await devoteeAPI.sendOTP(phoneLookup);
      setShowOtpInput(true);
      setMockOtp(data.mockOtp);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || t('profLookupError'));
    } finally {
      setLoading(false);
    }
  };

  // 2. Verify OTP Login Request
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    if (!phoneLookup || !otp) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await devoteeAPI.verifyOTP(phoneLookup, otp);
      setDevotee(data.devotee);
      localStorage.setItem('devoteeInfo', JSON.stringify(data.devotee));
      setError('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Submit New Registration
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!fullName || !fathersName || !phone || !address) {
      setError(t('profRequiredError'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await devoteeAPI.register({
        fullName,
        fathersName,
        phone,
        email,
        address,
        avatar
      });
      setDevotee(data);
      localStorage.setItem('devoteeInfo', JSON.stringify(data));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || (lang === 'hi' ? 'पंजीकरण में त्रुटि हुई।' : 'Error occurred during registration.'));
    } finally {
      setLoading(false);
    }
  };

  // 4. Edit Mode Initializer
  const startEditing = () => {
    if (!devotee) return;
    setEditEmail(devotee.email || '');
    setEditAddress(devotee.address || '');
    setEditAvatar(devotee.avatar || '');
    setEditMode(true);
    setError('');
  };

  // 5. Submit Profile Update
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editAddress) {
      setError(lang === 'hi' ? 'पता खाली नहीं होना चाहिए।' : 'Address is required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await devoteeAPI.update(devotee._id, {
        address: editAddress,
        email: editEmail,
        avatar: editAvatar
      });
      setDevotee(data);
      localStorage.setItem('devoteeInfo', JSON.stringify(data));
      setEditMode(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  // 6. Logout
  const handleLogout = () => {
    localStorage.removeItem('devoteeInfo');
    setDevotee(null);
    setPhoneLookup('');
    setOtp('');
    setShowOtpInput(false);
    setMockOtp('');
    setFullName('');
    setFathersName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setAvatar('');
    setEditMode(false);
  };

  // Construct Verification Link QR Code URL
  const getVerificationQR = () => {
    if (!devotee) return '';
    const verificationUrl = `${window.location.origin}/verify/${devotee.devoteeId}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verificationUrl)}`;
  };

  return (
    <div className="py-4 text-left font-sans">
      {!devotee && (
        <PageBanner
          title={t('profTitle')}
          description={t('profDesc')}
          bgImage="https://images.unsplash.com/photo-1602631985686-2bb068645004?auto=format&fit=crop&w=1200&q=80"
        />
      )}

      <div className="max-w-3xl mx-auto px-4">
        {loading && <Loader size="medium" />}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-crimson text-stone-850 text-sm font-semibold rounded shadow-sm flex items-start gap-2.5">
            <ShieldAlert size={20} className="text-crimson shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Development Mock OTP Alert Prompt */}
        {showOtpInput && mockOtp && (
          <div className="mb-6 p-4 bg-amber-50 border-l-4 border-amber-500 text-stone-800 text-sm font-semibold rounded shadow-sm flex items-center gap-3">
            <Key size={18} className="text-amber-600 shrink-0" />
            <div>
              <span>[DEVELOPMENT TEST MODE] </span>
              <span>OTP code sent: </span>
              <strong className="text-amber-800 font-mono text-base ml-1 select-all bg-amber-100 px-2 py-0.5 rounded">{mockOtp}</strong>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-600 text-green-800 text-sm font-semibold rounded flex items-center gap-2">
            <Check size={18} />
            <span>{lang === 'hi' ? 'विवरण सफलतापूर्वक सहेजा गया!' : 'Details saved successfully!'}</span>
          </div>
        )}

        {/* ========================================================
            CASE A: Devotee Logged In (Profile Dashboard View)
            ======================================================== */}
        {devotee && !editMode ? (
          <div className="flex flex-col gap-8">
            
            {/* Centered Devotee Identity Header (Clean layout, no wrapping card box) */}
            <div className="flex flex-col items-center justify-center text-center gap-3 pt-2">
              {/* Avatar centered */}
              <div className="w-28 h-28 rounded-full bg-cream border-[3.5px] border-brass overflow-hidden flex items-center justify-center text-stone-300 shadow-md shrink-0">
                {devotee.avatar ? (
                  <img src={devotee.avatar} alt="Devotee Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User size={52} className="text-stone-400" />
                )}
              </div>
              
              {/* Devotee Name & ID centered */}
              <div className="flex flex-col items-center">
                <h3 className="font-serif font-bold text-stone-850 text-2xl md:text-3xl leading-tight">
                  {devotee.fullName}
                </h3>
                <span className="text-[11px] bg-saffron/10 text-saffron font-bold font-mono px-3 py-1 rounded border border-saffron/25 inline-block mt-2 tracking-wide">
                  {devotee.devoteeId}
                </span>
              </div>
            </div>

            {/* Grid containing Details & Verification QR */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Account Details */}
              <div className="md:col-span-8 flex flex-col gap-4 w-full">
                <Card className="p-6 bg-white border border-stone-200 shadow-sm text-left">
                  <h4 className="font-serif font-bold text-stone-850 text-base mb-4 border-b border-stone-100 pb-2">
                    {lang === 'hi' ? 'खाता विवरण' : 'Account Details'}
                  </h4>

                  <div className="flex flex-col gap-3 text-xs md:text-sm font-sans">
                    <div className="flex justify-between border-b border-stone-50 pb-2 items-center">
                      <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px]">{lang === 'hi' ? 'पिता का नाम' : "Father's Name"}</span>
                      <span className="font-serif font-bold text-stone-800">{devotee.fathersName}</span>
                    </div>

                    <div className="flex justify-between border-b border-stone-50 pb-2 items-center">
                      <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px]">{lang === 'hi' ? 'मोबाइल नंबर' : 'Phone Number'}</span>
                      <span className="font-mono font-bold text-stone-800">{devotee.phone}</span>
                    </div>

                    <div className="flex justify-between border-b border-stone-50 pb-2 items-center">
                      <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                        <Mail size={12} />
                        <span>Email</span>
                      </span>
                      <span className="text-stone-700 font-medium">{devotee.email || '—'}</span>
                    </div>

                    <div className="flex justify-between pb-2 items-start">
                      <span className="text-stone-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1 mt-0.5">
                        <MapPin size={12} />
                        <span>Address</span>
                      </span>
                      <span className="text-stone-700 font-medium text-right max-w-xs">{devotee.address}</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* QR Verification Column */}
              <div className="md:col-span-4 flex flex-col gap-4 w-full">
                <Card className="p-6 bg-white border border-stone-200 shadow-sm flex flex-col items-center text-center">
                  <h4 className="font-serif font-bold text-stone-850 text-sm mb-3 flex items-center gap-1.5">
                    <QrCode size={16} className="text-saffron" />
                    <span>{lang === 'hi' ? 'सत्यापन क्यूआर' : 'Verification QR'}</span>
                  </h4>
                  <div className="w-32 h-32 bg-stone-50 border border-stone-200 p-2 rounded shadow-inner mb-3 flex items-center justify-center shrink-0">
                    <img
                      src={getVerificationQR()}
                      alt="Verification QR"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[10px] text-stone-500 leading-normal font-sans px-1">
                    {lang === 'hi'
                      ? 'इस क्यूआर कोड को स्कैन करके कोई भी आपके डिजिटल सदस्यता कार्ड की प्रामाणिकता को सत्यापित कर सकता है।'
                      : 'Scan this code to load the public verification page and authenticate this profile status.'}
                  </p>
                </Card>
              </div>
            </div>

            {/* Action buttons at the very bottom of the page */}
            <div className="flex items-center justify-center gap-4 w-full border-t border-stone-200 pt-6 mt-2 font-sans">
              <Button variant="secondary" onClick={startEditing} className="text-xs py-2.5 px-6 flex items-center gap-1.5 font-bold shadow-sm">
                <Edit2 size={13} />
                <span>{lang === 'hi' ? 'प्रोफ़ाइल बदलें' : 'Edit Profile'}</span>
              </Button>
              <Button variant="secondary" onClick={handleLogout} className="text-xs py-2.5 px-6 flex items-center gap-1.5 text-stone-500 hover:text-crimson hover:border-crimson/30 font-bold shadow-sm">
                <LogOut size={13} />
                <span>{lang === 'hi' ? 'लॉगआउट' : 'Logout'}</span>
              </Button>
            </div>

          </div>
        ) : editMode ? (
          
          // ========================================================
          // CASE B: Edit Profile Mode (Restricted Fields)
          // ========================================================
          <Card className="p-6 bg-white border border-stone-200 shadow-md text-left">
            <div className="border-b border-stone-100 pb-3 mb-5 flex justify-between items-center">
              <h3 className="font-serif font-bold text-stone-850 text-lg">
                {lang === 'hi' ? '⚙️ प्रोफाइल विवरण संशोधन' : '⚙️ Edit Profile Details'}
              </h3>
              <span className="text-[10px] bg-brass/10 text-brass-dark font-bold px-2.5 py-0.5 rounded font-mono">
                {devotee?.devoteeId}
              </span>
            </div>

            <form onSubmit={handleUpdate} className="flex flex-col gap-4 font-sans">
              {/* Photo Selector */}
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-28 bg-stone-50 border-2 border-dashed border-stone-300 rounded-lg flex flex-col items-center justify-center text-stone-400 relative overflow-hidden group">
                  {editAvatar ? (
                    <img src={editAvatar} alt="Devotee Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-2 text-center select-none">
                      <Camera size={24} className="mb-1 text-stone-400" />
                      <span className="text-[10px] font-bold">{t('profFormPhoto')}</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoChange(e, true)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <span className="text-[10px] text-stone-450 mt-1">{t('profFormPhotoDesc')}</span>
              </div>

              {/* Locked Core Fields Display */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200/60 text-xs">
                <div>
                  <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Full Name</span>
                  <span className="font-bold text-stone-700">{devotee.fullName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Father's Name</span>
                  <span className="font-bold text-stone-750">{devotee.fathersName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Phone</span>
                  <span className="font-mono font-bold text-stone-700">{devotee.phone}</span>
                </div>
              </div>

              {/* Editable Fields */}
              <Input
                label={t('profEmail')}
                placeholder="Optional"
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />

              <Input
                label={`${t('profAddress')} *`}
                placeholder="Village, Post Office, District"
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                required
              />

              <div className="pt-4 border-t border-stone-100 flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setEditMode(false)} className="px-5 py-2 text-xs">
                  {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                </Button>
                <Button type="submit" variant="primary" className="px-6 py-2 font-bold text-xs border-none">
                  {lang === 'hi' ? 'विवरण सहेजें' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </Card>
        ) : (
          
          // ========================================================
          // CASE C: Guest View (Login / Registration Options)
          // ========================================================
          <div className="flex flex-col gap-6">
            
            {/* Toggle header tabs */}
            <div className="flex bg-stone-100 rounded-xl p-1 shadow-inner max-w-sm mx-auto w-full font-sans text-sm font-semibold mb-2">
              <button
                onClick={() => { setIsLoginView(true); setError(''); }}
                className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer border-none
                  ${isLoginView ? 'bg-white text-saffron shadow-sm font-bold' : 'text-stone-500 bg-transparent'}
                `}
              >
                {lang === 'hi' ? 'लॉगिन (OTP)' : 'Login (OTP)'}
              </button>
              <button
                onClick={() => { setIsLoginView(false); setError(''); }}
                className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer border-none
                  ${!isLoginView ? 'bg-white text-saffron shadow-sm font-bold' : 'text-stone-500 bg-transparent'}
                `}
              >
                {lang === 'hi' ? 'पंजीकरण (Register)' : 'Register'}
              </button>
            </div>

            {/* TAB 1: Login Form */}
            {isLoginView ? (
              <Card className="p-6 bg-white border border-stone-200 max-w-md w-full mx-auto">
                <h4 className="font-serif font-bold text-stone-850 text-base mb-4 border-b border-stone-100 pb-2.5 flex items-center justify-center gap-1.5">
                  <UserCheck size={18} className="text-saffron" />
                  <span>{lang === 'hi' ? 'खाता लॉगिन करें' : 'Devotee Account Login'}</span>
                </h4>
                
                {!showOtpInput ? (
                  <form onSubmit={handleSendOTP} className="flex flex-col gap-4">
                    <Input
                      label={lang === 'hi' ? 'पंजीकृत मोबाइल नंबर' : 'Registered Phone Number'}
                      placeholder="e.g. 9876543210"
                      type="tel"
                      value={phoneLookup}
                      onChange={(e) => setPhoneLookup(e.target.value)}
                      required
                    />
                    <Button type="submit" variant="primary" className="py-3 font-bold text-sm w-full border-none font-sans">
                      {lang === 'hi' ? 'लॉगिन ओटीपी भेजें' : 'Send Login OTP'}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOTP} className="flex flex-col gap-4">
                    <Input
                      label={lang === 'hi' ? 'ओटीपी कोड दर्ज करें (६ अंक)' : 'Enter 6-Digit OTP'}
                      placeholder="e.g. 123456"
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                    <div className="flex gap-3">
                      <Button 
                        type="button" 
                        variant="secondary" 
                        onClick={() => setShowOtpInput(false)}
                        className="py-3 text-xs font-semibold px-4 shrink-0 font-sans"
                      >
                        {lang === 'hi' ? 'पीछे' : 'Back'}
                      </Button>
                      <Button 
                        type="submit" 
                        variant="primary" 
                        className="py-3 font-bold text-xs flex-grow border-none font-sans"
                      >
                        {lang === 'hi' ? 'सत्यापित और लॉगिन' : 'Verify & Log In'}
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            ) : (
              
              // TAB 2: Register Form
              <Card className="p-6 bg-white border border-stone-200">
                <h3 className="font-serif font-bold text-stone-850 text-xl border-b border-stone-100 pb-3 mb-5 text-center">
                  {lang === 'hi' ? '🌸 नवीन सदस्य पंजीकरण' : '🌸 Devotee Account Registration'}
                </h3>
                
                <form onSubmit={handleRegister} className="flex flex-col gap-4 font-sans">
                  {/* Photo Selector */}
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-24 h-28 bg-stone-50 border-2 border-dashed border-stone-300 rounded-lg flex flex-col items-center justify-center text-stone-400 relative overflow-hidden group">
                      {avatar ? (
                        <img src={avatar} alt="Devotee Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center justify-center p-2 text-center select-none">
                          <Camera size={24} className="mb-1 text-stone-400" />
                          <span className="text-[10px] font-bold">{t('profFormPhoto')}</span>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoChange(e, false)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </div>
                    <span className="text-[10px] text-stone-450 mt-1">{t('profFormPhotoDesc')}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label={`${t('profName')} *`}
                      placeholder={t('profNamePlaceholder')}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                    <Input
                      label={`${t('profFather')} *`}
                      placeholder={t('profFatherPlaceholder')}
                      value={fathersName}
                      onChange={(e) => setFathersName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label={`${t('profPhone')} *`}
                      placeholder={t('profPhonePlaceholder')}
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    <Input
                      label={t('profEmail')}
                      placeholder={t('profEmailPlaceholder')}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <Input
                    label={`${t('profAddress')} *`}
                    placeholder={t('profAddressPlaceholder')}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />

                  <div className="pt-4 border-t border-stone-100 flex justify-end">
                    <Button type="submit" variant="primary" className="w-full font-bold flex items-center justify-center gap-2 py-3.5 text-sm border-none">
                      <span>{t('profSubmitBtn')}</span>
                      <ArrowRight size={16} />
                    </Button>
                  </div>
                </form>
              </Card>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default ProfilePage;
