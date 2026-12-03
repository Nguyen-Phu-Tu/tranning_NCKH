"""Validated, read-only deployment artifacts. Restart the process after retraining."""
import hashlib
import json
import os
from functools import lru_cache
from pathlib import Path

import numpy as np

from .controllers import simulate
from .traffic_env import (ACTION_COUNT, CARS_PER_STEP, MAX_GREEN, MIN_GREEN, QUEUE_LIMIT,
                          STATE_COUNT, STATE_VERSION, STEP_SECONDS, YELLOW_DURATION, Frame, Metrics)

MODEL_DIR = Path(os.environ.get("MODEL_DIR", Path(__file__).resolve().parent)).resolve()
Q_TABLE_PATH = MODEL_DIR / "q_table.npy"
ENVIRONMENT = dict(min_green=MIN_GREEN, max_green=MAX_GREEN, yellow_duration=YELLOW_DURATION,
                   cars_per_step=CARS_PER_STEP, queue_limit=QUEUE_LIMIT, seconds_per_step=STEP_SECONDS)


class ModelUnavailable(RuntimeError):
    pass


class QTrafficAgent:
    def __init__(self, directory: Path = MODEL_DIR) -> None:
        try:
            self.metadata = json.loads((directory / "model_metadata.json").read_text(encoding="utf-8"))
            path = directory / "q_table.npy"
            table = np.load(path, allow_pickle=False)
            if (self.metadata["state_version"] != STATE_VERSION or self.metadata["environment"] != ENVIRONMENT
                    or self.metadata["state_count"] != STATE_COUNT or self.metadata["action_count"] != ACTION_COUNT
                    or not MIN_GREEN <= self.metadata["fixed_green"] <= MAX_GREEN
                    or self.metadata["sha256"] != hashlib.sha256(path.read_bytes()).hexdigest()
                    or not isinstance(table, np.ndarray)
                    or table.shape != (STATE_COUNT, ACTION_COUNT) or table.dtype != np.float64
                    or not np.isfinite(table).all()):
                raise ValueError("Incompatible environment, state, table or checksum")
            table.flags.writeable = False
            self.table = table
            curve = (directory / "training_curve.json").read_text(encoding="utf-8")
            if hashlib.sha256(curve.encode("utf-8")).hexdigest() != self.metadata["curve_sha256"]:
                raise ValueError("Training curve belongs to a different checkpoint")
            self.training_curve = json.loads(curve)
        except (OSError, ValueError, TypeError, EOFError, KeyError) as exc:
            raise ModelUnavailable("Model unavailable. Run python -m scripts.train_rl in backend/ and restart.") from exc


@lru_cache(maxsize=1)
def get_agent() -> QTrafficAgent:
    return QTrafficAgent()


def run_rl_simulation(arrival_rates: dict[str, float], steps: int, seed: int) -> tuple[Metrics, list[Frame]]:
    return simulate(arrival_rates, steps, seed, "rl", table=get_agent().table, frames=True)
