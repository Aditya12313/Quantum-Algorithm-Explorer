import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import type { ProbabilityEntry } from '../../lib/types';
import { formatProbability } from '../../lib/visualization';

type ProbabilityChartProps = {
  data: ProbabilityEntry[];
};

export function ProbabilityChart({ data }: ProbabilityChartProps) {
  return (
    <div className="h-[320px] rounded-3xl border border-white/10 bg-slate-950/40 p-4 shadow-glass">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" />
          <XAxis dataKey="state" tick={{ fill: '#cbd5e1', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis
            tickFormatter={(value) => formatProbability(Number(value))}
            tick={{ fill: '#cbd5e1', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(103, 232, 249, 0.08)' }}
            contentStyle={{
              background: 'rgba(4, 8, 22, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              color: '#fff',
            }}
            formatter={(value: number) => formatProbability(value)}
          />
          <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="url(#quantumBar)" />
          <defs>
            <linearGradient id="quantumBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity={1} />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#c084fc" stopOpacity={0.9} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
