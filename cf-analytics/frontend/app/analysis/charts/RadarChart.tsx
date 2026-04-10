'use client';
import { useState } from 'react';
import { RadarChart as ReRadar, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface Props { data: { categories: string[]; byRank: Record<string, number[]> }; }

const RANK_COLORS: Record<string, string> = {
  'Newbie': '#808080', 'Pupil': '#22c55e', 'Specialist': '#06b6d4',
  'Expert': '#3b82f6', 'Candidate Master': '#a855f7', 'Master': '#f97316', 'Grandmaster': '#ef4444',
};

export default function RadarChart({ data }: Props) {
  const ranks = Object.keys(data.byRank);
  const [selected, setSelected] = useState<string[]>(['Expert', 'Grandmaster']);

  const chartData = data.categories.map((cat, i) => {
    const obj: Record<string, string | number> = { category: cat };
    selected.forEach(r => { obj[r] = data.byRank[r]?.[i] ?? 0; });
    return obj;
  });

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4 px-2">
        {ranks.map(r => (
          <button key={r} onClick={() => setSelected(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r])}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${selected.includes(r) ? 'text-white' : 'text-gray-500 border-white/10 bg-transparent'}`}
            style={selected.includes(r) ? { background: RANK_COLORS[r] + '30', borderColor: RANK_COLORS[r] + '80', color: RANK_COLORS[r] } : {}}>
            {r}
          </button>
        ))}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ReRadar cx="50%" cy="50%" outerRadius="75%" data={chartData}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="category" tick={{ fill: '#9ca3af', fontSize: 11 }} />
            <PolarRadiusAxis angle={90} domain={[600, 2400]} tick={{ fill: '#6b7280', fontSize: 9 }} tickCount={4} />
            {selected.map(r => (
              <Radar key={r} name={r} dataKey={r} stroke={RANK_COLORS[r]} fill={RANK_COLORS[r]} fillOpacity={0.15} strokeWidth={2} />
            ))}
            <Tooltip
              contentStyle={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}
              labelStyle={{ color: '#a78bfa' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </ReRadar>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
