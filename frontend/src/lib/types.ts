export type AlgorithmKey = 'grover' | 'deutsch-jozsa' | 'teleportation';

export type ProbabilityEntry = {
  state: string;
  value: number;
};

export type QuantumSimulationResponse = {
  success?: boolean;
  description?: string;
  circuitImageUrl?: string;
  circuitImageBase64?: string;
  histogramImageUrl?: string;
  histogramImageBase64?: string;
  counts?: Record<string, number>;
  probabilities?: ProbabilityEntry[];
  dominantState?: string;
  summary?: string;
  result?: string;
  complexity?: string;
  applications?: string[];
  verification?: string;
};

export type GroverPayload = {
  numQubits: number;
  targetState: string;
};

export type DeutschJozsaPayload = {
  numQubits: number;
  oracleType: 'constant' | 'balanced';
};

export type TeleportationPayload = {
  alpha: number;
  beta: number;
  bellState: 'phi-plus' | 'phi-minus' | 'psi-plus' | 'psi-minus';
};