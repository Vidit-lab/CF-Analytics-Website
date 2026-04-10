'use client';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';
import { SCATTER_FALLBACK } from '@/lib/api';

interface Props { xField: string; yField: string; sizeField: string; rankFilter: string; }

const RANK_COLORS: Record<string, string> = {
  'newbie': '#808080', 'pupil': '#22c55e', 'specialist': '#06b6d4',
  'expert': '#3b82f6', 'candidate master': '#a855f7', 'master': '#f97316',
  'international master': '#f97316', 'grandmaster': '#ef4444',
  'international grandmaster': '#ef4444', 'legendary grandmaster': '#fbbf24',
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-dark rounded-xl p-4 border border-purple-500/30 text-sm max-w-xs">
      <div className="font-bold text-purple-300 mb-2">@{d.handle}</div>
      <div className="space-y-1 text-xs">
        <div className="flex justify-between gap-4"><span className="text-gray-400">Rating</span><span style={{ color: RANK_COLORS[d.rank] || '#fff' }}>{d.rating}</span></div>
        <div className="flex justify-between gap-4"><span className="text-gray-400">Contests</span><span className="text-white">{d.contest_count}</span></div>
        <div className="flex justify-between gap-4"><span className="text-gray-400">Avg Difficulty</span><span className="text-white">{d.avg_difficulty?.toFixed(0)}</span></div>
        <div className="flex justify-between gap-4"><span className="text-gray-400">Problems Solved</span><span className="text-white">{d.total_problems_solved}</span></div>
        <div className="flex justify-between gap-4"><span className="text-gray-400">Rank</span><span style={{ color: RANK_COLORS[d.rank] || '#fff' }}>{d.title || d.rank}</span></div>
      </div>
    </div>
  );
};

export default function ScatterPlot({ xField, yField, sizeField, rankFilter }: Props) {
  const raw = SCATTER_FALLBACK;
  const filtered = rankFilter === 'all' ? raw : raw.filter(d => d.rank?.toLowerCase() === rankFilter.toLowerCase());

  const validData = filtered.filter(d => d[xField as keyof typeof d] != null && d[yField as keyof typeof d] != null);
  const sizes = validData.map(d => Number(d[sizeField as keyof typeof d]) || 1);
  const maxSize = Math.max(...sizes, 1);

  const chartData = validData.map(d => ({
    ...d,
    x: Number(d[xField as keyof typeof d]),
    y: Number(d[yField as keyof typeof d]),
    z: Math.max((Number(d[sizeField as keyof typeof d]) / maxSize) * 400 + 50, 50),
  }));

  const FIELD_LABELS: Record<string, string> = {
    contest_count: 'Contest Count', avg_difficulty: 'Avg Difficulty',
    total_problems_solved: 'Problems Solved', upsolve_ratio: 'Upsolve Ratio',
    accuracy: 'Accuracy', active_days: 'Active Days', growth_velocity: 'Growth Velocity',
  };

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="x" name={FIELD_LABELS[xField]} tick={{ fill: '#6b7280', fontSize: 11 }} label={{ value: FIELD_LABELS[xField], position: 'insideBottom', offset: -10, fill: '#6b7280', fontSize: 11 }} />
          <YAxis dataKey="y" name={FIELD_LABELS[yField]} tick={{ fill: '#6b7280', fontSize: 11 }} />
          <ZAxis dataKey="z" range={[40, 400]} />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(139,92,246,0.3)' }} />
          <Scatter data={chartData} name="Users">
            {chartData.map((d, i) => (
              <Cell key={i} fill={RANK_COLORS[d.rank?.toLowerCase?.()] || '#8b5cf6'} opacity={0.8} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
