import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  hi: {
    // Navigation
    home: 'मुख्य पृष्ठ',
    events: 'उत्सव/कार्यक्रम',
    calendar: 'कैलेंडर',
    gallery: 'चित्र दीर्घा',
    team: 'समिति',
    donation: 'ऑनलाइन दान',
    profile: 'सदस्य कार्ड',
    about: 'मंदिर परिचय',
    admin: 'प्रशासक',

    knowSaumyaKashiTitle: 'सौम्य काशी को जानें',
    knowSaumyaKashiSubtitle: 'परंपरा में निहित और सेवा से प्रेरित, हम सांस्कृतिक विरासत के संरक्षण, शिक्षा के प्रसार, समाज सेवा और आध्यात्मिक उत्थान के लिए कार्यरत हैं।',

    q1: 'सौम्य काशी क्या है?',
    a1: 'हम उत्तरकाशी की आध्यात्मिक, सांस्कृतिक और सामाजिक विरासत को संरक्षित करने के लिए समर्पित एक सामुदायिक संगठन हैं। सेवा, शिक्षा, संस्कार और सामूहिक प्रयासों के माध्यम से हम समाज के समग्र विकास का संकल्प लेकर आगे बढ़ते हैं।',

    q2: 'हमारी दृष्टि क्या है?',
    a2: 'हम ऐसे समाज की कल्पना करते हैं जहाँ संस्कृति, शिक्षा, आध्यात्मिकता और सामाजिक उत्तरदायित्व साथ-साथ विकसित हों तथा आने वाली पीढ़ियाँ अपनी जड़ों से जुड़ी रहें।',

    q3: 'हम शिक्षा के क्षेत्र में क्या करते हैं?',
    a3: 'हम मानते हैं कि शिक्षा समाज की सबसे बड़ी शक्ति है। छात्रवृत्तियों, अध्ययन संसाधनों, मार्गदर्शन कार्यक्रमों और शैक्षणिक सहयोग के माध्यम से हम विद्यार्थियों को आगे बढ़ने के अवसर प्रदान करते हैं।',

    q4: 'हम समाज सेवा कैसे करते हैं?',
    a4: 'हम स्वास्थ्य सहायता, सामाजिक कल्याण कार्यक्रमों, जरूरतमंदों की सहायता, जन-जागरूकता अभियानों और विभिन्न सेवा कार्यों के माध्यम से समाज के उत्थान में योगदान देते हैं।',

    q5: 'हम संस्कृति और विरासत का संरक्षण कैसे करते हैं?',
    a5: 'हम उत्तरकाशी की समृद्ध परंपराओं, त्योहारों, साहित्य, संस्कारों और सांस्कृतिक आयोजनों को बढ़ावा देते हैं ताकि आने वाली पीढ़ियाँ अपनी पहचान और विरासत से जुड़ी रहें।',

    q6: 'हम युवाओं को कैसे सशक्त बनाते हैं?',
    a6: 'कौशल विकास, व्यावसायिक प्रशिक्षण, मार्गदर्शन, नेतृत्व विकास और उद्यमिता जागरूकता के माध्यम से हम युवाओं को आत्मनिर्भर और सक्षम बनने के लिए प्रेरित करते हैं।',

    q7: 'आध्यात्मिकता की क्या भूमिका है?',
    a7: 'आध्यात्मिक विकास हमारे कार्यों का केंद्र है। धार्मिक कार्यक्रमों, सत्संग, उत्सवों और सामुदायिक गतिविधियों के माध्यम से हम नैतिक जीवन, आत्मिक शांति और सामाजिक सद्भाव को बढ़ावा देते हैं।',

    q8: 'आपदा या संकट के समय हम क्या करते हैं?',
    a8: 'प्राकृतिक आपदाओं और आपात परिस्थितियों में हम राहत, पुनर्वास और सहायता कार्यों के माध्यम से प्रभावित लोगों के साथ खड़े रहते हैं।',

    q9: 'आपको हमारे साथ क्यों जुड़ना चाहिए?',
    a9: 'सौम्य काशी से जुड़कर आप संस्कृति संरक्षण, शिक्षा, समाज सेवा और सकारात्मक परिवर्तन के एक बड़े अभियान का हिस्सा बनते हैं।',
    // Hero & Home
    welcomeSub: 'उत्तराखंड का पावन धाम',
    templeTitle: 'सौम्य काशी ब्रह्मण सभा',
    templeLocation: 'उत्तरकाशी, उत्तराखंड',
    templeLocationDesc: 'गंगा मार्ग, उत्तरकाशी, उत्तराखंड - २४९१९३',
    heroDesc: 'हिमालय की शांत पहाड़ियों में स्थित भगवान श्रीकृष्ण और राधा रानी का यह पावन धाम भक्तों के लिए शांति, पूजा और सेवा का एक पवित्र केंद्र है।',
    aartiTitle: '🔔 दैनिक आरती समय',
    aartiMorning: 'प्रातःकाल',
    aartiEvening: 'सायंकाल',
    nextFestival: '🗓️ आगामी व्रत/उत्सव',
    knowMore: 'अधिक जानें',
    registerBtn: 'सदस्यता लें',
    historyTitle: 'पावन इतिहास एवं परिचय',
    historySubtitle: 'मंदिर परिचय',
    committeeTitle: 'मंदिर प्रबंधन समिति',
    galleryTitle: 'दर्शन एवं चित्र दीर्घा',
    fullGalleryBtn: 'गूगल फोटोज पर सम्पूर्ण दर्शन देखें',
    contributionSub: 'सेवा एवं सहयोग',
    contributionTitle: 'मंदिर विकास एवं जन कल्याण कार्यों में भागीदार बनें',
    contributionDesc: 'मंदिर के विभिन्न सेवा प्रकल्पों, नित्य भंडारे, एवं धार्मिक आयोजनों में अपनी श्रद्धा अनुसार दान अर्पित करें।',
    donateDetailsBtn: 'दान की जानकारी',
    bankUpiTitle: '🕌 मंदिर बैंक खाता एवं UPI विवरण',
    upiTransfer: 'UPI ट्रांसफर',
    bankTransfer: 'बैंक ट्रांसफर (IMPS/NEFT/RTGS)',
    acHolder: 'खाताधारक का नाम',
    acNo: 'खाता संख्या',
    bank: 'बैंक का नाम',
    ifsc: 'IFSC कोड',
    scanToPay: 'UPI क्यूआर कोड स्कैन करें',
    contactTitle: 'संपर्क एवं स्थान',
    contactSub: 'मंदिर संपर्क सूत्र',
    address: 'पता',
    phone: 'दूरभाष',
    email: 'ईमेल',
    copyright: 'सर्वाधिकार सुरक्षित।',

    // Calendar Page
    calTitle: 'वैष्णव कैलेंडर',
    calDesc: 'एकादशी व्रत तिथियों और मुख्य हिंदू त्योहारों की समय सूची।',
    legendFasting: 'एकादशी/व्रत (Fasting)',
    legendFestival: 'उत्सव/पर्व (Festival)',
    monthEvents: 'के उत्सव/व्रत',
    dayDetails: 'की जानकारी',
    showMonth: 'पूरा महीना देखें',
    noEvents: 'इस महीने में कोई व्रत अथवा त्यौहार दर्ज नहीं हैं।',
    noDayEvents: 'इस दिन कोई विशेष पर्व अथवा व्रत नहीं है।',

    // Events Page
    eventTitle: 'उत्सव एवं कार्यक्रम',
    eventDesc: 'मंदिर में आयोजित होने वाले आगामी त्योहारों और विशेष पूजा की सूची।',
    readMore: 'विवरण देखें',
    close: 'बंद करें',
    noEventsRecorded: 'कोई कार्यक्रम उपलब्ध नहीं है।',

    // Gallery Page
    galDesc: 'दैनिक दर्शन, विशेष यज्ञों और मंदिर की गतिविधियों के चित्र।',
    galPhotosDesc: 'मंदिर के सभी उच्च-गुणवत्ता वाले छायाचित्रों एवं वीडियो को व्यवस्थित रूप से साझा करने के लिए हमने गूगल फोटोज एल्बम का चयन किया है। यहाँ आप तिथि के अनुसार सभी पर्वों के चित्र डाउनलोड या साझा कर सकते हैं।',
    galCompleteBtn: 'गूगल फोटोज एल्बम देखें',
    galHighlights: 'मुख्य दर्शन चित्र',
    noPhotos: 'दर्शन के लिए वर्तमान में कोई चित्र उपलब्ध नहीं हैं।',

    // Team Page
    teamDesc: 'मंदिर की दैनिक पूजा, शृंगार, व्यवस्था और सामाजिक कार्यों का संचालन करने वाले सदस्य।',
    noTeam: 'प्रबंधन समिति की कोई जानकारी उपलब्ध नहीं है।',

    // Donation Page
    donTitle: 'ऑनलाइन दान एवं सहयोग',
    donDesc: 'मंदिर के विकास कार्यों, भंडारे और समाज कल्याण में सहयोग करें।',
    donQuote: '“श्रद्धावान् लभते ज्ञानं तत्परः संयतेन्द्रियः।”',
    donQuoteMeaning: 'अर्थात: जो श्रद्धावान पुरुष होता है, वह ज्ञान को प्राप्त करता है। श्रद्धा ही समस्त आध्यात्मिक और कल्याणकारी कार्यों की आधारशिला है।',
    donQuoteDesc: 'मंदिर में अर्पित किया गया आपका दान निस्वार्थ सेवा, धर्म रक्षा, और हमारी समृद्ध सांस्कृतिक विरासत के संरक्षण का माध्यम बनता है।',
    donSankalp: 'हमारा संकल्प एवं सेवा कार्य',
    donSankalpDesc: 'दान राशि का उपयोग मंदिर के विकास कार्यों, नित्य भंडारे, तथा संस्कृत पाठशाला के बालकों की शिक्षा में किया जाता है।',
    donActiveProject: 'वर्तमान सेवा संकल्प',
    donActiveTitle: 'यज्ञ एवं भंडारा सहयोग',
    donSecured: 'सभी दान पूर्णतः सुरक्षित एवं समर्पित हैं।',
    donThankYouTitle: 'मंदिर प्रबंधन द्वारा हार्दिक धन्यवाद',
    donThankYouDesc: 'आपका प्रत्येक योगदान मंदिर में होने वाली सेवाओं को अबाधित चलाने में सहायक है। भगवान श्री राधा कृष्ण जी की असीम अनुकंपा आपके संपूर्ण परिवार पर सदैव बनी रहे।',

    // Profile Page
    profTitle: 'सदस्यता एवं देव कार्ड',
    profDesc: 'मंदिर के सदस्य के रूप में पंजीकरण कर अपना डिजिटल देव कार्ड प्राप्त करें।',
    profLookupTitle: 'पहले से पंजीकृत सदस्य? (खोजें)',
    profLookupPlaceholder: 'अपना पंजीकृत मोबाइल नंबर दर्ज करें',
    profLookupBtn: 'खोजें',
    profFormTitle: '🌸 सदस्य पंजीकरण फॉर्म',
    profFormPhoto: 'फोटो अपलोड',
    profFormPhotoDesc: 'पासपोर्ट साइज फोटो (अधिकतम 1.5MB)',
    profName: 'पूरा नाम',
    profNamePlaceholder: 'आपका नाम दर्ज करें',
    profFather: 'पिता का नाम',
    profFatherPlaceholder: 'पिता का नाम दर्ज करें',
    profPhone: 'मोबाइल नंबर',
    profPhonePlaceholder: '१० अंकों का मोबाइल नंबर',
    profEmail: 'ईमेल आईडी',
    profEmailPlaceholder: 'वैकल्पिक',
    profAddress: 'स्थायी पता',
    profAddressPlaceholder: 'गाँव, पोस्ट, तहसील, जिला',
    profSubmitBtn: 'कार्ड प्राप्त करें',
    profCardTitle: 'श्री राधा कृष्ण मंदिर',
    profCardSub: 'सदस्यता पहचान पत्र',
    profCardDate: 'जारी तिथि',
    profCardDesc: '* कृपया इस कार्ड का स्क्रीनशॉट ले लें अथवा इसे प्रिंट करवा कर रख लें। मंदिर के आयधों में यह मान्य होगा।',
    profCardNewBtn: 'नया फॉर्म भरें',
    profCardPrintBtn: 'प्रिंट करें',
    profLookupError: 'इस नंबर से कोई कार्ड पंजीकृत नहीं है। कृपया नया फॉर्म भरें।',
    profRequiredError: 'कृपया सभी आवश्यक क्षेत्रों (*) को भरें।',
  },
  en: {
    // Navigation
    home: 'Home',
    events: 'Events',
    calendar: 'Calendar',
    gallery: 'Gallery',
    team: 'Team',
    donation: 'Donation',
    profile: 'Devotee Card',
    about: 'About Us',
    admin: 'Admin',
    knowSaumyaKashiTitle: 'Know Saumya Kashi',
    knowSaumyaKashiSubtitle: 'Rooted in tradition and driven by service, we work towards preserving cultural heritage, empowering communities, supporting education, and fostering spiritual and social well-being.',

    q1: 'What is Saumya Kashi?',
    a1: 'We are a community-driven organization dedicated to preserving the spiritual, cultural, and social heritage of Uttarkashi. Through service, education, tradition, and collective action, we strive to strengthen our roots while creating meaningful opportunities for future generations.',

    q2: 'What is our vision?',
    a2: 'We envision a society where cultural values, spiritual awareness, education, and social responsibility grow together. Our goal is to inspire positive change while preserving the timeless traditions that define our identity.',

    q3: 'How do we support education?',
    a3: 'We believe education is the strongest foundation for progress. Through scholarships, learning resources, mentorship programs, workshops, and academic support initiatives, we aim to empower students and nurture lifelong learning.',

    q4: 'How do we serve society?',
    a4: 'We actively support community welfare through charitable initiatives, healthcare assistance, aid for vulnerable individuals, social awareness programs, and efforts that promote dignity, compassion, and collective well-being.',

    q5: 'How do we preserve culture and heritage?',
    a5: 'We celebrate and promote the rich traditions of Uttarkashi through festivals, cultural programs, literature, rituals, and community gatherings. By preserving these values, we help future generations remain connected to their heritage.',

    q6: 'How do we empower youth?',
    a6: 'We encourage young minds to become leaders of tomorrow through skill development programs, vocational training, mentorship, entrepreneurship awareness, and opportunities that foster confidence and self-reliance.',

    q7: 'What role does spirituality play?',
    a7: 'Spiritual growth lies at the heart of our mission. Through religious gatherings, festivals, discourses, and community activities, we encourage ethical living, inner peace, and harmony among all members of society.',

    q8: 'How do we respond during emergencies?',
    a8: 'During natural disasters, humanitarian crises, and unforeseen emergencies, we stand with affected communities by supporting relief efforts, rehabilitation initiatives, and recovery programs with compassion and responsibility.',

    q9: 'Why should you join us?',
    a9: 'Joining Saumya Kashi means becoming part of a shared mission to preserve heritage, uplift communities, support education, promote service, and create a lasting positive impact for generations to come.',
    // Hero & Home
    welcomeSub: 'Sacred Abode of Uttarakhand',
    templeTitle: 'Saumya Kashi Brahman Sabha',
    templeLocation: 'Uttarkashi, Uttarakhand',
    templeLocationDesc: 'Ganga Marg, Uttarkashi, Uttarakhand - 249193',
    heroDesc: 'Situated in the serene hills of the Himalayas near Holy River Ganges, this divine temple is a sacred center of peace, worship, and selfless service.',
    aartiTitle: '🔔 Daily Aarti Timings',
    aartiMorning: 'Morning',
    aartiEvening: 'Evening',
    nextFestival: '🗓️ Upcoming Festival/Fast',
    knowMore: 'Know More',
    registerBtn: 'Join Membership',
    historyTitle: 'Sacred History & Introduction',
    historySubtitle: 'About the Mandir',
    committeeTitle: 'Temple Management Committee',
    galleryTitle: 'Darshan & Photo Gallery',
    fullGalleryBtn: 'View Complete Gallery on Google Photos',
    contributionSub: 'Support & Seva',
    contributionTitle: 'Contribute to Temple Development & Social Services',
    contributionDesc: 'Contribute generously to various temple activities, daily bhandara (food distribution), and religious events.',
    donateDetailsBtn: 'Donation Details',
    bankUpiTitle: '🕌 Bank Account & UPI Details',
    upiTransfer: 'UPI Transfer',
    bankTransfer: 'Bank Transfer (IMPS/NEFT/RTGS)',
    acHolder: 'Account Holder Name',
    acNo: 'Account Number',
    bank: 'Bank Name',
    ifsc: 'IFSC Code',
    scanToPay: 'Scan UPI QR Code to Pay',
    contactTitle: 'Contact & Location',
    contactSub: 'Mandir Contact Coordinates',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    copyright: 'All rights reserved.',

    // Calendar Page
    calTitle: 'Vaishnav Calendar',
    calDesc: 'Timings of Ekadashi fasting and major Hindu festivals.',
    legendFasting: 'Fasting (Ekadashi)',
    legendFestival: 'Festival/Puja',
    monthEvents: 'Events in',
    dayDetails: 'Details for',
    showMonth: 'View Full Month',
    noEvents: 'No events or festivals recorded for this month.',
    noDayEvents: 'No special events or fasts scheduled for this date.',

    // Events Page
    eventTitle: 'Festivals & Events',
    eventDesc: 'List of upcoming festivals and special prayers at the temple.',
    readMore: 'Read More',
    close: 'Close',
    noEventsRecorded: 'No events available.',

    // Gallery Page
    galDesc: 'Photos of daily darshan, special yagyas, and temple activities.',
    galPhotosDesc: 'To share all high-quality photos and videos dynamically, we use a shared Google Photos Album. You can view, download, and share photos date-wise.',
    galCompleteBtn: 'Explore Complete Gallery',
    galHighlights: 'Featured Highlights',
    noPhotos: 'No featured photos available at the moment.',

    // Team Page
    teamDesc: 'Priests and committee members who manage the daily rituals and temple administration.',
    noTeam: 'No committee member records available.',

    // Donation Page
    donTitle: 'Online Donation & Support',
    donDesc: 'Support temple development, bhandara operations, and social activities.',
    donQuote: '“Shraddhavan Labhate Jnanam Tatparah Samyatendriyah”',
    donQuoteMeaning: 'Meaning: The man of faith, who is devoted and has controlled his senses, attains spiritual knowledge.',
    donQuoteDesc: 'Your contribution serves as a medium for selfless service, protection of Dharma, and preservation of our rich spiritual heritage.',
    donSankalp: 'Our Pledge & Social Services',
    donSankalpDesc: 'Donated funds are completely utilized for temple maintenance, daily bhandara food distribution, and Vedic school support.',
    donActiveProject: 'Active Seva Project',
    donActiveTitle: 'Yagya & Bhandara Sponsorship',
    donSecured: 'All transactions are secure and dedicated to temple services.',
    donThankYouTitle: 'Heartfelt Gratitude from Temple Management',
    donThankYouDesc: 'Your support keeps temple services running smoothly. May the divine blessings of Lord Radha Krishna be with you and your family always.',

    // Profile Page
    profTitle: 'Devotee Card Registration',
    profDesc: 'Register as a devotee to receive your virtual membership ID card.',
    profLookupTitle: 'Already Registered? (Search Card)',
    profLookupPlaceholder: 'Enter your registered mobile number',
    profLookupBtn: 'Search',
    profFormTitle: '🌸 Devotee Registration Form',
    profFormPhoto: 'Upload Photo',
    profFormPhotoDesc: 'Passport size photo (Max: 1.5MB)',
    profName: 'Full Name',
    profNamePlaceholder: 'Enter your full name',
    profFather: "Father's Name",
    profFatherPlaceholder: "Enter father's name",
    profPhone: 'Mobile Number',
    profPhonePlaceholder: '10-digit mobile number',
    profEmail: 'Email ID',
    profEmailPlaceholder: 'Optional',
    profAddress: 'Permanent Address',
    profAddressPlaceholder: 'Village, Post Office, District, State',
    profSubmitBtn: 'Generate Card',
    profCardTitle: 'Shri Radha Krishna Mandir',
    profCardSub: 'Devotee ID Card',
    profCardDate: 'Issue Date',
    profCardDesc: '* Please take a screenshot or print this virtual card. It is valid for participation in temple events.',
    profCardNewBtn: 'Register Another',
    profCardPrintBtn: 'Print / Save PDF',
    profLookupError: 'No devotee record found for this number. Please fill out a new form.',
    profRequiredError: 'Please fill out all required fields (*).',
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('hi'); // Default is Hindi

  useEffect(() => {
    const savedLang = localStorage.getItem('mandirLang');
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = lang === 'hi' ? 'en' : 'hi';
    setLang(nextLang);
    localStorage.setItem('mandirLang', nextLang);
  };

  const t = (key) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
