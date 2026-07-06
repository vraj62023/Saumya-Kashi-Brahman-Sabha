import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Calendar, Image, Users, HeartHandshake, UserCircle, Menu, X, Bell, Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import AnnouncementBar from '../common/AnnouncementBar';
import FloatingDonate from '../common/FloatingDonate';

const PublicLayout = () => {
  const location = useLocation();
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: t('home'), path: '/', icon: Home },
    { name: t('events'), path: '/events', icon: Bell },
    { name: t('calendar'), path: '/calendar', icon: Calendar },
    { name: t('gallery'), path: '/gallery', icon: Image },
    { name: t('team'), path: '/team', icon: Users },
    { name: t('donation'), path: '/donation', icon: HeartHandshake },
    { name: t('profile'), path: '/profile', icon: UserCircle },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Desktop Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1.5 md:gap-2 shrink min-w-0">
            <span className="text-2xl md:text-3xl animate-pulse shrink-0">🪔</span>
            <div className="flex flex-col justify-center min-w-0">
              <h1 className="font-serif font-bold text-sm sm:text-base md:text-xl text-stone-850 tracking-wide leading-tight md:leading-none line-clamp-2 md:line-clamp-none">
                {t('templeTitle')}
              </h1>
              <p className="text-[8px] md:text-[10px] text-saffron font-bold uppercase tracking-widest mt-0.5 md:mt-1 truncate">
                {t('templeLocation')}
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-semibold text-sm transition-colors duration-150 border-b-2 py-2 px-1
                  ${isActive(item.path) 
                    ? 'border-saffron text-saffron' 
                    : 'border-transparent text-stone-600 hover:text-saffron hover:border-saffron/30'}
                `}
              >
                {item.name}
              </Link>
            ))}

            {/* Language Switcher Desktop */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-xs font-bold text-stone-600 bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1.5 hover:bg-saffron/10 hover:text-saffron transition-all cursor-pointer font-sans"
            >
              <Languages size={14} />
              <span>{lang === 'hi' ? 'EN' : 'हिन्दी'}</span>
            </button>

            <Link 
              to="/admin/login" 
              className="text-xs text-stone-400 hover:text-stone-600 border border-stone-300 rounded px-2.5 py-1.5 transition-colors font-sans"
            >
              Admin
            </Link>
          </nav>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Language Toggle Mobile */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-xs font-bold text-stone-600 bg-stone-50 border border-stone-200 rounded-lg px-2 py-1 hover:bg-saffron/10 hover:text-saffron transition-all cursor-pointer font-sans"
            >
              <Languages size={14} />
              <span>{lang === 'hi' ? 'EN' : 'हि'}</span>
            </button>

            <Link 
              to="/admin/login" 
              className="text-xs text-stone-400 border border-stone-300 rounded px-2 py-1 font-sans"
            >
              Admin
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-700 hover:text-saffron p-1.5 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bg-white border-b border-stone-200 shadow-lg z-50 transition-all duration-300">
          <nav className="flex flex-col py-4 px-6 gap-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 py-2 px-3 rounded-lg font-medium text-base transition-colors
                  ${isActive(item.path) 
                    ? 'bg-saffron/10 text-saffron' 
                    : 'text-stone-600 hover:bg-stone-50 hover:text-saffron'}
                `}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Main Page Area */}
      <main className="flex-grow pb-24 lg:pb-10">
        <Outlet />
      </main>

      {/* Floating Diya Donate Button */}
      <FloatingDonate />

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-stone-200 shadow-2xl z-50 flex items-center justify-around h-16 px-2">
        {navItems.filter((_, i) => [0, 1, 2, 5, 6].includes(i)).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center w-14 h-12 transition-colors
              ${isActive(item.path) ? 'text-saffron' : 'text-stone-500 hover:text-saffron'}
            `}
          >
            <item.icon size={18} className={isActive(item.path) ? 'scale-110' : ''} />
            <span className="text-[9px] mt-1 font-bold whitespace-nowrap leading-none font-sans">
              {item.name.split(' ')[0]}
            </span>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-10 border-t-4 border-saffron hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif">🪔</span>
            <div className="text-left">
              <span className="font-serif font-bold text-white text-lg block">{t('templeTitle')}</span>
              <span className="text-xs text-stone-500">{t('templeLocationDesc')}</span>
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <Link to="/about" className="hover:text-white transition-colors">{t('about')}</Link>
            <Link to="/calendar" className="hover:text-white transition-colors">{t('calendar')}</Link>
            <Link to="/donation" className="hover:text-white transition-colors">{t('donation')}</Link>
            <Link to="/profile" className="hover:text-white transition-colors">{t('profile')}</Link>
            <Link to="/admin/login" className="hover:text-white transition-colors text-stone-500">Admin</Link>
          </div>
          <p className="text-xs text-stone-600 font-sans">
            © {new Date().getFullYear()} {t('templeTitle')}. {t('copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
