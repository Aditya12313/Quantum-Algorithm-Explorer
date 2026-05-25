from __future__ import annotations

import logging

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from config import NOTEBOOKS_DIR
from schemas import GroverRequest
from utils.notebook_runner import execute_notebook


router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/grover")
def grover_endpoint(payload: GroverRequest) -> dict:
    try:
        logger.info("Grover request received: %s", payload.model_dump())
        runtime_inputs = {
            "num_qubits": payload.num_qubits,
            "target_state": payload.target_state,
        }
        return execute_notebook(NOTEBOOKS_DIR / "grover_runtime.ipynb", runtime_inputs)
    except Exception as error:
        logger.exception("Grover simulation failed")
        return JSONResponse(status_code=500, content={"success": False, "error": str(error)})
