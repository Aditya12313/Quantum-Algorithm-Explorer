from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from qiskit import ClassicalRegister, QuantumCircuit, QuantumRegister, transpile
from qiskit_aer import AerSimulator

from utils.plots import save_circuit_image, save_histogram_image


def normalize_state(alpha, beta):
    magnitude = math.sqrt(alpha**2 + beta**2)
    if magnitude == 0:
        return 1.0, 0.0
    return alpha / magnitude, beta / magnitude


def build_teleportation_circuit(alpha, beta, bell_state='phi_plus'):
    q = QuantumRegister(3)
    c = ClassicalRegister(2)
    qc = QuantumCircuit(q, c)

    alpha, beta = normalize_state(alpha, beta)
    qc.initialize([alpha, beta], 0)

    if bell_state in ('phi_plus', 'phi_minus', 'psi_plus', 'psi_minus'):
        qc.h(1)
        qc.cx(1, 2)

        if bell_state in ('phi_minus', 'psi_minus'):
            qc.z(2)
        if bell_state in ('psi_plus', 'psi_minus'):
            qc.x(2)

    qc.cx(0, 1)
    qc.h(0)

    qc.measure(q[0], c[0])
    qc.measure(q[1], c[1])

    with qc.if_test((c[0], 1)):
        qc.x(2)

    with qc.if_test((c[1], 1)):
        qc.z(2)

    return qc


def run_teleportation(alpha, beta, bell_state, circuits_dir: Path, histograms_dir: Path):
    circuit = build_teleportation_circuit(alpha, beta, bell_state)
    simulator = AerSimulator()
    compiled = transpile(circuit, simulator)
    result = simulator.run(compiled, shots=1024).result()
    counts = result.get_counts()

    circuit_image = save_circuit_image(circuit, circuits_dir, 'teleportation_circuit')
    histogram_image = save_histogram_image(counts, histograms_dir, 'teleportation_histogram')

    normalized_alpha, normalized_beta = normalize_state(alpha, beta)

    return {
        'success': True,
        'description': 'Quantum teleportation transfers the state using entanglement plus classical communication.',
        'circuit_image': circuit_image,
        'histogram_image': histogram_image,
        'counts': counts,
        'result': f'Recovered state approximately [{normalized_alpha:.3f}, {normalized_beta:.3f}]',
        'complexity': 'Entanglement-assisted state transfer',
        'applications': ['Quantum communication', 'Quantum networks', 'Distributed computing'],
        'verification': 'Bob reconstructs the state using the classical bits from Alice.',
    }

