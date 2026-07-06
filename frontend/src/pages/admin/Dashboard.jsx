import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { devoteeAPI, eventAPI, announcementAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import { UsersRound, CalendarCheck, Megaphone, Settings } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ devotees: 0, events: 0, announcements: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [devRes, evRes, annRes] = await Promise.all([
          devoteeAPI.getAll(),
          eventAPI.getAll(),
          announcementAPI.getAll()
        ]);
        setStats({
          devotees: devRes.data.length,
          events: evRes.data.length,
          announcements: annRes.data.length
        });
      } catch (err) {
        console.error('Failed to load stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loader size="medium" />;

  const quickLinks = [
    { title: 'Registered Devotees', desc: 'View, search, and manage registered devotees membership list.', icon: UsersRound, path: '/admin/devotees', color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Announcements', desc: 'Update or add new alerts to the home scrolling news strip.', icon: Megaphone, path: '/admin/announcements', color: 'bg-orange-50 text-orange-600' },
    { title: 'Events & Calendar', desc: 'Add new festivals or Ekadashi fasts to the Vaishnav calendar database.', icon: CalendarCheck, path: '/admin/events', color: 'bg-blue-50 text-blue-600' },
    { title: 'Temple Configurations', desc: 'Update Aarti schedules, donation UPI codes, and banking transfer details.', icon: Settings, path: '/admin/settings', color: 'bg-stone-100 text-stone-700' },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Quick stats numbers row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white border border-stone-200 flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <UsersRound size={28} />
          </div>
          <div>
            <span className="text-stone-400 text-xs font-bold uppercase tracking-wider block font-sans">Total Devotees</span>
            <span className="text-3xl font-extrabold text-stone-850 font-mono">{stats.devotees}</span>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-stone-200 flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <CalendarCheck size={28} />
          </div>
          <div>
            <span className="text-stone-400 text-xs font-bold uppercase tracking-wider block font-sans">Calendar Dates</span>
            <span className="text-3xl font-extrabold text-stone-850 font-mono">{stats.events}</span>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-stone-200 flex items-center gap-4">
          <div className="p-4 bg-orange-50 text-orange-600 rounded-xl">
            <Megaphone size={28} />
          </div>
          <div>
            <span className="text-stone-400 text-xs font-bold uppercase tracking-wider block font-sans">Announcements</span>
            <span className="text-3xl font-extrabold text-stone-850 font-mono">{stats.announcements}</span>
          </div>
        </Card>
      </div>

      {/* Quick buttons */}
      <h3 className="font-serif font-bold text-lg text-stone-800 mt-6 mb-2">Quick Admin Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quickLinks.map((link) => (
          <Card
            key={link.title}
            onClick={() => navigate(link.path)}
            className="p-6 bg-white border border-stone-200 cursor-pointer hover:shadow-md hover:border-saffron/20 transition-all flex gap-4 items-start"
          >
            <div className={`p-3 rounded-lg ${link.color} shrink-0`}>
              <link.icon size={22} />
            </div>
            <div>
              <h4 className="font-serif font-bold text-stone-800 text-base">{link.title}</h4>
              <p className="text-stone-500 text-xs mt-1 leading-relaxed">{link.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
