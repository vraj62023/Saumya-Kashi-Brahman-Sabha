import React, { useEffect, useState } from 'react';
import { managementAPI } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import PageBanner from '../../components/common/PageBanner';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { User, Phone } from 'lucide-react';

const TeamPage = () => {
  const { lang, t } = useLanguage();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const { data } = await managementAPI.getAll();
        setMembers(data);
      } catch (err) {
        console.error('Failed to load team', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) return <Loader size="large" />;

  return (
    <div className="py-4 text-center">
      <PageBanner
        title={t('committeeTitle')}
        description={t('teamDesc')}
        bgImage="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80"
      />

      {members.length === 0 ? (
        <EmptyState message={t('noTeam')} icon={User} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
          {members.map((member) => (
            <Card key={member._id} className="flex flex-col items-center text-center p-6 bg-white hover:shadow-lg transition-all duration-300 border border-stone-200">
              {/* Member Photo or Default Icon */}
              <div className="w-28 h-28 rounded-full bg-stone-100 border-2 border-brass/50 overflow-hidden flex items-center justify-center mb-4 text-stone-400 shrink-0">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <User size={52} className="text-stone-300" />
                )}
              </div>

              <h4 className="font-serif font-bold text-stone-850 text-lg leading-tight">
                {member.name}
              </h4>
              <p className="text-saffron font-bold text-xs uppercase tracking-wider font-sans mt-1.5">
                {member.role}
              </p>
              <p className="text-stone-500 text-xs md:text-sm mt-3 px-2 leading-relaxed font-sans">
                {member.description}
              </p>

              {member.contact && (
                <div className="mt-auto pt-5 font-sans">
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
          ))}
        </div>
      )}
    </div>
  );
};

export default TeamPage;
