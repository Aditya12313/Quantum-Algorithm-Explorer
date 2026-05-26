import { useState } from 'react';
import { motion } from 'framer-motion';
import { algorithmKnowledge } from '../../data/algorithms';
import { PageFrame } from '../../components/layout/PageFrame';
import { GlassCard } from '../../components/ui/GlassCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ActionButton } from '../../components/ui/ActionButton';
import { CircuitPreview } from '../../components/visualization/CircuitPreview';
import { TeleportationFlow } from '../../components/visualization/TeleportationFlow';
import { ProbabilityChart } from '../../components/visualization/ProbabilityChart';
import { GeneratedArtifactImage } from '../../components/visualization/GeneratedArtifactImage';
import { normalizeProbabilityEntries, dominantStateFromData } from '../../lib/visualization';
import { runTeleportation } from '../../lib/api';
import type { QuantumSimulationResponse } from '../../lib/types';

export function TeleportationPage() {
  const knowledge = algorithmKnowledge.teleportation;
  const [alpha, setAlpha] = useState(0.71);
  const [beta, setBeta] = useState(0.71);
  const [bellState, setBellState] = useState<'phi-plus' | 'phi-minus' | 'psi-plus' | 'psi-minus'>('phi-plus');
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
      const response = await runTeleportation({ alpha, beta, bellState });
      setResult(response);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to reach the teleportation endpoint.');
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
            eyebrow="Quantum Teleportation"
            title="Transfer a quantum state with entanglement and classical communication"
            description={knowledge.overview}
          />
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-300">{knowledge.theory}</p>
        </GlassCard>

        <div className="grid gap-6 xl:grid-cols-[1fr_1.15fr]">
          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="User Input"
              title="Configure the state and Bell pair"
              description="Set the amplitudes for the source qubit or choose from predefined entanglement patterns."
            />
            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Alpha amplitude</span>
                <input
                  type="number"
                  step="0.01"
                  value={alpha}
                  onChange={(event) => setAlpha(Number(event.target.value))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-emerald-300/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Beta amplitude</span>
                <input
                  type="number"
                  step="0.01"
                  value={beta}
                  onChange={(event) => setBeta(Number(event.target.value))}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-emerald-300/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">Bell state</span>
                <select
                  value={bellState}
                  onChange={(event) => setBellState(event.target.value as typeof bellState)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-emerald-300/30"
                >
                  <option value="phi-plus">Phi plus</option>
                  <option value="phi-minus">Phi minus</option>
                  <option value="psi-plus">Psi plus</option>
                  <option value="psi-minus">Psi minus</option>
                </select>
              </label>

              <ActionButton type="submit" disabled={isRunning} className="w-full">
                {isRunning ? 'Running simulation...' : 'Run Teleportation Simulation'}
              </ActionButton>

              {error ? <p className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4 text-sm text-amber-100">{error}</p> : null}
            </form>
          </GlassCard>

          <div className="space-y-6">
            <CircuitPreview
              title="Teleportation circuit"
              description="The backend should provide the actual circuit image; the preview highlights the flow between Alice and Bob."
              src={result?.circuitImageBase64 ? `data:image/png;base64,${result.circuitImageBase64}` : result?.circuitImageUrl}
            />

            <TeleportationFlow alpha={alpha} beta={beta} bellState={bellState} />

            <GlassCard className="p-6">
              <SectionHeading
                eyebrow="Output Visualization"
                title="Recovered state"
                description="The measurement readout and recovery operations show how the state is reconstructed on Bob's side."
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Dominant state</p>
                  <p className="mt-2 text-xl font-semibold text-white">{dominantState}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Classical bits</p>
                  <p className="mt-2 text-sm text-slate-200">Alice sends the Bell measurement results to Bob.</p>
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
                  title="Teleportation histogram image"
                  description="The backend returns the same Bell-measurement distribution as a rendered histogram."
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
              title="How the transfer succeeds"
              description="The original quantum information is rebuilt using entanglement, a Bell measurement, and conditional corrections."
            />
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
              <p>{result?.description ?? knowledge.theory}</p>
              <p>
                Alice measures the combined system, sends two classical bits to Bob, and Bob applies X or Z corrections
                to recover the state locally.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <SectionHeading
              eyebrow="Practical uses"
              title="Why teleportation matters"
              description="The protocol is a blueprint for quantum communication and networked quantum systems."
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
            title="State transfer without moving the particle"
            description="Classical bits alone cannot copy the state. Entanglement plus corrections make the quantum version possible."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Classical</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{knowledge.classicalVsQuantum.classical}</p>
            </div>
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/70">Quantum</p>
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
