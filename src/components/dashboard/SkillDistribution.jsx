import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import { SKILL_DISTRIBUTION, COMPLETION_FUNNEL } from '../../constants/mockData';

// Total candidate count comes from the Assigned stage in the funnel
const TOTAL_CANDIDATES = COMPLETION_FUNNEL[0].count;

function CustomLabel({ cx, cy }) {
  return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
      <tspan x={cx} dy="-8" fontSize="22" fontWeight="700" fill="#1a1a2e">{TOTAL_CANDIDATES}</tspan>
      <tspan x={cx} dy="22" fontSize="11" fill="#9ca3af">Candidates</tspan>
    </text>
  );
}

export default function SkillDistribution() {
  const chartData = SKILL_DISTRIBUTION.map((d) => ({
    ...d,
    count: Math.round((d.value / 100) * TOTAL_CANDIDATES),
  }));

  return (
    <Card className="flex flex-col h-full">
      <div className="mb-6 shrink-0">
        <h3 className="text-[16px] font-semibold text-gray-900">Skill Distribution</h3>
      </div>

      <div className="flex flex-col flex-1">
        {/* Donut */}
        <div className="flex-1 min-h-[200px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={90}
                paddingAngle={4}
                dataKey="count"
                stroke="none"
                cornerRadius={5}
                labelLine={false}
                label={<CustomLabel cx="50%" cy="50%" />}
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val, name) => [`${val} candidates`, name]}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-6 bg-[#f8fafc] rounded-xl p-4 space-y-3 shrink-0">
          {chartData.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-[13px] text-gray-700">{item.name}</span>
              </div>
              <span className="text-[13px] font-semibold text-gray-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
