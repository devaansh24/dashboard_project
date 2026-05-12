import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  ReferenceLine, ResponsiveContainer,
} from 'recharts';
import Card from '../ui/Card';
import { ENGAGEMENT_TREND } from '../../constants/mockData';
import { COLORS } from '../../constants/theme';

// Dot positioning constants
const DOT_OFFSET_ABOVE_CURVE = 35;
const TOOLTIP_OFFSET_Y = 50;
const TOOLTIP_WIDTH = 300;
const TOOLTIP_HEIGHT = 50;
const TOOLTIP_BOX_WIDTH = 163;
const TOOLTIP_BOX_HEIGHT = 29;
const PEAK_DAY = 'Sat';

const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  if (payload.day === PEAK_DAY) {
    const dotY = cy - DOT_OFFSET_ABOVE_CURVE;
    return (
      <g>
        {/* Dashed line from floating dot down toward curve */}
        <line x1={cx} y1={dotY} x2={cx} y2={430} stroke={COLORS.primary} strokeWidth={2.5} strokeDasharray="6 6" />

        {/* Tooltip above the dot */}
        <foreignObject
          x={cx - TOOLTIP_WIDTH / 2}
          y={dotY - TOOLTIP_OFFSET_Y}
          width={TOOLTIP_WIDTH}
          height={TOOLTIP_HEIGHT}
          className="overflow-visible"
        >
          <div className="flex justify-center">
            <div
              style={{ width: `${TOOLTIP_BOX_WIDTH}px`, height: `${TOOLTIP_BOX_HEIGHT}px`, borderRadius: '10px', backgroundColor: COLORS.chartTooltipBg }}
              className="text-white text-[12px] font-medium flex items-center justify-center shadow-sm whitespace-nowrap"
            >
              Most Active Learning Day
            </div>
          </div>
        </foreignObject>

        {/* Floating dot */}
        <circle cx={cx} cy={dotY} r={7} stroke={COLORS.primary} strokeWidth={3} fill="white" />
      </g>
    );
  }
  return null;
};

export default function EngagementTrend() {
  return (
    <Card className="flex flex-col relative" style={{ minHeight: '320px', height: '100%' }}>
      {/* Header */}
      <div className="flex items-start justify-between shrink-0 mb-4">
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900 leading-tight">Engagement Trend</h3>
          <p className="text-[12px] text-[#64748b] mt-0.5">Daily active candidates . Last week</p>
        </div>
        <span className="text-[12px] font-semibold text-[#16a34a] bg-[#16a34a1f] px-3.5 py-1.5 rounded-full shrink-0">
          12% Vs Last Week
        </span>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-0 relative mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={ENGAGEMENT_TREND} margin={{ top: 30, right: 20, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="engGradFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="-2.16%" stopColor={COLORS.chartFillTop} />
                <stop offset="121.01%" stopColor="rgba(255, 255, 255, 0)" />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="0" vertical={false} stroke="#f3f4f6" />

            <XAxis
              dataKey="day"
              tick={{ fontSize: 13, fill: '#6b7280' }}
              axisLine={{ stroke: '#f3f4f6' }}
              tickLine={false}
              dy={10}
            />

            <YAxis
              ticks={[20, 40, 60, 80, 100]}
              domain={[0, 100]}
              tick={{ fontSize: 13, fill: '#6b7280' }}
              axisLine={false}
              tickLine={false}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke={COLORS.chartStroke}
              strokeWidth={3}
              fill="url(#engGradFill)"
              dot={CustomDot}
              activeDot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
