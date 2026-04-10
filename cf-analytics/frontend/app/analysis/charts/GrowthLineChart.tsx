'use client';
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart, Dot } from 'recharts';

interface Props { data: { year: number; new_users: number; cumulative: number }[]; }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-dark rounded-xl p-4 border border-cyan-500/30 text-sm">
      <div className="text-cyan-300 font-bold mb-2">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-400">{p.name}:</span>
          <span className="text-white font-semibold">{Number(p.value).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function GrowthLineChart({ data }: Props) {
  const [mode, setMode] = useState<'cumulative' | 'new_users'>('cumulative');
  return (
    <div>
      <div className="flex gap-2 mb-3 px-4">
        {(['cumulative', 'new_users'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${mode === m ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white glass border border-white/10'}`}>
            {m === 'cumulative' ? 'Total Users' : 'New Per Year'}
          </button>
        ))}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 20, left: 15, bottom: 5 }}>
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="year" tick={{ fill: '#6b7280', fontSize: 11 }} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x={2020} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'COVID', fill: '#ef4444', fontSize: 10 }} />
            <Area type="monotone" dataKey={mode} name={mode === 'cumulative' ? 'Total Users' : 'New Users'} stroke="#8b5cf6" strokeWidth={3} fill="url(#grad1)" dot={{ fill: '#8b5cf6', strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: '#a78bfa' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
