import { Lock } from 'lucide-react';

const STATUS_MAP = {
  completed: { label: 'Completed', className: 'bg-[#16a34a1f] text-[#16a34a]' },
  below:     { label: 'Completed', className: 'bg-[#16a34a1f] text-[#16a34a]' },
  inprogress:{ label: 'In Progress', className: 'bg-[#F59E0B1F] text-[#F59E0B]' },
  fail:      { label: 'Failed', className: 'bg-[#DC26261F] text-[#DC2626]' },
  locked:    { label: 'Locked', className: 'bg-transparent border border-[#e2e8f0] text-[#64748b]', icon: true },
  active:    { label: 'Active', className: 'bg-[#e8f7f5] text-[#1a9e8f] border border-[#b2e8e2]' },
};

export default function StatusBadge({ status, label, className = '', size = 'md' }) {
  const config = STATUS_MAP[status] || STATUS_MAP.locked;
  const text = label ?? config.label;

  const sizeClass = size === 'sm'
    ? 'text-[10px] px-2.5 py-1'
    : 'text-[12px] px-3 py-1';

  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full ${sizeClass} ${config.className} ${className}`}>
      {config.icon && <Lock size={12} strokeWidth={2.5} />}
      {text}
    </span>
  );
}
