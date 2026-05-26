import { motion } from 'framer-motion';

type TeleportationFlowProps = {
  alpha: number;
  beta: number;
  bellState: string;
};

export function TeleportationFlow({ alpha, beta, bellState }: TeleportationFlowProps) {
  const stages = [
    { label: 'Alice', value: `|psi> = ${alpha.toFixed(2)}|0> + ${beta.toFixed(2)}|1>` },
    { label: 'Bell Pair', value: bellState.replace('-', ' ') },
    { label: 'Bob', value: 'X/Z correction reconstructs the state' },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-5 shadow-glass">
      <div className="grid gap-4 md:grid-cols-3">
        {stages.map((stage, index) => (
          <motion.div
            key={stage.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="rounded-2xl border border-white/10 bg-white/6 p-4"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/60">Step {index + 1}</p>
            <p className="mt-3 text-lg font-semibold text-white">{stage.label}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{stage.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
