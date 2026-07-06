import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import SectionTitle from '../../components/common/SectionTitle';

const AboutPage = () => {
  const { lang, t } = useLanguage();
  return (
    <div className="py-4 text-left">
      <PageBanner
        title={t('about')}
        description={lang === 'hi' ? 'मंदिर की स्थापना, उद्देश्य एवं सेवा प्रकल्पों की जानकारी।' : 'Learn about the history, vision, and activities of the temple.'}
        bgImage="https://images.unsplash.com/photo-1627662236973-4f8259fa2441?auto=format&fit=crop&w=1200&q=80"
      />
      
      <div className="max-w-4xl mx-auto px-4 flex flex-col gap-8">
        <Card className="p-6 md:p-8 bg-white border border-stone-200">
          <SectionTitle 
            title={lang === 'hi' ? 'मंदिर का इतिहास' : 'History of the Temple'} 
            subtitle={lang === 'hi' ? 'पावन पृष्ठभूमि' : 'Spiritual Background'} 
            align="left" 
            className="mb-4" 
          />
          <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-4 font-sans">
            {lang === 'hi'
              ? 'हिमालय के पावन पर्वत शिखरों के बीच, उत्तरकाशी नगर में स्थित श्री राधा कृष्ण मंदिर अध्यात्म का एक अनुपम पुंज है। इस पावन देवस्थान की स्थापना स्थानीय साधकों और परम वैष्णव संतों की प्रेरणा से हुई थी।'
              : 'Situated amidst the holy mountain peaks of the Himalayas in Uttarkashi, Shri Radha Krishna Mandir is a unique center of spiritual light. This sacred shrine was established through the inspiration of local seekers and Vaishnav saints.'}
          </p>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed font-sans">
            {lang === 'hi'
              ? 'यहाँ प्रत्येक दिन होने वाले संकीर्तन, वैदिक शांति पाठ तथा गौ-सेवा ने इसे समस्त क्षेत्र में प्रसिद्ध कर दिया है। भागीरथी (गंगा) मैया के सन्निकट होने से मंदिर का आध्यात्मिक महत्व और भी बढ़ जाता है।'
              : 'The daily kirtan recitations, Vedic prayers, and cow service have made this temple popular throughout the region. Being located near the Holy Ganges (Bhagirathi) river further enhances its spiritual significance.'}
          </p>
        </Card>

        <Card className="p-6 md:p-8 bg-white border border-stone-200">
          <SectionTitle 
            title={lang === 'hi' ? 'समिति का उद्देश्य' : 'Objectives of the Samiti'} 
            subtitle={lang === 'hi' ? 'सेवा एवं समर्पण' : 'Vision & Mission'} 
            align="left" 
            className="mb-4" 
          />
          <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-6 font-sans">
            {lang === 'hi'
              ? 'मंदिर प्रबंधन समिति एक गैर-लाभकारी न्यास (Trust) है जो पूर्णतः भक्तों के दान और सहयोग से संचालित होती है। हमारा मुख्य उद्देश्य सनातन वैदिक धर्म का प्रचार-प्रसार करना तथा स्थानीय जनसमुदाय के कल्याण के लिए काम करना है।'
              : 'The temple management committee is a non-profit trust operated entirely by devotee donations and support. Our primary objective is to propagate Sanatan Vedic Dharma and serve the welfare of the local community.'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            <div className="p-4 bg-cream rounded-xl border border-stone-150">
              <span className="text-2xl block mb-2">🌸</span>
              <h5 className="font-bold text-stone-850 text-sm mb-1">
                {lang === 'hi' ? 'अध्यात्म जागरण' : 'Spiritual Awakening'}
              </h5>
              <p className="text-stone-500 text-xs leading-relaxed">
                {lang === 'hi' 
                  ? 'नित्य संकीर्तन, आरती, और विशेष अवसरों पर भागवत कथा ज्ञान यज्ञ का आयोजन।' 
                  : 'Daily kirtans, prayers, and holding holy scripture recitations on festivals.'}
              </p>
            </div>
            <div className="p-4 bg-cream rounded-xl border border-stone-150">
              <span className="text-2xl block mb-2">🍲</span>
              <h5 className="font-bold text-stone-850 text-sm mb-1">
                {lang === 'hi' ? 'नर सेवा ही नारायण सेवा' : 'Selfless Charity'}
              </h5>
              <p className="text-stone-500 text-xs leading-relaxed">
                {lang === 'hi' 
                  ? 'तीर्थयात्रियों, संन्यासियों और जरूरतमंदों के लिए नित्य निःशुल्क भंडारा सेवा।' 
                  : 'Providing free daily hot bhandara meals to travelers, saints, and pilgrims.'}
              </p>
            </div>
            <div className="p-4 bg-cream rounded-xl border border-stone-150">
              <span className="text-2xl block mb-2">📚</span>
              <h5 className="font-bold text-stone-850 text-sm mb-1">
                {lang === 'hi' ? 'संस्कृति संरक्षण' : 'Culture Protection'}
              </h5>
              <p className="text-stone-500 text-xs leading-relaxed">
                {lang === 'hi' 
                  ? 'संस्कृत पाठ्यशाला एवं वैदिक संस्कारों के संवर्धन हेतु बालकों को शिक्षा प्रदान करना।' 
                  : 'Running a Sanskrit school and teaching children traditional Vedic values.'}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AboutPage;
