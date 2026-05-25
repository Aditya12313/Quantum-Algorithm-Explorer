import type {
  DeutschJozsaPayload,
  GroverPayload,
  QuantumSimulationResponse,
  TeleportationPayload,
} from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8001';

const headers = {
  'Content-Type': 'application/json',
};

type BackendQuantumSimulationResponse = {
  success?: boolean;
  description?: string;
  circuit_image?: string;
  histogram_image?: string;
  counts?: Record<string, number>;
  result?: string;
  complexity?: string;
  applications?: string[];
  dominant_state?: string;
  verification?: string;
};

function absoluteUrl(path?: string): string | undefined {
  if (!path) {
    return undefined;
  }

  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }

  return new URL(path.replace(/^\//, ''), `${API_BASE_URL.replace(/\/$/, '')}/`).toString();
}

function normalizeResponse(response: BackendQuantumSimulationResponse): QuantumSimulationResponse {
  return {
    success: response.success,
    description: response.description,
    circuitImageUrl: absoluteUrl(response.circuit_image),
    histogramImageUrl: absoluteUrl(response.histogram_image),
    counts: response.counts,
    dominantState: response.dominant_state,
    summary: response.description,
    result: response.result,
    complexity: response.complexity,
    applications: response.applications,
    verification: response.verification,
  };
}

async function postJson<TResponse>(endpoint: string, payload: unknown): Promise<TResponse> {
  const url = new URL(endpoint.replace(/^\//, ''), `${API_BASE_URL.replace(/\/$/, '')}/`).toString();
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = `Request to ${endpoint} failed with status ${response.status}`;

    try {
      const errorPayload = await response.json();
      const detail = errorPayload?.detail ?? errorPayload?.error;
      if (detail) {
        message = typeof detail === 'string' ? detail : JSON.stringify(detail);
      }
    } catch {
      // Keep the status-based message if the backend did not return JSON.
    }

    throw new Error(message);
  }

  return normalizeResponse((await response.json()) as BackendQuantumSimulationResponse) as TResponse;
}

export const runGrover = (payload: GroverPayload) =>
  postJson<QuantumSimulationResponse>('/grover', payload);

export const runDeutschJozsa = (payload: DeutschJozsaPayload) =>
  postJson<QuantumSimulationResponse>('/deutsch-jozsa', payload);

export const runTeleportation = (payload: TeleportationPayload) =>
  postJson<QuantumSimulationResponse>('/teleportation', payload);
