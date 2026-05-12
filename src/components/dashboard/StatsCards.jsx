import { TrendingUp, TrendingDown } from 'lucide-react';
import { STATS } from '../../constants/mockData';

// Map icon keys to custom image sources from public folder
const ICON_MAP = {
  active: '/book-open-reader 1.png',
  risk: '/fi_9485782.png',
  courses: '/e-learning 1.png',
  completion: '/degree-credential 1.png',
};

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-[10px]">
      {STATS.map((stat, i) => {
        const iconSrc = ICON_MAP[stat.icon];
        return (
          <div
            key={i}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 xl:px-6 xl:py-5 flex items-start justify-between"
          >
            {/* Left: label + value + trend */}
            <div className="flex flex-col gap-1.5">
              <p className="text-sm text-[#64748b] font-normal">{stat.label}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[1.5rem] xl:text-[2rem] font-bold text-gray-900 leading-none">{stat.value}</span>
                {stat.suffix && (
                  <span className="text-base text-gray-900 font-bold">{stat.suffix}</span>
                )}
              </div>
              {stat.trend && (
                <div className={`flex items-center gap-1 text-xs font-medium ${stat.trendUp ? 'text-[#1a9e8f]' : 'text-red-500'}`}>
                  {stat.trendUp
                    ? <TrendingUp size={12} />
                    : <TrendingDown size={12} />
                  }
                  <span>{stat.trend}</span>
                </div>
              )}
            </div>

            {/* Right: icon box */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: stat.iconBg }}
            >
              {iconSrc ? (
                <img src={iconSrc} alt={stat.label} className="w-6 h-6 object-contain" />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
