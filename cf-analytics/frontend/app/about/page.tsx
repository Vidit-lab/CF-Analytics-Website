'use client';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';

const timeline = [
  { year: '2022', title: 'First Contest', desc: 'Joined Codeforces. Solved A and B, got stuck on C. Realized this was going to be a long journey.', icon: '🌱', color: '#808080' },
  { year: '2022', title: 'Pupil', desc: 'Crossed 1200. The upsolve grind began. Started treating every contest as a learning event.', icon: '📚', color: '#22c55e' },
  { year: '2023', title: 'Specialist', desc: 'Hit 1400 after 50 contests. DP became a friend. Graphs stopped being terrifying.', icon: '⚡', color: '#06b6d4' },
  { year: '2023', title: 'Data Meets CP', desc: 'Started analyzing patterns — which topics separate Expert from Specialist? The analytics journey began.', icon: '📊', color: '#3b82f6' },
  { year: '2024', title: 'Expert', desc: 'Finally crossed 1600. The dataset was already being built. Wanted to understand India\'s CP ecosystem.', icon: '🏆', color: '#a855f7' },
  { year: '2025', title: 'CFInsight Born', desc: 'Fetched 97,000 users from the Codeforces API. Built behavioral profiles of 369 power-users. This platform is the result.', icon: '🚀', color: '#f97316' },
];

const philosophy = [
  { title: 'Systems Over Outcomes', desc: 'Don\'t aim for a rating. Build habits that make the rating inevitable. Consistent submissions beat binge sessions.', icon: '⚙️' },
  { title: 'Data Over Intuition', desc: 'The correlation between avg_difficulty and rating (0.74) is stronger than most coaches will tell you. Solve harder problems.', icon: '📈' },
  { title: 'Quality Over Quantity', desc: 'Average upsolve ratio of Grandmasters: 68%. Average for Newbies: 12%. Reviewing your misses is the real practice.', icon: '🎯' },
  { title: 'Compound Growth', desc: '369 profiles analyzed. The ones who grew fastest shared one trait: consistent participation over 2+ years, not explosive grinding.', icon: '📐' },
];

const projects = [
  { name: 'CFInsight', desc: 'This platform. 97k users. 8 interactive charts. Full-stack analytics.', tech: ['Next.js', 'MongoDB', 'Three.js', 'Recharts'], color: '#8b5cf6' },
  { name: 'Behavioral Profiler', desc: 'Python pipeline that ingests Codeforces API data and extracts 11 behavioral features per user.', tech: ['Python', 'Pandas', 'NumPy', 'Plotly'], color: '#2563eb' },
  { name: 'Rating Predictor', desc: 'Heuristic + ML model to predict Codeforces rating from behavioral features. XGBoost in progress.', tech: ['scikit-learn', 'XGBoost', 'FastAPI'], color: '#06b6d4' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-32 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Hero */}
        <ScrollReveal>
          <div className="text-center mb-20">
            <div className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl box-glow-purple" style={{ background: 'linear-gradient(135deg, #7c3aed30, #2563eb30)', border: '1px solid rgba(139,92,246,0.3)' }}>
              👨‍💻
            </div>
            <h1 className="font-space font-bold text-5xl md:text-6xl text-white mb-4">
              The Story <span className="gradient-text">Behind CFInsight</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
              A competitive programmer who got obsessed with understanding <em>why</em> some people grow fast and others plateau —
              and decided to let the data answer.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {[
              { value: 97000, label: 'Users Analyzed', suffix: '+' },
              { value: 369, label: 'Deep Profiles', suffix: '' },
              { value: 11, label: 'Behavioral Features', suffix: '' },
              { value: 8, label: 'Interactive Charts', suffix: '' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-xl p-5 text-center border border-white/5">
                <div className="font-space font-bold text-3xl gradient-text">
                  <AnimatedCounter end={s.value} suffix={s.suffix} duration={2000} />
                </div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <ScrollReveal>
          <h2 className="font-space font-bold text-3xl text-white mb-10 text-center">
            The <span className="gradient-text">Journey</span>
          </h2>
        </ScrollReveal>

        <div className="relative mb-20">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-blue-500/30 to-transparent" />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="left">
                <div className="flex gap-6 pl-20 relative">
                  <div
                    className="absolute left-5 w-7 h-7 rounded-full flex items-center justify-center text-sm border-2 border-[#030712]"
                    style={{ background: item.color + '30', borderColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 glass rounded-xl p-6 border border-white/5 hover:border-purple-500/20 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ color: item.color, background: item.color + '20' }}>{item.year}</span>
                      <h3 className="font-space font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <ScrollReveal>
          <h2 className="font-space font-bold text-3xl text-white mb-10 text-center">
            What the Data <span className="gradient-text">Taught Me</span>
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {philosophy.map((p, i) => (
            <ScrollReveal key={i} delay={i * 80} direction="scale">
              <div className="glass rounded-2xl p-7 border border-white/5 hover:border-purple-500/20 transition-all duration-300 group hover:-translate-y-1">
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-space font-bold text-white text-lg mb-3">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Projects */}
        <ScrollReveal>
          <h2 className="font-space font-bold text-3xl text-white mb-10 text-center">
            Related <span className="gradient-text">Projects</span>
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {projects.map((p, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 transition-all duration-300 h-full group">
                <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center text-xl" style={{ background: p.color + '20', border: `1px solid ${p.color}40` }}>
                  🔧
                </div>
                <h3 className="font-space font-bold text-white mb-2">{p.name}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tech.map(t => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md" style={{ color: p.color, background: p.color + '15', border: `1px solid ${p.color}30` }}>{t}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Closing */}
        <ScrollReveal>
          <div className="glass rounded-3xl p-12 border border-purple-500/20 text-center" style={{ boxShadow: '0 0 80px rgba(124,58,237,0.15)' }}>
            <div className="text-5xl mb-6">💜</div>
            <h2 className="font-space font-bold text-3xl text-white mb-4">Built with Curiosity</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              This platform isn't just about visualizing data. It's about understanding the systems behind growth —
              why some coders plateau at Pupil and others reach Grandmaster in the same timeframe.
              The answer is in the data. Now it's visible.
            </p>
            <a
              href="https://codeforces.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/30"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
            >
              Join the Journey on Codeforces →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
