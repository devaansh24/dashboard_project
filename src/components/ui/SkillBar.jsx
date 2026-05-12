import { SKILL_BAR_COLORS, COLORS } from '../../constants/theme';

// variant="default"  → teal bars, label on left, percentage on right (horizontal layout)
// variant="gradient" → orange-to-peach gradient bar only (no built-in label — caller controls header)
export default function SkillBar({ skill, percentage, showPercentage = true, variant = 'default' }) {
  const getBarColor = (pct) => {
    if (pct >= 55) return SKILL_BAR_COLORS.high;
    if (pct >= 40) return SKILL_BAR_COLORS.medium;
    return SKILL_BAR_COLORS.low;
  };

  const barStyle = variant === 'gradient'
    ? { width: `${percentage}%`, background: COLORS.skillGapGradient }
    : { width: `${percentage}%`, backgroundColor: getBarColor(percentage) };

  if (variant === 'gradient') {
    // Bar-only — caller renders the label/percentage header row
    return (
      <div className="h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={barStyle} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="w-32 text-sm text-gray-600 shrink-0">{skill}</span>
      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={barStyle} />
      </div>
      {showPercentage && (
        <span className="w-8 text-xs font-semibold text-gray-700 text-right shrink-0">{percentage}%</span>
      )}
    </div>
  );
}
