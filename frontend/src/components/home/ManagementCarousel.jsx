import React, { useEffect, useState } from 'react';
import { managementAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Loader from '../common/Loader';
import { User, Phone } from 'lucide-react';

const ManagementCarousel = () => {
  const { lang, t } = useLanguage();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const { data } = await managementAPI.getAll();
        setMembers(data);
      } catch (err) {
        console.error('Failed to load team members', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) return <Loader size="small" />;
  if (members.length === 0) return null;

  return (
    <section className="py-10 border-b border-stone-250/20">
      <SectionTitle
        title={t('committeeTitle')}
        subtitle={lang === 'hi' ? 'प्रबंधक एवं पुरोहित' : 'Temple Administrators'}
      />
      
      {/* Horizontally scrollable on mobile, grid on desktop */}
      <div className="flex overflow-x-auto pb-4 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 scroll-smooth snap-x snap-mandatory">
        {members.slice(0, 4).map((member) => (
          <div key={member._id} className="min-w-[270px] md:min-w-0 snap-center shrink-0">
            <Card className="h-full flex flex-col items-center text-center p-6 bg-white hover:shadow-lg transition-all duration-300">
              {/* Member Photo or Default Icon */}
              <div className="w-24 h-24 rounded-full bg-cream-dark border-2 border-brass/50 overflow-hidden flex items-center justify-center mb-4 text-stone-400 shrink-0">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <User size={44} className="text-stone-300" />
                )}
              </div>
              
              <h4 className="font-serif font-bold text-stone-800 text-lg leading-snug">
                {member.name}
              </h4>
              <p className="text-saffron font-bold text-xs mt-1 uppercase tracking-wider font-sans">
                {member.role}
              </p>
              <p className="text-stone-500 text-xs mt-3 px-2 line-clamp-3 leading-relaxed">
                {member.description}
              </p>
              
              {member.contact && (
                <div className="mt-auto pt-4">
                  <a 
                    href={`tel:${member.contact}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 bg-stone-50 hover:bg-saffron/10 hover:text-saffron transition-all px-3 py-1.5 rounded-full border border-stone-200"
                  >
                    <Phone size={12} />
                    <span>{member.contact}</span>
                  </a>
                </div>
              )}
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ManagementCarousel;
