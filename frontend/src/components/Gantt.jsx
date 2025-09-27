import React from 'react';

export default function Gantt({ schedule = [] }) {
  if (!schedule.length) {
    return <div className="p-4 text-gray-600 italic">No schedule</div>;
  }

  const unitWidth = 40;
  const min = 0; // Force timeline to start at 0
  const max = Math.max(...schedule.map(s => s.end_time));
  const chartWidth = Math.max(600, (max - min) * unitWidth);

  // Collect distinct time points
  const timePoints = Array.from(
    new Set(schedule.flatMap(s => [s.start_time, s.end_time]))
  ).sort((a, b) => a - b);

  return (
    <div className="overflow-x-auto p-4 bg-slate-50 rounded shadow">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">Gantt Chart</h3>

      {/* Chart Bars */}
      <div className="relative h-24" style={{ width: chartWidth }}>
        {schedule.map((s, idx) => {
          const left = (s.start_time - min) * unitWidth;
          const width = Math.max((s.end_time - s.start_time) * unitWidth, 80);
          const label = `${s.label || `P${s.process_id}`}\n[${s.start_time} - ${s.end_time}]`;

          return (
            <div
              key={s.schedule_id || idx}
              className="absolute top-4 h-16 bg-blue-500 text-white font-semibold flex items-center justify-center rounded-lg px-2 border shadow-md"
              style={{
                left,
                width,
                minWidth: 'fit-content',
                maxWidth: '100%',
              }}
            >
              <div className="text-center text-sm leading-tight whitespace-pre-line">
                {label}
              </div>
            </div>
          );
        })}
      </div>

      

      <div className="mt-2 text-xs text-gray-500"></div>
    </div>
  );
}