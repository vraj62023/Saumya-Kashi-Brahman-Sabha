import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import SectionTitle from '../common/SectionTitle';

const Introduction = () => {
  const { t } = useLanguage();
  return (
    <section className="py-10 border-b border-stone-250/20">
      <SectionTitle
        title={t('historyTitle')}
        subtitle={t('historySubtitle')}
      />
      <div className="max-w-3xl mx-auto text-center px-4">
        <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed mb-4">
          {t('heroDesc')}
        </p>
        <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed">
          {t('contributionDesc')}
        </p>
      </div>
    </section>
  );
};

export default Introduction;
