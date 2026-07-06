import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import SectionTitle from '../common/SectionTitle';

const AboutPreview = () => {
  const { lang, t } = useLanguage();
  return (
    <section className="py-10 border-b border-stone-250/20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-6 text-left">
          <SectionTitle
            title={lang === 'hi' ? 'सनातन धर्म एवं संस्कृति' : 'Sanatan Dharma & Culture'}
            subtitle={t('about')}
            align="left"
            className="mb-6"
          />
          <p className="text-stone-600 text-sm leading-relaxed mb-4 font-sans">
            {lang === 'hi'
              ? 'श्री राधा कृष्ण मंदिर समाज कल्याण, योग साधना, एवं निस्वार्थ सेवा का एक पवित्र प्रकल्प है। यहाँ प्रतिदिन होने वाले कीर्तन और श्लोक पाठ भक्तों में सात्विक ऊर्जा का संचार करते हैं।'
              : 'Shri Radha Krishna Mandir is a sacred project of social welfare, yoga practice, and selfless service. The daily kirtan and shloka recitations here spread positive spiritual energy.'}
          </p>
          <ul className="list-none flex flex-col gap-2.5 font-medium text-stone-750 text-xs md:text-sm font-sans">
            <li className="flex items-center gap-2">
              <span className="text-saffron font-bold">🔸</span> {lang === 'hi' ? 'नित्य महा-आरती एवं शृंगार सेवा' : 'Daily Maha-Aarti & Shringar Rituals'}
            </li>
            <li className="flex items-center gap-2">
              <span className="text-saffron font-bold">🔸</span> {lang === 'hi' ? 'साप्ताहिक सुंदरकांड एवं संकीर्तन' : 'Weekly Sunderkand Path & Recitation'}
            </li>
            <li className="flex items-center gap-2">
              <span className="text-saffron font-bold">🔸</span> {lang === 'hi' ? 'वैष्णव एकादशी व्रत कथा एवं उत्सव' : 'Vaishnav Ekadashi Vrat Katha & Satsang'}
            </li>
            <li className="flex items-center gap-2">
              <span className="text-saffron font-bold">🔸</span> {lang === 'hi' ? 'समय-समय पर विशाल भंडारा एवं यज्ञादि' : 'Grand Bhandara & Vedic Sacrifices'}
            </li>
          </ul>
        </div>

        <div className="md:col-span-6 bg-gradient-to-tr from-saffron/5 to-brass/10 rounded-2xl p-6 md:p-8 border border-stone-200 text-center flex flex-col justify-center min-h-[200px]">
          <span className="text-4xl mb-3 animate-pulse">🕉️</span>
          <span className="font-serif text-stone-850 font-bold text-lg mb-2">
            “धर्मो रक्षति रक्षितः”
          </span>
          <p className="text-stone-500 text-xs font-serif italic max-w-sm mx-auto leading-relaxed">
            {lang === 'hi'
              ? 'जो व्यक्ति धर्म (कर्तव्य एवं सत्य) की रक्षा करता है, धर्म उसकी रक्षा करता है। अर्थात धर्म ही सर्वश्रेष्ठ बल है।'
              : 'Dharma protects those who protect it. That is, adhering to truth and duty is the ultimate protection.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
