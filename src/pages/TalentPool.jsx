import { useMemo, useState } from 'react';
import { Search, ExternalLink, Mail, Phone, Globe } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Avatar from '../components/ui/Avatar';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { useUsers } from '../hooks/useUsers';

function UserRow({ user, index }) {
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar initials={user.name.slice(0, 2).toUpperCase()} index={index} size="sm" />
          <div>
            <p className="text-sm font-medium text-gray-800 group-hover:text-[#1a9e8f] transition-colors">
              {user.name}
            </p>
            <p className="text-xs text-[#64748b]">{user.username}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Mail size={12} className="text-[#64748b]" />
          {user.email}
        </div>
      </td>
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Phone size={12} className="text-[#64748b]" />
          {user.phone}
        </div>
      </td>
      <td className="px-5 py-3.5">
        <p className="text-xs text-gray-600">{user.company?.name}</p>
        <p className="text-[10px] text-[#64748b]">{user.company?.catchPhrase}</p>
      </td>
      <td className="px-5 py-3.5">
        <p className="text-xs text-gray-600">{user.address?.city}</p>
      </td>
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-1.5 text-xs text-[#1a9e8f] hover:underline cursor-pointer">
          <Globe size={12} />
          {user.website}
        </div>
      </td>
      <td className="px-5 py-3.5">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium bg-[#e8f7f5] text-[#1a9e8f] border border-[#b2e8e2]">
          Active
        </span>
      </td>
    </tr>
  );
}

export default function TalentPool() {
  const { users, loading, error, retry } = useUsers();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.company?.name.toLowerCase().includes(q)
    );
  }, [users, search]);

  return (
    <AppLayout>
      <div className="p-3 lg:p-5 xl:p-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Table header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-4 border-b border-gray-100">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">All Candidates</h3>
              <p className="text-xs text-[#64748b] mt-0.5">
                {loading ? 'Loading...' : `${filtered.length} candidates`}
              </p>
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search candidates..."
                className="pl-8 pr-4 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a9e8f]/20 focus:border-[#1a9e8f] w-full sm:w-60 transition-all"
              />
            </div>
          </div>

          {/* States */}
          {loading && <LoadingSpinner message="Fetching candidates..." />}
          {error && <ErrorState message={error} onRetry={retry} />}

          {!loading && !error && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 gap-2">
              <Search size={32} className="text-gray-300" />
              <p className="text-sm text-[#64748b]">No candidates found for "{search}"</p>
              <button onClick={() => setSearch('')} className="text-xs text-[#1a9e8f] hover:underline">
                Clear search
              </button>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {['Candidate', 'Email', 'Phone', 'Company', 'City', 'Website', 'Status'].map((col) => (
                      <th key={col} className="px-5 py-3 text-left text-[10px] font-semibold text-[#64748b] uppercase tracking-wider">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user, i) => (
                    <UserRow key={user.id} user={user} index={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
