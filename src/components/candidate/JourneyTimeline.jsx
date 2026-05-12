import { Check, Lock } from 'lucide-react';
import { JOURNEY_STEPS } from '../../constants/mockData';
import StatusBadge from '../ui/StatusBadge';

function StepIcon({ status }) {
  const baseClass = 'w-[38px] h-[38px] rounded-full flex items-center justify-center z-10 relative shrink-0';

  if (status === 'completed' || status === 'fail') {
    return (
      <div className={`${baseClass} bg-white border-[2.5px] border-[#0f766e]`}>
        <Check size={20} className="text-[#0f766e]" strokeWidth={2.5} />
      </div>
    );
  }
  if (status === 'inprogress') {
    return (
      <div className={`${baseClass} bg-white border-[2.5px] border-[#94a3b8] shadow-sm`}>
        <div className="w-3.5 h-3.5 rounded-full bg-[#94a3b8]" />
      </div>
    );
  }
  return (
    <div className={`${baseClass} bg-[#f8fafc] border-[2px] border-[#cbd5e1]`}>
      <Lock size={16} className="text-[#94a3b8]" strokeWidth={2} />
    </div>
  );
}

function Connector({ type }) {
  if (type === 'solid-green') {
    return <div className="absolute top-[19px] left-[50%] right-[-50%] h-[2.5px] bg-[#0f766e] z-0 -translate-y-1/2" />;
  }
  if (type === 'dashed-red') {
    return (
      <div className="absolute top-[19px] left-[50%] right-[-50%] h-0 z-0 flex items-center justify-center -translate-y-1/2">
        <svg width="100%" height="4" className="absolute pointer-events-none" style={{ top: '-2px' }}>
          <line x1="0" y1="2" x2="100%" y2="2" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 6" />
        </svg>
        <div className="bg-[#fee2e2] text-[#ef4444] text-[11px] font-bold px-3 py-0.5 rounded-full z-10 relative shadow-sm">
          Fail
        </div>
      </div>
    );
  }
  // dashed-gray
  return (
    <div className="absolute top-[19px] left-[50%] right-[-50%] h-0 z-0 flex items-center justify-center -translate-y-1/2">
      <svg width="100%" height="4" className="absolute pointer-events-none" style={{ top: '-2px' }}>
        <line x1="0" y1="2" x2="100%" y2="2" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>
    </div>
  );
}

export default function JourneyTimeline() {
  return (
    <div className="mt-6 sm:mt-8 mb-4">
      <h3 className="text-[18px] sm:text-[20px] font-bold text-gray-900 mb-6 sm:mb-8">Journey Overview</h3>

      {/* Horizontally scrollable on small screens */}
      <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex items-start justify-between relative px-2 min-w-[600px] sm:min-w-0">
          {JOURNEY_STEPS.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-3 sm:gap-4 z-10 flex-1 relative">
              {step.connector && <Connector type={step.connector} />}
              <StepIcon status={step.status} />
              <div className="text-center px-1">
                <p className="text-[13px] sm:text-[14.5px] font-bold text-gray-900 leading-tight">
                  {step.label.split('\n')[0]}
                </p>
                <p className="text-[12px] sm:text-[13px] font-medium text-gray-600 leading-tight mt-0.5">
                  {step.label.split('\n')[1]}
                </p>
                <StatusBadge status={step.status} label={step.sub} className="mt-2 sm:mt-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
