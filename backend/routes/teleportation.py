from __future__ import annotations

import logging

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from config import NOTEBOOKS_DIR
from schemas import TeleportationRequest
from utils.notebook_runner import execute_notebook


router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/teleportation")
def teleportation_endpoint(payload: TeleportationRequest) -> dict:
    try:
        logger.info("Teleportation request received: %s", payload.model_dump())
        runtime_inputs = {
            "alpha": payload.alpha,
            "beta": payload.beta,
            "bell_state": payload.bell_state,
        }
        return execute_notebook(NOTEBOOKS_DIR / "teleportation_runtime.ipynb", runtime_inputs)
    except Exception as error:
        logger.exception("Teleportation simulation failed")
        return JSONResponse(status_code=500, content={"success": False, "error": str(error)})
