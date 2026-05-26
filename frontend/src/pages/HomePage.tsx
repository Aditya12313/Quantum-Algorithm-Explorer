import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { algorithmCards } from '../data/algorithms';
import { GlassCard } from '../components/ui/GlassCard';

const highlights = [
  'Interactive circuit visualization',
  'Dark futuristic learning experience',
  'Algorithm navigation with responsive cards',
];

export function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-hero-radial px-6 py-16 shadow-glass sm:px-10 lg:px-14 lg:py-20">
        <div className="absolute inset-0 bg-quantum-grid bg-[size:28px_28px] opacity-30" />
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[-40px] top-[-60px] h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-80px] left-[-40px] h-80 w-80 rounded-full bg-violet-400/12 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200/70 backdrop-blur-xl">
              Quantum Computing Learning Lab
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Quantum Algorithm Explorer
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Explore how quantum interference, entanglement, and amplitude amplification reshape computation.
                This frontend turns Grover search, Deutsch-Jozsa classification, and quantum teleportation into an
                interactive visual experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#algorithms"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:brightness-110"
              >
                Start Exploring
              </a>
              <Link
                to="/algorithms/grover"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Grover Demo
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((highlight) => (
                <GlassCard key={highlight} className="p-4">
                  <p className="text-sm leading-6 text-slate-200">{highlight}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <GlassCard className="relative overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-400/10" />
            <div className="relative space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">Why quantum matters</p>
              <h2 className="text-2xl font-semibold text-white">Fast intuition before deep study</h2>
              <p className="text-sm leading-7 text-slate-300">
                The app is designed as a guided lab: pick an algorithm, enter its inputs, run the simulation, inspect
                the circuit, read the output, and connect the visual result to the theory.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {['Superposition', 'Interference', 'Entanglement', 'Measurement'].map((label) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="mt-2 text-xs leading-5 text-slate-300">
                      A core mechanism used to make quantum computation feel different from classical computing.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section id="algorithms" className="mt-12 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">Algorithms</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Choose a simulation path</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            Each card opens a dedicated page with inputs, visualization, interpretation, and a concise explanation of
            the quantum advantage.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {algorithmCards.map((card, index) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <GlassCard className="group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/8">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3 w-3 rounded-full ${
                          card.accent === 'cyan'
                            ? 'bg-cyan-300'
                            : card.accent === 'violet'
                              ? 'bg-violet-300'
                              : 'bg-emerald-300'
                        } animate-pulse`}
                      />
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Interactive module</p>
                    </div>
                    <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                    <p className="text-sm leading-7 text-slate-300">{card.summary}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Advantage</p>
                      <p className="mt-2 text-sm text-white">{card.advantage}</p>
                    </div>
                    <Link
                      to={card.path}
                      className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:brightness-110"
                    >
                      Explore
                    </Link>
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
