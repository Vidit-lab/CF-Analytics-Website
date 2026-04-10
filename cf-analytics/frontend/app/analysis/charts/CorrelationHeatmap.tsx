'use client';
interface Props { data: { labels: string[]; values: number[][] }; }

function getColor(v: number): string {
  if (v >= 0.9) return 'rgba(139,92,246,0.95)';
  if (v >= 0.7) return 'rgba(99,102,241,0.85)';
  if (v >= 0.5) return 'rgba(59,130,246,0.75)';
  if (v >= 0.3) return 'rgba(6,182,212,0.55)';
  if (v >= 0.1) return 'rgba(20,184,166,0.35)';
  return 'rgba(255,255,255,0.06)';
}

const NICE_LABELS: Record<string, string> = {
  rating: 'Rating', contest_count: 'Contests', avg_difficulty: 'Avg Diff', problems_solved: 'Problems'
};

export default function CorrelationHeatmap({ data }: Props) {
  return (
    <div className="h-72 flex items-center justify-center px-4">
      <div className="w-full">
        <div className="grid gap-2" style={{ gridTemplateColumns: `80px repeat(${data.labels.length}, 1fr)` }}>
          {/* Header row */}
          <div />
          {data.labels.map(l => (
            <div key={l} className="text-center text-xs text-gray-400 font-medium pb-1">{NICE_LABELS[l] || l}</div>
          ))}
          {/* Data rows */}
          {data.labels.map((rowLabel, i) => (
            <>
              <div key={`label-${i}`} className="text-xs text-gray-400 font-medium flex items-center pr-2 text-right">{NICE_LABELS[rowLabel] || rowLabel}</div>
              {data.values[i].map((val, j) => (
                <div
                  key={j}
                  className="aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-transform hover:scale-110 cursor-default"
                  style={{ background: getColor(Math.abs(val)), color: Math.abs(val) > 0.3 ? '#fff' : '#9ca3af' }}
                  title={`${rowLabel} × ${data.labels[j]}: ${val.toFixed(2)}`}
                >
                  {val.toFixed(2)}
                </div>
              ))}
            </>
          ))}
        </div>
        {/* Legend */}
        <div className="flex items-center gap-2 mt-6 justify-center">
          <span className="text-xs text-gray-500">Low</span>
          <div className="h-2 w-40 rounded-full" style={{ background: 'linear-gradient(to right, rgba(20,184,166,0.35), rgba(6,182,212,0.55), rgba(59,130,246,0.75), rgba(99,102,241,0.85), rgba(139,92,246,0.95))' }} />
          <span className="text-xs text-gray-500">High correlation</span>
        </div>
      </div>
    </div>
  );
}
