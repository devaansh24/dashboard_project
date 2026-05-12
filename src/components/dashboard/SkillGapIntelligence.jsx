import Card from '../ui/Card';
import SkillBar from '../ui/SkillBar';
import { SKILL_GAP_DATA } from '../../constants/mockData';

export default function SkillGapIntelligence() {
  return (
    <Card className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900">Skill Gap Intelligence</h3>
          <p className="text-[12px] text-[#64748b] mt-0.5">% of candidates lacking each skill</p>
        </div>
        <span className="bg-[#ffe4e6] text-[#f43f5e] text-[12px] font-semibold px-4 py-1.5 rounded-full shrink-0">
          8 Gaps Detected
        </span>
      </div>

      {/* Skill bars */}
      <div className="space-y-8 mb-6">
        {SKILL_GAP_DATA.map((item) => (
          <div key={item.skill} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-gray-700">{item.skill}</span>
              <span className="text-[13px] font-bold text-gray-700">{item.percentage}%</span>
            </div>
            <SkillBar percentage={item.percentage} variant="gradient" />
          </div>
        ))}
      </div>

      {/* AI insight banner */}
      <div className="mt-auto bg-[#0795852E] rounded-lg flex flex-col sm:flex-row items-stretch">
        <div className="flex items-center gap-3 px-4 py-3.5 flex-1">
          <img src="/bulb.png" alt="Insight" className="w-5 h-5 shrink-0 object-contain" />
          <p className="text-[13px] text-gray-800 leading-snug">
            <strong>Python is the top gap</strong> — 78% of candidates lack it. Deploying Python Fundamentals could resolve
            320+ gaps immediately.
          </p>
        </div>
        <div className="px-4 sm:px-5 sm:border-l border-t sm:border-t-0 border-[#a7e2cb] shrink-0 flex items-center py-3 sm:py-0">
          <button className="text-[13px] font-semibold text-[#079585] hover:text-[#068072] whitespace-nowrap transition-colors">
            Deploy Course →
          </button>
        </div>
      </div>
    </Card>
  );
}
