import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { templeAPI } from '../../services/api';
import SectionTitle from '../common/SectionTitle';

const AboutPreview = () => {
  const { lang, t } = useLanguage();

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await templeAPI.getInfo();

        setPreviewData(
          res.data?.aboutPage?.homePreview || null
        );
      } catch (err) {
        console.error('Failed to load home preview:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="py-12">
        <div className="text-center text-stone-500">
          Loading...
        </div>
      </section>
    );
  }

  if (!previewData) return null;

  const values =
    lang === 'hi'
      ? previewData.valuesHi || []
      : previewData.valuesEn || [];

  return (
    <section className="py-14 border-b border-stone-200/40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="text-left">

          <SectionTitle
            title={
              lang === 'hi'
                ? previewData.titleHi
                : previewData.titleEn
            }
            subtitle={t('about')}
            align="left"
            className="mb-6"
          />

          <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-8 font-sans">
            {lang === 'hi'
              ? previewData.descriptionHi
              : previewData.descriptionEn}
          </p>

          <ul className="flex flex-col gap-4">
            {previewData.points?.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-stone-800 text-sm md:text-base"
              >
                <span className="text-saffron text-lg mt-0.5 shrink-0">
                  ✦
                </span>

                <span className="leading-relaxed font-medium">
                  {lang === 'hi'
                    ? point.hi
                    : point.en}
                </span>
              </li>
            ))}
          </ul>

        </div>

        {/* RIGHT SIDE */}
        <div>

          <div
            className="
              relative
              overflow-hidden
              rounded-[32px]
              border
              border-saffron/15
              bg-gradient-to-br
              from-amber-50
              via-white
              to-orange-50
              shadow-xl
              hover:shadow-2xl
              transition-all
              duration-500
              p-8
              md:p-10
            "
          >

            {/* Decorative Blur Effects */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-saffron/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-brass/10 rounded-full blur-2xl" />

            <div className="relative z-10">

              {/* Om Symbol */}
              <div className="flex justify-center mb-6">

                <div
                  className="
                    w-20
                    h-20
                    rounded-full
                    bg-white
                    border
                    border-saffron/20
                    shadow-md
                    flex
                    items-center
                    justify-center
                  "
                >
                  <span className="text-5xl">
                    🕉️
                  </span>
                </div>

              </div>

              {/* Quote */}
              <h3
                className="
                  text-center
                  font-serif
                  text-2xl
                  md:text-3xl
                  font-bold
                  text-stone-850
                  leading-tight
                  mb-4
                "
              >
                {lang === 'hi'
                  ? previewData.quoteHi
                  : previewData.quoteEn}
              </h3>

              {/* Divider */}
              <div className="flex justify-center mb-6">
                <div
                  className="
                    w-24
                    h-1
                    rounded-full
                    bg-gradient-to-r
                    from-saffron
                    to-brass
                  "
                />
              </div>

              {/* Description */}
              <p
                className="
                  text-center
                  text-stone-600
                  leading-relaxed
                  max-w-lg
                  mx-auto
                  mb-8
                  text-sm
                  md:text-base
                  font-serif
                  italic
                "
              >
                {lang === 'hi'
                  ? previewData.quoteDescriptionHi
                  : previewData.quoteDescriptionEn}
              </p>

              {/* Values */}
              {values.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                  {values.map((item, index) => (
                    <div
                      key={index}
                      className="
                        bg-white/80
                        backdrop-blur-sm
                        border
                        border-stone-200
                        rounded-xl
                        py-3
                        px-2
                        text-center
                        shadow-sm
                      "
                    >
                      <span
                        className="
                          text-xs
                          md:text-sm
                          font-semibold
                          text-stone-700
                        "
                      >
                        {item}
                      </span>
                    </div>
                  ))}

                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutPreview;