'use client';
import { useState, lazy, Suspense } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import RatingHistogram from './charts/RatingHistogram';
import RankBarChart from './charts/RankBarChart';
import GrowthLineChart from './charts/GrowthLineChart';
import TopCitiesChart from './charts/TopCitiesChart';
import RadarChart from './charts/RadarChart';
import ScatterPlot from './charts/ScatterPlot';
import CorrelationHeatmap from './charts/CorrelationHeatmap';

const Scene3DScatter = lazy(() => import('./charts/Scene3DScatter'));

interface Props {
  ratingDist: any[];
  rankDist: any[];
  userGrowth: any[];
  topCities: any[];
  radarData: any;
  corrData: any;
}

const RANK_COLORS: Record<string, string> = {
  'newbie': '#808080', 'pupil': '#008000', 'specialist': '#03A89E',
  'expert': '#0000FF', 'candidate master': '#AA00AA', 'master': '#FF8C00',
  'international master': '#FF8C00', 'grandmaster': '#FF0000',
  'international grandmaster': '#FF0000', 'legendary grandmaster': '#FF0000',
};

export default function AnalysisDashboard({ ratingDist, rankDist, userGrowth, topCities, radarData, corrData }: Props) {
  const [scatterX, setScatterX] = useState('contest_count');
  const [scatterY, setScatterY] = useState('avg_difficulty');
  const [scatterSize, setScatterSize] = useState('total_problems_solved');
  const [selectedRank, setSelectedRank] = useState('all');

  const ranks = ['all', 'Newbie', 'Pupil', 'Specialist', 'Expert', 'Candidate Master', 'Master', 'Grandmaster'];
  const axisOptions = [
    { value: 'contest_count', label: 'Contest Count' },
    { value: 'avg_difficulty', label: 'Avg Difficulty' },
    { value: 'total_problems_solved', label: 'Problems Solved' },
    { value: 'upsolve_ratio', label: 'Upsolve Ratio' },
    { value: 'accuracy', label: 'Accuracy' },
    { value: 'active_days', label: 'Active Days' },
    { value: 'growth_velocity', label: 'Growth Velocity' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-32 px-4 md:px-8">
      {/* ── Header ── */}
      <div className="max-w-7xl mx-auto mb-12">
        <ScrollReveal>
          <div className="text-center py-16">
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">Interactive Dashboard</span>
            <h1 className="font-space font-bold text-5xl md:text-6xl mt-3 mb-4 text-white">
              Analytics <span className="gradient-text">Deep Dive</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              97,000 Indian Codeforces users × 369 behavioral profiles. Every chart is interactive — hover, click, filter.
            </p>
          </div>
        </ScrollReveal>

        {/* ── Dataset 1 header ── */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
            <div className="glass px-6 py-2 rounded-full border border-purple-500/30 text-purple-300 font-semibold text-sm whitespace-nowrap">
              📊 Dataset 1 — 97,000 Indian Users
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
          </div>
        </ScrollReveal>

        {/* ── D1 Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ScrollReveal delay={0}>
            <ChartCard title="Rating Distribution" subtitle="Where do India's 97,000 coders land? Most cluster around 1000–1400." badge="Histogram">
              <RatingHistogram data={ratingDist} />
            </ChartCard>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <ChartCard title="Rank Distribution in India" subtitle="51.99% are Newbies. Only 1 in 10,000 reaches Legendary GM." badge="Bar Chart">
              <RankBarChart data={rankDist} />
            </ChartCard>
          </ScrollReveal>
          <ScrollReveal delay={0}>
            <ChartCard title="Growth of Indian Users Over Time" subtitle="COVID-19 in 2020 sparked a 72% surge. The platform never looked back." badge="Line Chart">
              <GrowthLineChart data={userGrowth} />
            </ChartCard>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <ChartCard title="Top Coding Cities in India" subtitle="Hyderabad leads — its tech culture runs deep into competitive programming." badge="Bar Chart">
              <TopCitiesChart data={topCities} />
            </ChartCard>
          </ScrollReveal>
        </div>

        {/* ── Dataset 2 header ── */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-8 mt-16">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            <div className="glass px-6 py-2 rounded-full border border-cyan-500/30 text-cyan-300 font-semibold text-sm whitespace-nowrap">
              🔬 Dataset 2 — 369 Behavioral Deep Profiles
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          </div>
        </ScrollReveal>

        {/* ── Radar ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ScrollReveal>
            <ChartCard title="Topic Mastery by Rank" subtitle="Grandmasters crush every category. Implementation is the great equalizer." badge="Radar">
              <RadarChart data={radarData} />
            </ChartCard>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <ChartCard title="Correlation Heatmap" subtitle="Avg difficulty correlates 0.74 with rating. Practice volume matters, but quality wins." badge="Heatmap">
              <CorrelationHeatmap data={corrData} />
            </ChartCard>
          </ScrollReveal>
        </div>

        {/* ── Scatter with dropdowns ── */}
        <ScrollReveal>
          <ChartCard
            title="Interactive Scatter Explorer"
            subtitle="Dynamic axes. Adjust X, Y, and bubble size to uncover hidden patterns."
            badge="Scatter Plot"
            controls={
              <div className="flex flex-wrap gap-3">
                <Select label="X axis" value={scatterX} onChange={setScatterX} options={axisOptions} />
                <Select label="Y axis" value={scatterY} onChange={setScatterY} options={axisOptions} />
                <Select label="Bubble size" value={scatterSize} onChange={setScatterSize} options={axisOptions} />
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-xs">Rank:</span>
                  <select
                    value={selectedRank}
                    onChange={e => setSelectedRank(e.target.value)}
                    className="glass border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white bg-transparent focus:outline-none focus:border-purple-500/50"
                  >
                    {ranks.map(r => <option key={r} value={r} className="bg-[#0a0f1e]">{r === 'all' ? 'All Ranks' : r}</option>)}
                  </select>
                </div>
              </div>
            }
          >
            <ScatterPlot xField={scatterX} yField={scatterY} sizeField={scatterSize} rankFilter={selectedRank} />
          </ChartCard>
        </ScrollReveal>

        {/* ── 3D Scatter ── */}
        <ScrollReveal delay={0} className="mt-8">
          <ChartCard
            title="3D Space: Contests × Difficulty × Problems Solved"
            subtitle="Rotate and explore the three pillars of Codeforces mastery in three-dimensional space."
            badge="3D Interactive"
          >
            <Suspense fallback={<LoadingChart />}>
              <Scene3DScatter rankFilter={selectedRank} />
            </Suspense>
          </ChartCard>
        </ScrollReveal>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, badge, children, controls }: {
  title: string; subtitle: string; badge: string;
  children: React.ReactNode; controls?: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all duration-500 overflow-hidden group">
      <div className="px-6 pt-6 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">{badge}</span>
            <h3 className="font-space font-bold text-xl text-white mt-1">{title}</h3>
            <p className="text-gray-500 text-sm mt-1 leading-relaxed">{subtitle}</p>
          </div>
        </div>
        {controls && <div className="mt-3">{controls}</div>}
      </div>
      <div className="px-2 pb-4">
        {children}
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-gray-500 text-xs">{label}:</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="glass border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white bg-transparent focus:outline-none focus:border-purple-500/50"
      >
        {options.map(o => <option key={o.value} value={o.value} className="bg-[#0a0f1e]">{o.label}</option>)}
      </select>
    </div>
  );
}

function LoadingChart() {
  return (
    <div className="h-80 flex items-center justify-center text-purple-400 gap-3">
      <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      Loading 3D scene...
    </div>
  );
}
