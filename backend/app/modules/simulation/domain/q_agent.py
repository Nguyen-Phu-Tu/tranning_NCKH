"""Greedy inference with the trained intersection policy."""

from pathlib import Path

import numpy as np

from .traffic_env import Frame, Metrics, TrafficIntersectionEnv


Q_TABLE_PATH = Path(__file__).resolve().with_name("q_table.npy")


class QTrafficAgent:
    def __init__(self) -> None:
        try:
            table = np.load(Q_TABLE_PATH, allow_pickle=False)
        except FileNotFoundError as exc:
            raise FileNotFoundError(
                f"Missing {Q_TABLE_PATH}. Run 'python -m scripts.train_rl' from backend/."
            ) from exc
        if table.shape != (512, 2) or table.dtype.kind not in "fiu" or not np.isfinite(table).all():
            raise ValueError(f"{Q_TABLE_PATH} must contain a finite numeric (512, 2) table")
        self._table = table

    def choose_action(self, state: int) -> int:
        return int(np.argmax(self._table[state]))


def run_rl_simulation(
    arrival_rates: dict[str, float], steps: int, seed: int,
) -> tuple[Metrics, list[Frame]]:
    agent = QTrafficAgent()
    env = TrafficIntersectionEnv(arrival_rates, seed=seed)
    return env.run(steps, agent.choose_action)
