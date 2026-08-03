import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Megaphone, CalendarCheck, Users, Image, UsersRound, Settings, LogOut, ArrowLeft } from 'lucide-react';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminUser, setAdminUser] = React.useState(null);

  useEffect(() => {
    const adminInfo = localStorage.getItem('adminInfo');
    if (!adminInfo) {
      navigate('/admin/login');
    } else {
      try {
        setAdminUser(JSON.parse(adminInfo));
      } catch (err) {
        localStorage.removeItem('adminInfo');
        navigate('/admin/login');
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminInfo');
    navigate('/admin/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Announcements', path: '/admin/announcements', icon: Megaphone },
    { name: 'Events / Calendar', path: '/admin/events', icon: CalendarCheck },
    { name: 'Management Team', path: '/admin/team', icon: Users },
    { name: 'Gallery Preview', path: '/admin/gallery', icon: Image },
    { name: 'Devotee Records', path: '/admin/devotees', icon: UsersRound },
    { name: 'Temple & Donation Info', path: '/admin/settings', icon: Settings },
    { name: 'About Page Content', path: '/admin/about', icon: UsersRound },
    {name: 'About Page Preview', path: '/admin/about-preview', icon: UsersRound },
  ];

  const isActive = (path) => location.pathname === path;

  if (!adminUser) return null; // Wait for check

  return (
    <div className="flex min-h-screen bg-stone-100 text-stone-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col border-r border-stone-800">
        {/* Logo area */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-stone-800 bg-stone-950">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl">🪔</span>
            <span className="font-serif font-bold text-white text-base">Mandir Admin</span>
          </Link>
          <Link to="/" className="text-stone-500 hover:text-white transition-colors" title="Back to Public Site">
            <ArrowLeft size={16} />
          </Link>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow py-6 px-4 flex flex-col gap-1.5">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3.5 px-4.5 py-3 rounded-lg text-sm font-semibold transition-all duration-150
                ${isActive(item.path) 
                  ? 'bg-saffron text-white shadow-md shadow-saffron/20' 
                  : 'text-stone-400 hover:bg-stone-800 hover:text-white'}
              `}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Footer Area with logout */}
        <div className="p-4 border-t border-stone-800 bg-stone-950">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white leading-none mb-1">
                {adminUser.username}
              </span>
              <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">
                Administrator
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-stone-700 rounded-lg text-sm text-stone-400 hover:text-white hover:border-white transition-all cursor-pointer"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Work Area */}
      <div className="flex-grow flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-stone-200 flex items-center justify-between px-8 shadow-sm">
          <h2 className="text-xl font-bold font-serif text-stone-800">
            {menuItems.find((item) => isActive(item.path))?.name || 'Admin Area'}
          </h2>
          <div className="flex items-center gap-4 text-xs font-semibold text-stone-500">
            <span>Uttarkashi Mandir Portal</span>
            <span>•</span>
            <span>July 2026</span>
          </div>
        </header>

        {/* Main Content Scroll container */}
        <main className="flex-grow p-8 overflow-y-auto max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
