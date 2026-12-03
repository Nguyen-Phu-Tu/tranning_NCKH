"""Paired evaluations. Every policy gets the same four Bernoulli draws per tick."""
from statistics import mean, median, stdev
from math import sqrt

import numpy as np

from .controllers import SCENARIOS, simulate
from .q_agent import QTrafficAgent


OFFICIAL_STEPS = (200, 500, 1000)
OFFICIAL_SEEDS = range(1000, 1030)


def benchmark_config(agent: QTrafficAgent, steps=OFFICIAL_STEPS, seeds=OFFICIAL_SEEDS,
                     scenarios=SCENARIOS) -> dict:
    metadata = agent.metadata
    return dict(model_version=metadata["model_version"], sha256=metadata["sha256"],
                environment=metadata["environment"], fixed_green=metadata["fixed_green"],
                steps=list(steps), seeds=len(seeds), start_seed=seeds.start,
                scenarios={name: SCENARIOS[name] for name in scenarios})


def evaluate_scenario(name: str, rates: dict[str, float], seeds: range, steps: int,
                      agent: QTrafficAgent, legacy: np.ndarray | None = None) -> tuple[list, list]:
    policies = ["fixed", "rule", "rl"]
    if legacy is not None:
        policies.append("legacy")
    raw = []
    for seed in seeds:
        for policy in policies:
            metrics, _ = simulate(rates, steps, seed, policy,
                                  fixed_green=agent.metadata["fixed_green"],
                                  table=legacy if policy == "legacy" else agent.table)
            raw.append(dict(scenario=name, steps=steps, seed=seed, controller=policy, **metrics))
    runs = {p: [row for row in raw if row["controller"] == p] for p in policies}
    rl_wait = [row["avg_wait_time"] for row in runs["rl"]]
    summary = []
    for policy, group in runs.items():
        waits = [row["avg_wait_time"] for row in group]
        gains = [w-r for w,r in zip(waits,rl_wait,strict=True)]
        gain = mean(gains)
        width = 1.96 * stdev(gains)/sqrt(len(gains)) if len(gains)>1 else None
        summary.append(dict(
            scenario=name, controller=policy, steps=steps, seeds=len(seeds),
            mean_wait=mean(waits), std_wait=stdev(waits) if len(waits)>1 else 0.,
            median_wait=median(waits), min_wait=min(waits), max_wait=max(waits),
            mean_throughput=mean(row["throughput"] for row in group),
            mean_drop_rate=mean(row["drop_rate"] for row in group),
            demand_cost=mean(waits) + steps * mean(row["drop_rate"] for row in group),
            worst_vehicle_wait=max(row["max_wait_time"] for row in group),
            rl_win_rate=mean(d>0 for d in gains),
            rl_improvement_pct=100*gain/mean(waits) if mean(waits) else None,
            paired_gain=gain, ci95_low=gain-width if width is not None else None,
            ci95_high=gain+width if width is not None else None,
        ))
    return raw, summary
