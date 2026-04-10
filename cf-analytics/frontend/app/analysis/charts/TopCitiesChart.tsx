'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props { data: { city: string; count: number }[]; }

const CITY_COLORS = ['#8b5cf6','#7c3aed','#6d28d9','#5b21b6','#4c1d95','#2563eb','#1d4ed8','#1e40af','#06b6d4','#0891b2','#0e7490','#0f766e','#047857','#065f46','#064e3b'];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-dark rounded-xl p-4 border border-purple-500/30 text-sm">
      <div className="text-purple-300 font-bold mb-1">📍 {d.city}</div>
      <div className="text-white">{Number(d.count).toLocaleString()} users</div>
    </div>
  );
};

export default function TopCitiesChart({ data }: Props) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 75, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(1)}k`} />
          <YAxis type="category" dataKey="city" tick={{ fill: '#9ca3af', fontSize: 11 }} width={70} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => <Cell key={i} fill={CITY_COLORS[i % CITY_COLORS.length]} opacity={1 - i * 0.04} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
