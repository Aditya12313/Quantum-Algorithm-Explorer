from __future__ import annotations

from pathlib import Path

import numpy as np
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

from utils.plots import dominant_state, save_circuit_image, save_histogram_image


def add_x_gates(qc_dj, bit_string):
    for qubit, bit in enumerate(reversed(bit_string)):
        if bit == '1':
            qc_dj.x(qubit)
    return qc_dj


def build_oracle(num_qubits, oracle_type):
    qc_dj = QuantumCircuit(num_qubits + 1)

    if oracle_type == 'constant':
        if np.random.randint(0, 2):
            qc_dj.x(num_qubits)
        return qc_dj

    on_states = np.random.choice(
        range(2**num_qubits),
        max(1, 2**num_qubits // 2),
        replace=False,
    )

    for state in on_states:
        qc_dj = add_x_gates(qc_dj, f'{state:0{num_qubits}b}')
        qc_dj.mcx(list(range(num_qubits)), num_qubits)
        qc_dj = add_x_gates(qc_dj, f'{state:0{num_qubits}b}')

    return qc_dj


def build_deutsch_jozsa_circuit(num_qubits, oracle_type):
    oracle = build_oracle(num_qubits, oracle_type)
    blackbox = oracle.to_gate()
    blackbox.label = '$U_f$'

    qc_dj = QuantumCircuit(num_qubits + 1, num_qubits)
    qc_dj.x(num_qubits)
    qc_dj.h(range(num_qubits + 1))
    qc_dj.barrier()
    qc_dj.compose(blackbox, inplace=True)
    qc_dj.barrier()
    qc_dj.h(range(num_qubits))
    qc_dj.measure(range(num_qubits), range(num_qubits))
    return qc_dj


def run_deutsch_jozsa(num_qubits, oracle_type, circuits_dir: Path, histograms_dir: Path):
    circuit = build_deutsch_jozsa_circuit(num_qubits, oracle_type)

    simulator = AerSimulator()
    compiled = transpile(circuit, simulator)
    result = simulator.run(compiled, shots=1024).result()
    counts = result.get_counts()

    circuit_image = save_circuit_image(circuit, circuits_dir, 'deutsch_jozsa_circuit')
    histogram_image = save_histogram_image(counts, histograms_dir, 'deutsch_jozsa_histogram')

    dominant = dominant_state(counts)
    classification = 'constant' if dominant == '0' * num_qubits else 'balanced'

    return {
        'success': True,
        'description': 'Deutsch-Jozsa uses interference to distinguish constant from balanced functions with a single query.',
        'circuit_image': circuit_image,
        'histogram_image': histogram_image,
        'counts': counts,
        'result': classification,
        'complexity': 'Single-query quantum advantage',
        'applications': ['Quantum parallelism', 'Algorithm foundations', 'Query complexity intuition'],
        'dominant_state': dominant,
    }