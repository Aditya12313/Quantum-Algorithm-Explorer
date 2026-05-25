import type { ProbabilityEntry } from './types';

export function normalizeProbabilityEntries(
  probabilities?: ProbabilityEntry[],
  counts?: Record<string, number>
): ProbabilityEntry[] {
  if (probabilities && probabilities.length > 0) {
    return probabilities;
  }

  if (!counts) {
    return [];
  }

  const entries = Object.entries(counts);
  const total = entries.reduce((sum, [, value]) => sum + value, 0) || 1;

  return entries
    .map(([state, value]) => ({
      state,
      value: value / total,
    }))
    .sort((left, right) => right.value - left.value);
}

export function dominantStateFromData(entries: ProbabilityEntry[]): string {
  if (entries.length === 0) {
    return 'No measurement data yet';
  }

  return entries.reduce((dominant, current) => (current.value > dominant.value ? current : dominant)).state;
}

export function formatProbability(value: number): string {
  return `${Math.round(value * 100)}%`;
}
