import { Bell, Moon, ChevronRight, Menu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function TopNav({ onMenuClick }) {
  const location = useLocation();
  const isCandidateRoute = location.pathname === '/candidate' || location.pathname === '/deployments';

  return (
    <header className="h-[72px] bg-transparent flex items-center justify-between px-4 sm:px-6 shrink-0 gap-2">

      {/* Left side: hamburger (mobile) + Breadcrumbs or empty */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — only on mobile */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        {isCandidateRoute && (
          <div className="hidden md:flex items-center gap-1.5 text-[13px] font-medium text-[#64748b] min-w-0">
            <div className="flex items-center gap-1 text-gray-700 hover:text-gray-900 cursor-pointer transition-colors shrink-0">
              <img src="/home.png" alt="Home" className="w-4 h-4 object-contain" />
            </div>
            <ChevronRight size={14} className="text-[#64748b] shrink-0" />
            <span className="hover:text-gray-800 cursor-pointer transition-colors shrink-0">My Courses</span>
            <ChevronRight size={14} className="text-[#64748b] shrink-0" />
            <span className="hover:text-gray-800 cursor-pointer transition-colors truncate">Machine Learning Fundamentals</span>
            <ChevronRight size={14} className="text-[#64748b] shrink-0" />
            <span className="text-gray-800 truncate">Candidate Details</span>
          </div>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Send Feedback button — hidden on xs */}
        <button className="hidden sm:flex items-center gap-2 bg-[#079585] hover:bg-[#068072] text-white text-[13px] font-semibold px-4 py-2 rounded-full transition-colors shadow-sm">
          Send Feedback
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Bell icon */}
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#eaf8f4] hover:bg-[#d8f0ea] transition-colors relative">
            <Bell size={18} className="text-[#0f766e]" strokeWidth={2} />
          </button>

          {/* Moon / dark mode icon */}
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#eaf8f4] hover:bg-[#d8f0ea] transition-colors">
            <Moon size={18} className="text-[#0f766e]" strokeWidth={2} />
          </button>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-6 bg-gray-200 mx-1" />

        {/* Avatar + Name */}
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-gray-200 bg-white shrink-0">
            <img
              src="/Avatar.png"
              alt="Atheeb"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="hidden sm:block text-[15px] font-bold text-gray-900 group-hover:text-[#0f766e] transition-colors">
            Atheeb
          </span>
        </div>
      </div>
    </header>
  );
}
