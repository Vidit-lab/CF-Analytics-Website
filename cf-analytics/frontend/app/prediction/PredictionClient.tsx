'use client';
import { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';

const features = [
  { key: 'contest_count', label: 'Contest Count', min: 0, max: 250, step: 1, default: 30, unit: 'contests', desc: 'Total Codeforces contests participated' },
  { key: 'avg_difficulty', label: 'Avg Problem Difficulty', min: 800, max: 2500, step: 50, default: 1200, unit: 'rating', desc: 'Average difficulty of solved problems' },
  { key: 'upsolve_ratio', label: 'Upsolve Ratio', min: 0, max: 1, step: 0.01, default: 0.4, unit: '', desc: 'Fraction of problems solved via practice (after contest)' },
  { key: 'in_contest_solve_ratio', label: 'In-Contest Ratio', min: 0, max: 1, step: 0.01, default: 0.35, unit: '', desc: 'Fraction of ACs during live contests' },
  { key: 'active_days', label: 'Active Days', min: 0, max: 1000, step: 5, default: 150, unit: 'days', desc: 'Number of days with at least one submission' },
  { key: 'accuracy', label: 'Submission Accuracy', min: 0, max: 1, step: 0.01, default: 0.5, unit: '', desc: 'Ratio of accepted / total submissions' },
];

const RANK_BANDS = [
  { lo: 0, hi: 1199, rank: 'Newbie', color: '#808080' },
  { lo: 1200, hi: 1399, rank: 'Pupil', color: '#22c55e' },
  { lo: 1400, hi: 1599, rank: 'Specialist', color: '#06b6d4' },
  { lo: 1600, hi: 1899, rank: 'Expert', color: '#3b82f6' },
  { lo: 1900, hi: 2099, rank: 'Candidate Master', color: '#a855f7' },
  { lo: 2100, hi: 2299, rank: 'Master', color: '#f97316' },
  { lo: 2300, hi: 2599, rank: 'Grandmaster', color: '#ef4444' },
  { lo: 2600, hi: 9999, rank: 'Legendary Grandmaster', color: '#fbbf24' },
];

function predictRating(inputs: Record<string, number>): number {
  // Heuristic model based on correlation analysis from notebook
  const { contest_count, avg_difficulty, upsolve_ratio, in_contest_solve_ratio, active_days, accuracy } = inputs;
  const base = 600;
  const diffContrib = (avg_difficulty - 800) * 0.55;
  const contestContrib = Math.min(contest_count, 150) * 2.8;
  const upsolveBonus = upsolve_ratio * 180;
  const inContestBonus = in_contest_solve_ratio * 120;
  const activeDaysBonus = Math.min(active_days, 500) * 0.35;
  const accuracyMult = 0.7 + accuracy * 0.6;
  const raw = (base + diffContrib + contestContrib + upsolveBonus + inContestBonus + activeDaysBonus) * accuracyMult;
  return Math.min(Math.max(Math.round(raw), 100), 3500);
}

function getRank(rating: number) {
  return RANK_BANDS.find(b => rating >= b.lo && rating <= b.hi) || RANK_BANDS[0];
}

export default function PredictionPage() {
  const defaults = Object.fromEntries(features.map(f => [f.key, f.default]));
  const [inputs, setInputs] = useState<Record<string, number>>(defaults);
  const [predicted, setPredicted] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // simulate inference
    setPredicted(predictRating(inputs));
    setLoading(false);
  };

  const rankInfo = predicted !== null ? getRank(predicted) : null;

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-6">
              <span className="text-lg">🔮</span> ML Model Integration Ready
            </div>
            <h1 className="font-space font-bold text-5xl md:text-6xl text-white mb-4">
              Rating <span className="gradient-text">Predictor</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Enter your Codeforces behavioral profile and get an AI-powered rating prediction.
              Currently running a heuristic model — ML backend integration in progress.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <div className="glass rounded-2xl p-8 border border-white/5">
                <h2 className="font-space font-bold text-xl text-white mb-6 flex items-center gap-2">
                  <span className="text-purple-400">⚙️</span> Feature Inputs
                </h2>
                <div className="space-y-6">
                  {features.map(f => (
                    <div key={f.key}>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-gray-300">{f.label}</label>
                        <span className="text-purple-400 font-bold text-sm">
                          {f.step < 1 ? inputs[f.key].toFixed(2) : inputs[f.key]}{f.unit ? ` ${f.unit}` : ''}
                        </span>
                      </div>
                      <input
                        type="range" min={f.min} max={f.max} step={f.step} value={inputs[f.key]}
                        onChange={e => setInputs(prev => ({ ...prev, [f.key]: Number(e.target.value) }))}
                        className="w-full h-2 rounded-full appearance-none cursor-pointer"
                        style={{ background: `linear-gradient(to right, #8b5cf6 ${((inputs[f.key] - f.min) / (f.max - f.min)) * 100}%, rgba(255,255,255,0.1) 0%)` }}
                      />
                      <p className="text-gray-600 text-xs mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handlePredict}
                  disabled={loading}
                  className="mt-8 w-full py-4 rounded-xl font-bold text-white text-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-purple-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Running Model...
                    </span>
                  ) : '🚀 Predict My Rating'}
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Result Panel */}
          <div className="space-y-6">
            <ScrollReveal delay={100}>
              {predicted !== null && rankInfo ? (
                <div className="glass rounded-2xl p-8 border border-white/5 text-center" style={{ boxShadow: `0 0 60px ${rankInfo.color}30` }}>
                  <div className="text-gray-400 text-sm mb-2">Predicted Rating</div>
                  <div className="font-space font-black text-7xl mb-3" style={{ color: rankInfo.color, textShadow: `0 0 40px ${rankInfo.color}60` }}>
                    <AnimatedCounter end={predicted} duration={1200} />
                  </div>
                  <div className="font-semibold text-xl mb-4" style={{ color: rankInfo.color }}>{rankInfo.rank}</div>
                  <div className="text-xs text-gray-500 glass rounded-lg px-4 py-2 border border-white/5">
                    Heuristic prediction based on correlation analysis from 369-user behavioral dataset
                  </div>
                </div>
              ) : (
                <div className="glass rounded-2xl p-8 border border-white/5 text-center opacity-60">
                  <div className="text-6xl mb-4">🎯</div>
                  <div className="text-gray-400 text-sm">Set your profile and click predict to see your estimated Codeforces rating</div>
                </div>
              )}
            </ScrollReveal>

            {/* API Status */}
            <ScrollReveal delay={200}>
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h3 className="font-space font-bold text-white mb-4 flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                  ML Pipeline Status
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Feature Engineering', status: 'done', color: '#22c55e' },
                    { label: 'Data Pipeline (369 users)', status: 'done', color: '#22c55e' },
                    { label: 'Heuristic Model', status: 'active', color: '#f59e0b' },
                    { label: 'Random Forest / XGBoost', status: 'pending', color: '#6b7280' },
                    { label: 'REST API Endpoint', status: 'ready', color: '#3b82f6' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">{item.label}</span>
                      <span className="font-medium px-2 py-0.5 rounded-full text-xs" style={{ color: item.color, background: item.color + '20' }}>{item.status}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-xs text-gray-600">
                  POST /api/predict — JSON body: contest_count, avg_difficulty, upsolve_ratio, in_contest_solve_ratio, active_days, accuracy
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
