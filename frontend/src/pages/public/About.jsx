import React, { useEffect, useState } from 'react';
import { templeAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import SectionTitle from '../../components/common/SectionTitle';
import Loader from '../../components/common/Loader';

import bg2 from '../../assets/bg2.jpg';

const AboutPage = () => {
  const { lang, t } = useLanguage();

  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutInfo = async () => {
      try {
        const res = await templeAPI.getInfo();
        setInfo(res.data);
      } catch (error) {
        console.error('Failed to load about page', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutInfo();
  }, []);

  if (loading) {
    return <Loader size="large" />;
  }

  const about = info?.aboutPage;

  return (
    <div className="py-4">
      <PageBanner
        title={t('about')}
        description={
          lang === 'hi'
            ? 'सौम्य काशी के उद्देश्य, दृष्टि और सेवा कार्यों को जानें'
            : 'Learn about the vision, mission and activities of Saumya Kashi'
        }
        bgImage={bg2}
      />

      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">

        {/* WHO WE ARE */}
        <Card className="p-6 md:p-10 bg-white border border-stone-200">
          <SectionTitle
            title={lang === 'hi' ? 'हमारा परिचय' : 'Who We Are'}
            subtitle={
              lang === 'hi'
                ? 'संगठन की पृष्ठभूमि'
                : 'About the Organization'
            }
            align="left"
            className="mb-5"
          />

          <p className="text-stone-600 text-sm md:text-base leading-8 whitespace-pre-line break-words font-sans">
            {lang === 'hi'
              ? about?.historyHi
              : about?.historyEn}
          </p>
        </Card>

        {/* MISSION + VISION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <Card className="p-6 md:p-8 bg-white border border-stone-200">
            <SectionTitle
              title={lang === 'hi' ? 'हमारा मिशन' : 'Our Mission'}
              subtitle={
                lang === 'hi'
                  ? 'सेवा और समर्पण'
                  : 'Service & Commitment'
              }
              align="left"
              className="mb-4"
            />

            <p className="text-stone-600 text-sm md:text-base leading-8 whitespace-pre-line break-words font-sans">
              {lang === 'hi'
                ? about?.missionHi
                : about?.missionEn}
            </p>
          </Card>

          <Card className="p-6 md:p-8 bg-white border border-stone-200">
            <SectionTitle
              title={lang === 'hi' ? 'हमारी दृष्टि' : 'Our Vision'}
              subtitle={
                lang === 'hi'
                  ? 'भविष्य की दिशा'
                  : 'Looking Ahead'
              }
              align="left"
              className="mb-4"
            />

            <p className="text-stone-600 text-sm md:text-base leading-8 whitespace-pre-line break-words font-sans">
              {lang === 'hi'
                ? about?.visionHi
                : about?.visionEn}
            </p>
          </Card>

        </div>

        {/* OBJECTIVES */}
        {about?.objectives?.length > 0 && (
          <Card className="p-6 md:p-8 bg-white border border-stone-200">
            <SectionTitle
              title={
                lang === 'hi'
                  ? 'हमारे प्रमुख उद्देश्य'
                  : 'Our Key Objectives'
              }
              subtitle={
                lang === 'hi'
                  ? 'संगठन के कार्यक्षेत्र'
                  : 'Areas of Impact'
              }
              align="left"
              className="mb-8"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">

              {about.objectives.map((item, index) => (
                <div
                  key={index}
                  className="
                    p-6
                    rounded-2xl
                    bg-cream
                    border
                    border-stone-200
                    hover:shadow-lg
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >
                  <div className="text-4xl mb-4">
                    {item.icon}
                  </div>

                  <h4 className="font-bold text-lg text-stone-850 mb-3">
                    {lang === 'hi'
                      ? item.titleHi
                      : item.titleEn}
                  </h4>

                  <p className="text-sm text-stone-600 leading-7">
                    {lang === 'hi'
                      ? item.descriptionHi
                      : item.descriptionEn}
                  </p>
                </div>
              ))}

            </div>
          </Card>
        )}

      </div>
    </div>
  );
};

export default AboutPage;