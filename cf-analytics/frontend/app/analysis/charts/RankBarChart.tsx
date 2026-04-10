'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props { data: { rank: string; count: number; color: string; percentage: number }[]; }

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-dark rounded-xl p-4 border border-white/10 text-sm" style={{ borderColor: d.color + '40' }}>
      <div className="font-bold mb-1" style={{ color: d.color }}>{d.rank}</div>
      <div className="text-white">{Number(d.count).toLocaleString()} users</div>
      <div className="text-gray-400 text-xs mt-1">{d.percentage.toFixed(2)}% of India</div>
    </div>
  );
};

export default function RankBarChart({ data }: Props) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 110, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 11 }} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} />
          <YAxis type="category" dataKey="rank" tick={{ fill: '#9ca3af', fontSize: 11 }} width={105} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} opacity={0.9} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
