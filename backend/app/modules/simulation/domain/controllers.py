"""Policies share one environment; scenario order is also the benchmark reporting order."""
from collections.abc import Callable

import numpy as np

from .traffic_env import DIRECTIONS, MAX_GREEN, Frame, Metrics, Phase, TrafficIntersectionEnv

SCENARIOS = {name: dict(zip(DIRECTIONS, values)) for name, values in {
    "low": (.10,)*4, "normal": (.25,)*4, "peak": (.40,)*4,
    "ns": (.45,.45,.10,.10), "ew": (.10,.10,.45,.45),
    "asymmetric": (.50,.20,.35,.10), "overload": (.60,)*4,
}.items()}

# Validation uses different demands as well as different seeds from the final benchmark.
VALIDATION = {k: {d: round(.94*v+.009, 4) for d,v in rates.items()} for k,rates in SCENARIOS.items()}


def greedy(table: np.ndarray, state: int, legal: tuple[int, ...]) -> int:
    if len(legal) == 1:
        return legal[0]
    return int(np.argmax(table[state]))


def rule(env: TrafficIntersectionEnv) -> int:
    ns, ew = env.axis_queues()
    green, red = (ns, ew) if env.phase == Phase.NS_GREEN else (ew, ns)
    return int(red > green + 1)


def simulate(rates: dict[str, float], steps: int, seed: int, policy: str, *,
             table: np.ndarray | None = None, fixed_green: int = 15,
             max_green: int = MAX_GREEN, frames: bool = False) -> tuple[Metrics, list[Frame]]:
    env = TrafficIntersectionEnv(rates, seed=seed, max_green=max_green)
    select: Callable[[int], int]
    if policy == "fixed":
        if not env.min_green <= fixed_green <= max_green:
            raise ValueError("Fixed green duration outside safety limits")
        select = lambda _: int(env.time_in_phase >= fixed_green)
    elif policy == "rule":
        select = lambda _: rule(env)
    elif policy in ("rl", "legacy") and table is not None:
        def select(state: int) -> int:
            index = env.legacy_state() if policy == "legacy" else state
            return greedy(table, index, env.valid_actions())
    else:
        raise ValueError(f"Unknown or uninitialized controller: {policy}")
    output = []
    state = env.get_state()
    for _ in range(steps):
        state, _, frame = env.step(select(state))
        if frames:
            output.append(frame)
    return env.get_metrics(), output
