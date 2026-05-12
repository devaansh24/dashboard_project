import Card from '../ui/Card';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIME_SLOTS = ['9am', '12pm', '3pm', '6pm', '9pm'];

// 0 = no progress (gray), 1-5 = teal shades light→dark
const SHADES = {
  0: '#d1d5db', // gray — Sun / no progress
  1: '#c8f0ea', // lightest teal
  2: '#7dd8cc', // light teal
  3: '#3fb8aa', // medium teal
  4: '#1a9e8f', // strong teal
  5: '#0d6b5e', // darkest teal
};

const LEGEND = ['#c8f0ea', '#7dd8cc', '#3fb8aa', '#1a9e8f', '#0d6b5e', '#0a4f47'];

// Row = time slot, Col = day (Mon-Sun). Sun col = 0 (gray)
const GRID = [
  // Mon  Tue  Wed  Thu  Fri  Sat  Sun
  [  3,   2,   4,   2,   3,   2,   0 ], // 9am
  [  5,   3,   4,   3,   5,   1,   0 ], // 12pm
  [  1,   5,   2,   1,   3,   5,   0 ], // 3pm
  [  1,   2,   5,   3,   1,   3,   0 ], // 6pm
  [  3,   5,   4,   5,   4,   3,   3 ], // 9pm — Sun has activity at 9pm
];

export default function WeeklyHeatmap() {
  return (
    <Card className="flex flex-col" style={{ minHeight: '320px', height: '100%' }}>
      {/* Header */}
      <div className="shrink-0 mb-4">
        <h3 className="text-[16px] font-semibold text-gray-900 leading-tight">Weekly Learning Heatmap</h3>
        <p className="text-[12px] text-[#64748b] mt-0.5">Activity intensity by hour & day</p>
      </div>

      {/* Grid container */}
      <div className="flex-1 flex flex-col justify-center min-h-0">
        <div className="grid grid-cols-[auto_repeat(7,minmax(0,1fr))] gap-x-1 gap-y-1.5 sm:gap-x-1.5 sm:gap-y-1.5 w-full">
          {/* Header Row (Days) */}
          <div className="col-start-2 col-span-7 grid grid-cols-7 gap-1 sm:gap-1.5 mb-1">
            {DAYS.map((day) => (
              <div key={day} className="text-center text-[10px] sm:text-[11px] font-medium text-[#64748b]">
                {day}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {GRID.map((row, rowIdx) => (
            <div key={rowIdx} className="contents">
              {/* Time label */}
              <div className="flex items-center justify-end pr-1 sm:pr-2">
                <span className="text-[10px] sm:text-[11px] text-[#64748b] font-medium whitespace-nowrap">
                  {TIME_SLOTS[rowIdx]}
                </span>
              </div>

              {/* Cells */}
              {row.map((value, colIdx) => (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className="w-full aspect-square rounded-[3px]"
                  style={{ backgroundColor: SHADES[value] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-4 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span className="text-[10px] sm:text-[11px] font-medium text-[#64748b] mr-0.5 sm:mr-1">Less</span>
          {LEGEND.map((color, i) => (
            <div
              key={i}
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="text-[10px] sm:text-[11px] font-medium text-[#64748b] ml-0.5 sm:ml-1">More</span>
        </div>
        <div className="flex items-center gap-1 sm:gap-1.5">
          <span className="text-[10px] sm:text-[11px] font-medium text-[#64748b]">No Progress</span>
          <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full" style={{ backgroundColor: '#d1d5db' }} />
        </div>
      </div>
    </Card>
  );
}
