import { useState } from 'react';
import { motion } from 'framer-motion';
import { algorithmKnowledge } from '../../data/algorithms';
import { PageFrame } from '../../components/layout/PageFrame';
import { GlassCard } from '../../components/ui/GlassCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ActionButton } from '../../components/ui/ActionButton';
import { CircuitPreview } from '../../components/visualization/CircuitPreview';
import { ProbabilityChart } from '../../components/visualization/ProbabilityChart';
import { GeneratedArtifactImage } from '../../components/visualization/GeneratedArtifactImage';
import { normalizeProbabilityEntries, dominantStateFromData } from '../../lib/visualization';
import { runDeutschJozsa } from '../../lib/api';
import type { QuantumSimulationResponse } from '../../lib/types';

export function DeutschJozsaPage() {
  const knowledge = algorithmKnowledge['deutsch-jozsa'];
  const [numQubits, setNumQubits] = useState(4);
  const [oracleType, setOracleType] = useState<'constant' | 'balanced'>('balanced');
  const [result, setResult] = useState<QuantumSimulationResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');

  const chartData = normalizeProbabilityEntries(result?.probabilities, result?.counts);
  const dominantState = result?.dominantState ?? dominantStateFromData(chartData);
  const classification = dominantState === '000' ? 'Constant' : 'Balanced';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsRunning(true);
    setError('');

    try {
      const response = await runDeutschJozsa({ numQubits, oracleType });
      setResult(response);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to reach the Deutsch-Jozsa endpoint.');
      setResult(null);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <PageFrame>
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <GlassCard className="p-6 sm:p-8">
          <SectionHeading
            eyebrow="Deutsch-Jozsa Algorithm"
            title="One query, global structure"
            description={knowledge.overview}
          />
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-300">{knowledge.theory}</p>
        </GlassCard>

        <div className="grid gap-6 xl:grid-cols-[1fr_1.15fr]">
          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="User Input"
              title="Configure the oracle"
              description="Choose the number of qubits and whether the backend should generate a constant or balanced function."
            />
            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Number of qubits</span>
                <input
                  type="number"
                  min={2}
                  max={8}
                  value={numQubits}
                  onChange={(event) => setNumQubits(Number(event.target.value))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-violet-300/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Oracle type</span>
                <select
                  value={oracleType}
                  onChange={(event) => setOracleType(event.target.value as 'constant' | 'balanced')}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-violet-300/30"
                >
                  <option value="constant">Constant</option>
                  <option value="balanced">Balanced</option>
                </select>
              </label>

              <ActionButton type="submit" disabled={isRunning} className="w-full">
                {isRunning ? 'Running simulation...' : 'Run Deutsch-Jozsa Simulation'}
              </ActionButton>

              {error ? <p className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-100">{error}</p> : null}
            </form>
          </GlassCard>

          <div className="space-y-6">
            <CircuitPreview
              title="Deutsch-Jozsa circuit"
              description="The backend should return a circuit image that highlights the interference path and the oracle stage."
              src={result?.circuitImageBase64 ? `data:image/png;base64,${result.circuitImageBase64}` : result?.circuitImageUrl}
            />

            <GlassCard className="p-6">
              <SectionHeading
                eyebrow="Output Visualization"
                title="Measurement result"
                description="A strong zero string typically indicates a constant function, while non-zero structure can signal a balanced oracle."
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Measured output</p>
                  <p className="mt-2 text-xl font-semibold text-white">{dominantState}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Function type</p>
                  <p className="mt-2 text-xl font-semibold text-white">{classification}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Preview mode</p>
                  <p className="mt-2 text-sm text-slate-200">{result?.result ?? result?.summary ?? 'Waiting for backend response.'}</p>
                </div>
              </div>
              <div className="mt-5">
                <ProbabilityChart data={chartData} />
              </div>
              <div className="mt-5">
                <GeneratedArtifactImage
                  title="Deutsch-Jozsa histogram image"
                  description="The backend also returns a rendered histogram for the measured interference pattern."
                  src={result?.histogramImageUrl}
                />
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="Explanation"
              title="What the interference pattern tells you"
              description="The algorithm relies on a single oracle evaluation plus a final readout after interference."
            />
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
              <p>{result?.description ?? knowledge.theory}</p>
              <p>
                A constant oracle preserves the initial symmetry, while a balanced oracle leaves a visible signature in
                the measurement results.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="Practical importance"
              title="Why the algorithm still matters"
              description="The problem is small, but the pattern of computation foreshadows larger quantum speedup arguments."
            />
            <div className="mt-5 grid gap-3">
              {(result?.applications ?? knowledge.practicals).map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <SectionHeading
            eyebrow="Classical vs Quantum Advantage"
            title="The query complexity story"
            description="The classical view needs multiple samples. The quantum view extracts global information from interference."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Classical</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{knowledge.classicalVsQuantum.classical}</p>
            </div>
            <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-violet-200/70">Quantum</p>
              <p className="mt-3 text-sm leading-7 text-slate-100">{knowledge.classicalVsQuantum.quantum}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Takeaway</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{knowledge.classicalVsQuantum.takeaway}</p>
            </div>
          </div>
        </GlassCard>
      </motion.section>
    </PageFrame>
  );
}
