from __future__ import annotations

import matplotlib
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from config import STATIC_DIR
from routes.deutsch_jozsa import router as deutsch_jozsa_router
from routes.grover import router as grover_router
from routes.teleportation import router as teleportation_router

matplotlib.use('Agg')


app = FastAPI(
    title="Quantum Algorithm Explorer API",
    version="1.0.0",
    description="FastAPI wrapper around the existing Grover, Deutsch-Jozsa, and Teleportation notebooks.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

app.include_router(grover_router)
app.include_router(deutsch_jozsa_router)
app.include_router(teleportation_router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
