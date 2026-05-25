from __future__ import annotations

from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
NOTEBOOKS_DIR = BASE_DIR / "notebooks"
STATIC_DIR = BASE_DIR / "static"
STATIC_CIRCUITS_DIR = STATIC_DIR / "circuits"
STATIC_HISTOGRAMS_DIR = STATIC_DIR / "histograms"

for directory in (NOTEBOOKS_DIR, STATIC_CIRCUITS_DIR, STATIC_HISTOGRAMS_DIR):
    directory.mkdir(parents=True, exist_ok=True)
