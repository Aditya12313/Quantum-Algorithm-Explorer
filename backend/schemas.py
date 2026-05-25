from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


class GroverRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    num_qubits: int = Field(default=3, ge=2, le=8, alias="numQubits")
    target_state: str = Field(default="101", min_length=1, alias="targetState")


class DeutschJozsaRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    num_qubits: int = Field(default=3, ge=1, le=8, alias="numQubits")
    oracle_type: Literal["constant", "balanced"] = Field(default="balanced", alias="oracleType")


class TeleportationRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    alpha: float = Field(default=0.866)
    beta: float = Field(default=0.5)
    bell_state: Literal["phi_plus", "phi_minus", "psi_plus", "psi_minus"] = Field(default="phi_plus", alias="bellState")

    @field_validator("bell_state", mode="before")
    @classmethod
    def normalize_bell_state(cls, value: str) -> str:
        if isinstance(value, str):
            return value.replace("-", "_")

        return value
