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
import { runGrover } from '../../lib/api';
import type { QuantumSimulationResponse } from '../../lib/types';

export function GroverPage() {
  const knowledge = algorithmKnowledge.grover;
  const [numQubits, setNumQubits] = useState(3);
  const [targetState, setTargetState] = useState('101');
  const [result, setResult] = useState<QuantumSimulationResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');

  const chartData = normalizeProbabilityEntries(result?.probabilities, result?.counts);
  const dominantState = result?.dominantState ?? dominantStateFromData(chartData);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsRunning(true);
    setError('');

    try {
      const response = await runGrover({ numQubits, targetState });
      setResult(response);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to reach the Grover endpoint.');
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
            eyebrow="Grover's Algorithm"
            title="Amplitude amplification for quantum search"
            description={knowledge.overview}
          />
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-300">{knowledge.theory}</p>
        </GlassCard>

        <div className="grid gap-6 xl:grid-cols-[1fr_1.15fr]">
          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="User Input"
              title="Configure the search problem"
              description="Set the number of qubits and the target bit string that the backend oracle should mark."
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
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Target state</span>
                <input
                  type="text"
                  value={targetState}
                  onChange={(event) => setTargetState(event.target.value.replace(/[^01]/g, '').slice(0, numQubits))}
                  placeholder="e.g. 101"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/30"
                />
              </label>

              <ActionButton type="submit" disabled={isRunning} className="w-full">
                {isRunning ? 'Running simulation...' : 'Run Grover Simulation'}
              </ActionButton>

              {error ? <p className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-100">{error}</p> : null}
            </form>
          </GlassCard>

          <div className="space-y-6">
            <CircuitPreview
              title="Grover circuit"
              description="The backend returns a quantum circuit image. Until then, the preview illustrates the flow from input to measurement."
              src={result?.circuitImageBase64 ? `data:image/png;base64,${result.circuitImageBase64}` : result?.circuitImageUrl}
            />

            <GlassCard className="p-6">
              <SectionHeading
                eyebrow="Output Visualization"
                title="Measurement distribution"
                description="The target state should become the dominant bar as the oracle and diffusion operator repeat."
              />

              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Dominant state</p>
                    <p className="mt-2 text-xl font-semibold text-white">{dominantState}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Preview mode</p>
                    <p className="mt-2 text-sm text-slate-200">{result?.result ?? result?.summary ?? 'Waiting for backend response.'}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Search insight</p>
                    <p className="mt-2 text-sm text-slate-200">The amplitude concentrates on the target through interference.</p>
                  </div>
                </div>

                <ProbabilityChart data={chartData} />
                <div className="mt-5">
                  <GeneratedArtifactImage
                    title="Grover histogram image"
                    description="The backend also returns a rendered histogram for the same measurement data."
                    src={result?.histogramImageUrl}
                  />
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="Explanation"
              title="How the quantum search works"
              description="A short conceptual walkthrough of the two operators responsible for the speedup."
            />
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
              <p>{result?.description ?? knowledge.theory}</p>
              <p>The oracle marks the target state and the diffusion operator reflects the state vector about the average amplitude.</p>
              <p>
                Repeating those steps makes the correct state increasingly likely to appear at measurement time.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="Practical applications"
              title="Where Grover helps"
              description="The search primitive is useful anywhere a candidate solution must be found faster than brute force."
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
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
            title="Quadratic speedup in practice"
            description="Classical brute force checks everything. Grover uses interference to bias the outcome toward the answer."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Classical</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{knowledge.classicalVsQuantum.classical}</p>
            </div>
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Quantum</p>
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
