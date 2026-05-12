import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Rocket, Users, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/deployments', label: 'Deployment', icon: Rocket },
  { to: '/talent-pool', label: 'Talent Pool', icon: Users },
];

export default function Sidebar({ onClose }) {
  return (
    <aside className="w-[240px] md:w-[260px] lg:w-[312px] min-h-screen h-full bg-white border-r border-gray-100 flex flex-col justify-between shrink-0 pt-8 md:pt-12 px-4 md:px-6 pb-6 transition-all duration-200">
      <div>
        {/* Logo row with close button on mobile */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center px-1 md:px-2">
            <img src="/Berribot.svg" alt="BerriBot Logo" className="h-7 md:h-8 object-contain" />
          </div>
          {/* Close button — only on mobile drawer */}
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col space-y-1 md:space-y-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={label}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 md:gap-4 px-3 md:px-4 py-2.5 md:py-3 rounded-xl text-[14px] md:text-[15px] font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#E1F2F1] text-[#079585]'
                    : 'text-[#64748b] hover:bg-gray-50 hover:text-gray-800'
                }`
              }
            >
              <Icon size={18} className="shrink-0 md:w-5 md:h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div></div>
    </aside>
  );
}
