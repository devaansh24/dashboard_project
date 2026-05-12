import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Avatar from '../ui/Avatar';
import { PERFORMANCE_DATA } from '../../constants/mockData';

export default function PerformanceOverview() {
  return (
    <Card className="h-full px-0 py-0 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-5 pb-4 border-b border-transparent shrink-0">
        <h3 className="text-[16px] font-semibold text-gray-900">Performance Overview</h3>
      </div>

      {/* Leaderboard rows */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        {PERFORMANCE_DATA.map((person, i) => (
          <Link
            key={person.name}
            to="/candidate"
            className={`flex items-center gap-4 group hover:bg-gray-50 px-5 py-3.5 transition-colors ${
              i !== PERFORMANCE_DATA.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            {/* Rank number */}
            <span className="text-[13px] text-[#64748b] font-medium w-4 shrink-0 text-center">{i + 1}</span>

            {/* Avatar — uses per-person colors from data */}
            <Avatar
              initials={person.avatar}
              bg={person.avatarBg}
              color={person.avatarColor}
              size="xl"
            />

            {/* Name + course */}
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold text-gray-800 group-hover:text-[#1a9e8f] transition-colors truncate">
                {person.name}
              </p>
              <p className="text-[12px] text-[#64748b] truncate mt-0.5">{person.course}</p>
            </div>

            {/* Score */}
            <span className="text-[14px] font-bold text-emerald-500 shrink-0">{person.score}%</span>
          </Link>
        ))}
      </div>
    </Card>
  );
}
