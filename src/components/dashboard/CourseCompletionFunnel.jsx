import Card from '../ui/Card';
import { COMPLETION_FUNNEL } from '../../constants/mockData';

export default function CourseCompletionFunnel() {
  const max = COMPLETION_FUNNEL[0].count;

  // Manual color overrides to match the exact figma design
  const STAGE_COLORS = [
    '#E6F4F2', // Assigned
    '#CDDFDC', // Started
    '#7CCDC4', // In Progress
    '#049585', // Completed
  ];

  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900">Course Completion Funnel</h3>
          <p className="text-[14px] text-[#64748b] mt-0.5">Python Fundamentals</p>
        </div>
        <div className="bg-[#faecd4] text-[#f59e0b] px-4 py-2 rounded-xl text-center leading-tight">
          <span className="block text-[16px] font-semibold">56%</span>
          <span className="block text-[13px] font-semibold mt-0.5">Drop-Off</span>
        </div>
      </div>

      <div className="space-y-4 mt-auto mb-2">
        {COMPLETION_FUNNEL.map((item, i) => (
          <div key={i} className="flex items-center gap-6">
            <span className="text-[15px] text-[#64748b] w-24 shrink-0 font-normal">{item.stage}</span>
            <div className="flex-1">
              <div
                className="h-16 rounded-2xl flex items-center pl-6 transition-all duration-700"
                style={{
                  width: `${(item.count / max) * 100}%`,
                  backgroundColor: STAGE_COLORS[i] || item.color,
                }}
              >
                <span className="text-[14px] font-normal text-black">{item.count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
