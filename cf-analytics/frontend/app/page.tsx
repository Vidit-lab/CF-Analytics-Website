'use client';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AnimatedCounter from '@/components/AnimatedCounter';
import ScrollReveal from '@/components/ScrollReveal';

const Scene3D = lazy(() => import('@/components/Scene3D'));

const flashcards = [
  { value: 97000, label: 'Indian Users Analyzed', suffix: '+', color: 'from-purple-600 to-violet-800', icon: '🧑‍💻', insight: 'Largest CF India dataset ever compiled' },
  { value: 51.99, label: 'Are Newbies', suffix: '%', decimals: 1, color: 'from-blue-600 to-blue-900', icon: '🌱', insight: 'Half of India is still starting out' },
  { value: 1179, label: 'Median Rating', suffix: '', color: 'from-cyan-600 to-teal-800', icon: '📊', insight: '50th percentile — the true average Indian coder' },
  { value: 3083, label: 'Highest Rating', suffix: '', color: 'from-rose-600 to-red-900', icon: '🏆', insight: 'Dominater069 — India\'s top competitive programmer' },
  { value: 9.72, label: 'Reach Expert+', suffix: '%', decimals: 2, color: 'from-amber-600 to-orange-800', icon: '⚡', insight: 'Only 1 in 10 cross the 1600 rating barrier' },
  { value: 369, label: 'Deep Profiles', suffix: '', color: 'from-emerald-600 to-green-900', icon: '🔬', insight: 'Behavioral DNA of India\'s top coders' },
];

const storyBeats = [
  {
    title: 'The Pyramid Problem',
    stat: '97,000',
    desc: 'Every year, thousands of students discover competitive programming. But only a fraction ever escape the Newbie zone.',
    accent: '#8b5cf6',
  },
  {
    title: 'The Hyderabad Effect',
    stat: '#1 City',
    desc: 'Hyderabad dominates India\'s coding map — more Codeforces users than any other city, driven by its booming tech ecosystem.',
    accent: '#06b6d4',
  },
  {
    title: 'The Consistency Code',
    stat: 'r = 0.74',
    desc: 'The strongest predictor of rating isn\'t talent — it\'s the difficulty of problems you consistently attempt. Correlation: 0.74.',
    accent: '#f59e0b',
  },
  {
    title: 'The Growth Explosion',
    stat: '2020',
    desc: 'COVID-19 triggered a 72% spike in new Indian Codeforces registrations. Lockdown turned millions toward algorithmic thinking.',
    accent: '#ef4444',
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <div className="min-h-screen">
      {/* ── HERO SECTION ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        {mounted && (
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/30 to-[#030712] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent pointer-events-none z-10" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(124,58,237,0.15), transparent)' }} />

        {/* Parallax decorative rings */}
        <div
          className="absolute pointer-events-none z-10"
          style={{
            top: '50%', left: '50%',
            transform: `translate(calc(-50% + ${mousePos.x * 20}px), calc(-50% + ${mousePos.y * 20}px))`,
            transition: 'transform 0.3s ease',
          }}
        >
          <div className="w-[600px] h-[600px] rounded-full border border-purple-500/10 animate-spin" style={{ animationDuration: '30s' }} />
          <div className="absolute inset-8 rounded-full border border-blue-500/10 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
          <div className="absolute inset-16 rounded-full border border-cyan-500/10 animate-spin" style={{ animationDuration: '15s' }} />
        </div>

        {/* Hero content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 text-purple-300 text-sm font-medium mb-8 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            Live Data • 97,000 Indian Coders Analyzed
          </div>

          <h1
            className="font-space font-bold text-5xl md:text-7xl lg:text-8xl leading-tight mb-6"
            style={{ transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)`, transition: 'transform 0.4s ease' }}
          >
            <span className="block text-white">Where Code</span>
            <span className="block gradient-text glow-purple">Meets Data</span>
            <span className="block text-white/80 text-4xl md:text-5xl mt-2 font-light">Science</span>
          </h1>

          <p
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ transform: `translate(${mousePos.x * -4}px, ${mousePos.y * -4}px)`, transition: 'transform 0.5s ease' }}
          >
            Deep analytics on India's 97,000 Codeforces users. Discover what separates
            Grandmasters from Newbies — and what the data says about your path to mastery.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/analysis"
              className="group px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-xl font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/40 flex items-center gap-2"
            >
              Explore Analytics
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 glass border border-white/10 hover:border-purple-500/40 rounded-xl font-semibold text-gray-300 hover:text-white transition-all duration-300 hover:-translate-y-1"
            >
              The Story Behind
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs animate-bounce">
            <span>Scroll to explore</span>
            <div className="w-5 h-8 border border-gray-600 rounded-full flex justify-center pt-1">
              <div className="w-1 h-2 bg-purple-400 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS FLASHCARDS ── */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#0a0518] to-[#030712]" />
        <div className="relative max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-purple-400 text-sm font-semibold uppercase tracking-widest">By the Numbers</span>
              <h2 className="font-space text-4xl md:text-5xl font-bold mt-3 text-white">
                The Scale of <span className="gradient-text">Indian CP</span>
              </h2>
              <p className="text-gray-400 mt-4 max-w-xl mx-auto">
                Six numbers that tell the complete story of competitive programming in India.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashcards.map((card, i) => (
              <ScrollReveal key={i} delay={i * 100} direction="scale">
                <div className={`group relative glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-500 cursor-default hover:-translate-y-2 overflow-hidden`}>
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="text-3xl mb-3">{card.icon}</div>
                    <div className="font-space font-bold text-4xl md:text-5xl gradient-text mb-1">
                      <AnimatedCounter
                        end={card.value}
                        suffix={card.suffix}
                        decimals={card.decimals || 0}
                        duration={2200}
                      />
                    </div>
                    <div className="text-gray-300 font-semibold text-lg mb-3">{card.label}</div>
                    <div className="text-gray-500 text-sm leading-relaxed border-t border-white/5 pt-3">
                      {card.insight}
                    </div>
                  </div>

                  {/* Hover glow */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-600/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCROLL STORYTELLING ── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 60% at 50% 50%, rgba(30,10,60,0.6), transparent)' }} />

        <div className="relative max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest">Data Stories</span>
              <h2 className="font-space text-4xl md:text-5xl font-bold mt-3 text-white">
                Four Insights That <span className="gradient-text">Changed Everything</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-24">
            {storyBeats.map((beat, i) => (
              <ScrollReveal key={i} delay={0} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                  {/* Big stat */}
                  <div className="flex-shrink-0 w-full md:w-80">
                    <div
                      className="glass rounded-3xl p-10 text-center border border-white/5 relative overflow-hidden group"
                      style={{ boxShadow: `0 0 60px ${beat.accent}20` }}
                    >
                      <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity" style={{ background: `radial-gradient(ellipse at center, ${beat.accent}, transparent)` }} />
                      <div
                        className="font-space font-black text-6xl md:text-7xl mb-2"
                        style={{ color: beat.accent, textShadow: `0 0 30px ${beat.accent}60` }}
                      >
                        {beat.stat}
                      </div>
                      <div className="text-gray-400 text-sm">{beat.title}</div>
                    </div>
                  </div>

                  {/* Story text */}
                  <div className="flex-1">
                    <div className="w-12 h-1 rounded-full mb-6" style={{ background: beat.accent }} />
                    <h3 className="font-space font-bold text-3xl text-white mb-4">{beat.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">{beat.desc}</p>
                    <Link
                      href="/analysis"
                      className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:gap-3"
                      style={{ color: beat.accent }}
                    >
                      Explore this in the dashboard →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-purple-950/20 to-transparent" />
        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="animated-border inline-block p-px rounded-3xl mb-2">
              <div className="glass rounded-3xl px-12 py-16">
                <h2 className="font-space font-bold text-4xl md:text-5xl text-white mb-6">
                  Ready to See the <span className="gradient-text">Full Picture?</span>
                </h2>
                <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                  Dive into 8 interactive charts, 3D visualizations, and behavioral deep-dives
                  across 369 power-users of Indian competitive programming.
                </p>
                <Link
                  href="/analysis"
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold text-white text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/40"
                >
                  Open Analytics Dashboard
                  <span className="text-2xl">→</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
