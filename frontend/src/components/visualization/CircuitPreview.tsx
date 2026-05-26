import { motion } from 'framer-motion';

type CircuitPreviewProps = {
  src?: string;
  title: string;
  description: string;
};

export function CircuitPreview({ src, title, description }: CircuitPreviewProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 shadow-glass">
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">{description}</p>
      </div>

      {src ? (
        <div className="bg-black/20 p-4">
          <img src={src} alt={title} className="h-auto w-full rounded-2xl border border-white/10 object-contain" />
        </div>
      ) : (
        <div className="flex min-h-[280px] items-center justify-center bg-gradient-to-br from-slate-950 via-ink-900 to-slate-900 p-6 text-center">
          <div className="max-w-md space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/60">Awaiting simulation</p>
            <p className="text-base leading-7 text-slate-300">
              Run the algorithm with your chosen inputs to generate the live Qiskit circuit image here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
