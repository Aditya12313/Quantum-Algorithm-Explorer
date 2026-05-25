from __future__ import annotations

import logging

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from config import NOTEBOOKS_DIR
from schemas import DeutschJozsaRequest
from utils.notebook_runner import execute_notebook


router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/deutsch-jozsa")
def deutsch_jozsa_endpoint(payload: DeutschJozsaRequest) -> dict:
    try:
        logger.info("Deutsch-Jozsa request received: %s", payload.model_dump())
        runtime_inputs = {
            "num_qubits": payload.num_qubits,
            "oracle_type": payload.oracle_type,
        }
        return execute_notebook(NOTEBOOKS_DIR / "deutsch_jozsa_runtime.ipynb", runtime_inputs)
    except Exception as error:
        logger.exception("Deutsch-Jozsa simulation failed")
        return JSONResponse(status_code=500, content={"success": False, "error": str(error)})
