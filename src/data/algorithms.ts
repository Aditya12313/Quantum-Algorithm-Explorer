import type { AlgorithmKey } from '../lib/types';

type AlgorithmCard = {
  key: AlgorithmKey;
  title: string;
  summary: string;
  advantage: string;
  path: string;
  accent: 'cyan' | 'violet' | 'mint';
};

type AlgorithmKnowledge = {
  title: string;
  overview: string;
  theory: string;
  practicals: string[];
  classicalVsQuantum: {
    classical: string;
    quantum: string;
    takeaway: string;
  };
};

export const algorithmCards: AlgorithmCard[] = [
  {
    key: 'grover',
    title: "Grover's Algorithm",
    summary: 'Searches an unstructured space with amplitude amplification and a quadratic speedup.',
    advantage: 'O(N) to O(sqrt(N))',
    path: '/algorithms/grover',
    accent: 'cyan',
  },
  {
    key: 'deutsch-jozsa',
    title: 'Deutsch-Jozsa',
    summary: 'Determines whether a function is constant or balanced with a single quantum query.',
    advantage: 'Single query decision',
    path: '/algorithms/deutsch-jozsa',
    accent: 'violet',
  },
  {
    key: 'teleportation',
    title: 'Quantum Teleportation',
    summary: 'Transfers quantum information through entanglement plus classical correction bits.',
    advantage: 'No physical particle transfer required',
    path: '/algorithms/teleportation',
    accent: 'mint',
  },
];

export const algorithmKnowledge: Record<AlgorithmKey, AlgorithmKnowledge> = {
  grover: {
    title: "Grover's Algorithm",
    overview:
      'Grover uses oracle-driven phase inversion and diffusion to raise the probability of the target state, making unstructured search quadratically faster than classical brute force.',
    theory:
      'The oracle flips the phase of the target state while the diffusion operator amplifies its probability amplitude using interference.',
    practicals: ['Database search', 'Optimization', 'Cryptography', 'Pattern matching'],
    classicalVsQuantum: {
      classical: 'A classical search scans every candidate, which becomes expensive as the search space grows.',
      quantum: 'Amplitude amplification focuses probability on the solution in roughly sqrt(N) iterations.',
      takeaway: 'The target becomes visually dominant after repeated oracle and diffusion cycles.',
    },
  },
  'deutsch-jozsa': {
    title: 'Deutsch-Jozsa',
    overview:
      'Deutsch-Jozsa distinguishes constant from balanced functions by preparing superposition, querying once, and reading the interference pattern that results.',
    theory:
      'The oracle encodes function outputs into phase patterns, and Hadamard interference reveals the global structure of the function.',
    practicals: [
      'Demonstrates quantum parallelism',
      'Foundation for future quantum algorithms',
      'Shows exponential query advantage conceptually',
    ],
    classicalVsQuantum: {
      classical: 'A classical algorithm may need many samples to infer the global behavior of the oracle.',
      quantum: 'The quantum circuit resolves the property with a single query and interference-based readout.',
      takeaway: 'One measurement pattern can reveal whether the function is constant or balanced.',
    },
  },
  teleportation: {
    title: 'Quantum Teleportation',
    overview:
      'Quantum teleportation reconstructs an unknown qubit on Bob\'s side using entanglement, a Bell measurement, and two classical bits.',
    theory:
      'Entanglement creates strong quantum correlations between qubits, enabling quantum information reconstruction using classical bits and conditional corrections.',
    practicals: [
      'Quantum communication',
      'Quantum networks',
      'Distributed quantum computing',
      'Quantum internet research',
    ],
    classicalVsQuantum: {
      classical: 'Classical communication can copy bit strings, but it cannot reproduce arbitrary quantum amplitudes.',
      quantum: 'Teleportation transfers the state itself by pairing entanglement with X and Z recovery operations.',
      takeaway: 'Alice and Bob coordinate a quantum state without moving the original particle.',
    },
  },
};
