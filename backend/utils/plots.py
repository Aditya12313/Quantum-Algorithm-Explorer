from __future__ import annotations

from pathlib import Path
from uuid import uuid4

import matplotlib

matplotlib.use('Agg')

import matplotlib.pyplot as plt
from qiskit.visualization import plot_histogram


def _ensure_directory(directory: Path) -> None:
    directory.mkdir(parents=True, exist_ok=True)


def save_figure(figure, directory: Path, prefix: str) -> str:
    _ensure_directory(directory)
    filename = f"{prefix}_{uuid4().hex}.png"
    file_path = directory / filename
    figure.savefig(file_path, bbox_inches="tight", dpi=160)
    plt.close(figure)
    return f"/static/{directory.name}/{filename}"


def save_circuit_image(circuit, directory: Path, prefix: str) -> str:
    figure = circuit.draw(output="mpl")
    return save_figure(figure, directory, prefix)


def save_histogram_image(counts: dict[str, int], directory: Path, prefix: str) -> str:
    figure = plot_histogram(counts)
    return save_figure(figure, directory, prefix)


def dominant_state(counts: dict[str, int]) -> str:
    if not counts:
        return ""

    return max(counts.items(), key=lambda item: item[1])[0]
