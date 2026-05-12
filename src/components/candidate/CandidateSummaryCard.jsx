import { CANDIDATE } from '../../constants/mockData';

// variant="default"  → CandidateDetails style (rounded-2xl, smaller avatar)
// variant="detailed" → Deployments style (rounded-[24px], larger avatar, bigger padding)
export default function CandidateSummaryCard({ variant = 'default' }) {
  const isDetailed = variant === 'detailed';

  return (
    <div className={`bg-white border border-gray-100 shadow-sm flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4
      ${isDetailed ? 'rounded-[24px] p-5 md:py-6 md:px-8' : 'rounded-2xl p-4 md:p-5'}`}
    >
      {/* Left: avatar + info */}
      <div className="flex items-center gap-4">
        <div className={`rounded-full bg-[#f43f5e] flex items-center justify-center shrink-0 overflow-hidden border-2 border-white shadow-sm
          ${isDetailed
            ? 'w-14 h-14 md:w-[72px] md:h-[72px]'
            : 'w-12 h-12 md:w-14 md:h-14 border-4'
          }`}
        >
          <img src="/girl.png" alt="Candidate" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col justify-center min-w-0">
          <h2 className={`font-bold text-gray-800 tracking-tight leading-tight mb-1
            ${isDetailed ? 'text-[18px] md:text-[20px]' : 'text-[17px] md:text-[19px]'}`}
          >
            {CANDIDATE.name}
          </h2>
          <p className={`text-[#64748b] font-normal flex flex-col sm:flex-row sm:items-center gap-1
            ${isDetailed ? 'text-[13px] md:text-[14px]' : 'text-[12px] md:text-[13px]'}`}
          >
            <span className="truncate block sm:inline sm:min-w-0">{CANDIDATE.email}</span>
            <span className="block sm:inline whitespace-nowrap">| Enrolled {CANDIDATE.enrolled}</span>
          </p>
        </div>
      </div>

      {/* Right: stats + progress */}
      <div className="flex items-center gap-3">
        {/* Unified Stats Box */}
        <div className="flex items-center bg-[#E1F2F1] rounded-xl px-1 py-2.5 flex-1 xl:w-[369px] xl:flex-none shrink-0">
          <div className="flex flex-col items-center px-3 md:px-5 flex-1">
            <span className="text-[11px] text-[#64748b] mb-0.5 whitespace-nowrap">Sessions</span>
            <span className="text-[14px] md:text-[15px] font-bold text-[#079585]">
              {CANDIDATE.sessions}
            </span>
          </div>
          <div className="w-px h-7 md:h-8 bg-[#079585]/40 shrink-0" />
          <div className="flex flex-col items-center px-3 md:px-5 flex-1">
            <span className="text-[11px] text-[#64748b] mb-0.5 whitespace-nowrap">Verifications</span>
            <span className="text-[14px] md:text-[15px] font-bold text-[#079585]">
              {CANDIDATE.verifications}
            </span>
          </div>
          <div className="w-px h-7 md:h-8 bg-[#079585]/40 shrink-0" />
          <div className="flex flex-col items-center px-3 md:px-5 flex-1">
            <span className="text-[11px] text-[#64748b] mb-0.5 whitespace-nowrap">Time Spent</span>
            <span className="text-[14px] md:text-[15px] font-bold text-[#079585] whitespace-nowrap">
              42h 4min
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="flex flex-col items-center justify-center min-w-[72px] shrink-0">
          <span className="text-[18px] md:text-[20px] font-bold text-gray-800 leading-none mb-1.5">
            {CANDIDATE.progress}%
          </span>
          <span className="bg-[#F59E0B1F] text-[#F59E0B] px-3 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap">
            {CANDIDATE.status}
          </span>
        </div>
      </div>
    </div>
  );
}
