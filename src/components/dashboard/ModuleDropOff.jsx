import Card from '../ui/Card';

const MODULES = [
  { module: 'Intro to Python', label: 'M1', dropoff: 94, color: 'text-emerald-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 84, color: 'text-emerald-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 31, color: 'text-red-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 94, color: 'text-emerald-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 45, color: 'text-orange-500' },
  { module: 'Intro to Python', label: 'M1', dropoff: 28, color: 'text-red-500' },
];

export default function ModuleDropOff() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900">Module Drop-Off</h3>
          <p className="text-[12px] text-[#64748b] mt-0.5">Where candidates quit</p>
        </div>
      </div>

      <div className="space-y-2.5 mt-2">
        {MODULES.map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-[#f8fafc] px-4 py-3 rounded-lg">
            <div className="flex items-center gap-4">
              <span className="text-[12px] font-semibold text-gray-600 w-6">{item.label}</span>
              <span className="text-[13px] font-medium text-gray-700">{item.module}</span>
            </div>
            <span className={`text-[13px] font-semibold ${item.color}`}>{item.dropoff}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
