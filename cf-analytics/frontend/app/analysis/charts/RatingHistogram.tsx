'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

interface Props { data: { range: string; count: number; percentile: string }[]; }

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-dark rounded-xl p-4 border border-purple-500/30 text-sm">
      <div className="text-purple-300 font-bold mb-1">Rating {d.range}</div>
      <div className="text-white">{Number(d.count).toLocaleString()} users</div>
      <div className="text-gray-400 text-xs mt-1">Up to {d.percentile}th percentile</div>
    </div>
  );
};

export default function RatingHistogram({ data }: Props) {
  const max = Math.max(...data.map(d => d.count));
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="range" tick={{ fill: '#6b7280', fontSize: 10 }} angle={-45} textAnchor="end" interval={1} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139,92,246,0.1)' }} />
          <ReferenceLine x="1200–1300" stroke="#8b5cf6" strokeDasharray="4 4" label={{ value: 'Pupil', fill: '#8b5cf6', fontSize: 11 }} />
          <Bar dataKey="count" radius={[3, 3, 0, 0]}>
            {data.map((_, i) => {
              const pct = i / data.length;
              const r = Math.round(139 + pct * (239 - 139));
              const g = Math.round(92 - pct * 30);
              const b = Math.round(246 - pct * 100);
              return <Cell key={i} fill={`rgb(${r},${g},${b})`} opacity={0.85} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
