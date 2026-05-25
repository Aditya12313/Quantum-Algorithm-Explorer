from __future__ import annotations

import json
import os
import sys
from pathlib import Path
from typing import Any


BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))


def _cell_source_to_code(source: Any) -> str:
    if isinstance(source, list):
        return "\n".join(source)

    return str(source)


def execute_notebook(notebook_path: Path, runtime_inputs: dict[str, Any]) -> dict[str, Any]:
    notebook_data = json.loads(notebook_path.read_text(encoding="utf-8"))
    namespace: dict[str, Any] = {
        "__name__": "__main__",
        "__file__": str(notebook_path),
        "runtime_inputs": runtime_inputs,
    }
    previous_cwd = Path.cwd()

    try:
        os.chdir(BACKEND_DIR)

        for cell in notebook_data.get("cells", []):
            if cell.get("cell_type") != "code":
                continue

            code = _cell_source_to_code(cell.get("source", "")).strip()
            if not code:
                continue

            exec(compile(code, str(notebook_path), "exec"), namespace)
    finally:
        os.chdir(previous_cwd)

    result_payload = namespace.get("result_payload")
    if not isinstance(result_payload, dict):
        raise RuntimeError(f"Notebook {notebook_path.name} did not define a result_payload dictionary")

    return result_payload