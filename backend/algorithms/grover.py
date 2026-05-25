from __future__ import annotations

import math
from pathlib import Path

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

from utils.plots import dominant_state, save_circuit_image, save_histogram_image


def compute_theta(n, m):
    N = 2**n
    return math.asin(math.sqrt(m / N))


def compute_iterations(n, m):
    theta = compute_theta(n, m)
    return math.floor(math.pi / (4 * theta))


def apply_oracle(qc, target):
    target = target[::-1]
    n = len(target)
    for i in range(n):
        if target[i] == '0':
            qc.x(i)

    qc.h(n - 1)
    qc.mcx(list(range(n - 1)), n - 1)
    qc.h(n - 1)

    for i in range(n):
        if target[i] == '0':
            qc.x(i)


def apply_diffusion(qc, n):
    for i in range(n):
        qc.h(i)

    for i in range(n):
        qc.x(i)

    qc.h(n - 1)
    qc.mcx(list(range(n - 1)), n - 1)
    qc.h(n - 1)

    for i in range(n):
        qc.x(i)

    for i in range(n):
        qc.h(i)


def grover_algorithm(n, targets):
    qc = QuantumCircuit(n, n)

    for i in range(n):
        qc.h(i)

    m = len(targets)
    k = compute_iterations(n, m)

    for _ in range(k):
        for target in targets:
            apply_oracle(qc, target)

        apply_diffusion(qc, n)

    qc.measure(range(n), reversed(range(n)))
    return qc


def normalize_counts(counts, num_qubits):
    normalized_counts = {}

    for state, value in counts.items():
        normalized_state = state.replace(' ', '').zfill(num_qubits)
        normalized_counts[normalized_state] = normalized_counts.get(normalized_state, 0) + value

    return normalized_counts


def run_grover(num_qubits, target_state, circuits_dir: Path, histograms_dir: Path):
    targets = [state.strip() for state in target_state.split() if state.strip()] if isinstance(target_state, str) else list(target_state)
    if not targets:
        targets = ['0' * num_qubits]

    normalized_targets = [state.zfill(num_qubits)[-num_qubits:] for state in targets]
    circuit = grover_algorithm(num_qubits, normalized_targets)

    simulator = AerSimulator()
    compiled = transpile(circuit, simulator)
    result = simulator.run(compiled, shots=1024).result()
    counts = normalize_counts(result.get_counts(), num_qubits)

    circuit_image = save_circuit_image(circuit, circuits_dir, 'grover_circuit')
    histogram_image = save_histogram_image(counts, histograms_dir, 'grover_histogram')

    dominant = dominant_state(counts)

    return {
        'success': True,
        'description': "Grover's algorithm uses amplitude amplification to increase the probability of the marked state.",
        'circuit_image': circuit_image,
        'histogram_image': histogram_image,
        'counts': counts,
        'result': f'Dominant state: {dominant}',
        'complexity': 'O(sqrt(N)) versus classical O(N)',
        'applications': ['Database search', 'Optimization', 'Cryptography', 'Pattern matching'],
        'dominant_state': dominant,
    }