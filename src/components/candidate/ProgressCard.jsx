import { Lock } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import SkillBar from '../ui/SkillBar';

export default function ProgressCard({ title, subtitle, status, skillGaps, skillsCovered, locked, belowThreshold, score, showVideo, progressPct, topHalfClass }) {
  const hasExtraTopContent = score || progressPct !== undefined;

  return (
    <div className={`rounded-[20px] border border-slate-200 shadow-sm flex flex-col min-h-[310px] relative overflow-hidden ${locked ? 'bg-slate-100' : 'bg-white'}`}>

      {/* Top Half */}
      <div className={`p-6 flex flex-col ${topHalfClass || 'min-h-[165px]'} shrink-0 ${hasExtraTopContent ? 'pb-4' : 'pb-5'}`}>
        <StatusBadge status={status} className="mb-4 w-fit" />

        <div className="flex items-start justify-between relative">
          <div className="pr-20">
            <h4 className="text-[18px] font-bold text-gray-900 leading-tight">{title}</h4>
            {subtitle && !locked && progressPct === undefined && <p className="text-[13px] font-medium text-[#64748b] mt-1.5">{subtitle}</p>}
          </div>
          {showVideo && (
            <div className="absolute -top-2 right-0 flex flex-col items-center">
              <img src="/proctoredicon.png" alt="Proctored Video" className="w-10 h-10 mb-1.5 object-contain shadow-sm rounded-full" />
              <span className="text-[12px] font-medium text-[#64748b]">Proctored Video</span>
            </div>
          )}
        </div>

        {score && (
          <div className="mt-4 flex items-baseline gap-2.5">
            <span className={`text-[40px] font-bold leading-none tracking-tight ${belowThreshold ? 'text-[#ef4444]' : 'text-[#0f766e]'}`}>{score}%</span>
            <span className={`text-[18px] font-medium ${belowThreshold ? 'text-[#64748b]' : 'text-gray-900'}`}>{belowThreshold ? 'Below Threshold' : 'Overall Score'}</span>
          </div>
        )}

        {progressPct !== undefined && (
          <div className="mt-4 mb-2">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[13px] font-medium text-[#475569]">{subtitle}</span>
            </div>
            <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#16a34a] rounded-full" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Half */}
      <div className={`border-t border-slate-200 flex-1 flex flex-col ${locked ? 'p-6 justify-center items-center' : `bg-white p-6 ${hasExtraTopContent ? 'pt-5' : 'pt-6'}`}`}>
        {!locked ? (
          <>
            {skillGaps && skillGaps.length > 0 && (
              <div>
                <p className="text-[18px] font-bold text-gray-900 mb-5">Skill Gaps</p>
                <div className="space-y-6">
                  {skillGaps.map((sg) => (
                    <div key={sg.skill} className="flex flex-col gap-2">
                      <span className="text-[15px] font-medium text-[#475569]">{sg.skill}</span>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <SkillBar percentage={sg.pct} variant="gradient" />
                        </div>
                        <span className="text-[18px] font-semibold text-gray-900 w-10 text-right">{sg.pct}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {skillsCovered && skillsCovered.length > 0 && (
              <div>
                <p className="text-[18px] font-bold text-gray-900 mb-5">Skills Covered</p>
                <div className="flex flex-col">
                  {skillsCovered.map((sc) => (
                    <div key={sc.skill} className="flex items-center justify-between py-4 border-b border-slate-200 last:border-0 last:pb-0">
                      <span className="text-[15px] font-medium text-[#475569]">{sc.skill}</span>
                      <span className="text-[16px] font-bold text-gray-900">{sc.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <Lock size={44} className="text-slate-500 mb-4" strokeWidth={1.5} />
            <p className="text-[16px] font-medium text-slate-500 text-center max-w-[220px] leading-snug">
              {subtitle || 'Unlocks After Previous Completion'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
