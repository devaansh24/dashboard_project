const BG_COLORS = [
  'bg-[#1a9e8f]', 'bg-blue-500', 'bg-violet-500',
  'bg-pink-500', 'bg-amber-500', 'bg-emerald-500', 'bg-indigo-500',
];

// bg / color props override the index-based palette (used when data provides explicit colors)
export default function Avatar({ initials, index = 0, size = 'md', className = '', bg, color }) {
  const sizeClass = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-10 h-10 text-[14px]',
  }[size] ?? 'w-9 h-9 text-sm';

  const hasCustomColors = bg || color;
  const bgClass = hasCustomColors ? '' : BG_COLORS[index % BG_COLORS.length];

  return (
    <div
      className={`${sizeClass} ${bgClass} rounded-full flex items-center justify-center font-semibold shrink-0 text-white ${className}`}
      style={hasCustomColors ? { backgroundColor: bg, color } : undefined}
    >
      {initials}
    </div>
  );
}
