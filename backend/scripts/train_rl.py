"""Reproducible small validation study. Never reads benchmark scores or final test seeds."""
import argparse
from dataclasses import asdict, dataclass, replace
import hashlib
import json
from pathlib import Path
from time import perf_counter

import numpy as np

from app.modules.simulation.domain.controllers import VALIDATION, greedy, simulate
from app.modules.simulation.domain.q_agent import ENVIRONMENT, MODEL_DIR
from app.modules.simulation.domain.traffic_env import (
    ACTION_COUNT, DIRECTIONS, STATE_COUNT, STATE_VERSION, RewardWeights, TrafficIntersectionEnv,
)

RESULTS = Path(__file__).resolve().parents[1] / "results"
TRAIN_FAMILIES = ["low", "normal", "peak", "ns", "ew", "asymmetric", "overload"]


@dataclass(frozen=True)
class Config:
    episodes: int = 1600
    steps: int = 200
    alpha: float = .10
    gamma: float = .95
    epsilon_start: float = 1.
    epsilon_end: float = .05
    decay: float = .8
    seed: int = 42
    switch: float = 2.
    drop: float = 8.
    starvation: float = 0.
    legacy: bool = False
    max_green: int = 30


def sample_rates(rng: np.random.Generator) -> dict[str, float]:
    family = rng.choice(TRAIN_FAMILIES)
    if family in ("ns", "ew"):
        major, minor = rng.uniform(.38,.55,2), rng.uniform(.05,.18,2)
        values = np.concatenate((major, minor) if family == "ns" else (minor, major))
    else:
        lo, hi = {"low": (.04,.16), "normal": (.18,.32), "peak": (.35,.46),
                  "asymmetric": (.06,.54), "overload": (.52,.66)}[family]
        values = rng.uniform(lo, hi, 4)
    return dict(zip(DIRECTIONS, values.tolist()))


def validation(policy: str, seeds: range, **kwargs) -> float:
    # A rejected arrival cannot make a full queue look cheaper.
    costs = []
    for rates in VALIDATION.values():
        for seed in seeds:
            m, _ = simulate(rates, 200, seed, policy, **kwargs)
            costs.append(m["avg_wait_time"] + 200 * m["drop_rate"])
    return float(np.mean(costs))


def train(cfg: Config):
    start = perf_counter()
    rng = np.random.default_rng(cfg.seed)
    rows = 4**4 * 2 if cfg.legacy else STATE_COUNT
    table = np.zeros((rows, ACTION_COUNT))
    visited = np.zeros_like(table, dtype=bool)
    weights = RewardWeights(cfg.switch, cfg.drop, cfg.starvation)
    curve, checks = [], []
    best = None
    reward_sum = wait_sum = throughput_sum = 0.
    count = 0
    for ep in range(1, cfg.episodes + 1):
        rates = sample_rates(rng)
        env = TrafficIntersectionEnv(rates, seed=int(rng.integers(100_000, 2**32)),
                                     max_green=cfg.max_green, reward_weights=weights)
        epsilon = cfg.epsilon_start + (cfg.epsilon_end - cfg.epsilon_start) * min(
            1., (ep-1) / max(1, (cfg.episodes-1)*cfg.decay))
        state = env.legacy_state() if cfg.legacy else env.get_state()
        legal = env.valid_actions()
        for i in range(cfg.steps):
            if len(legal) == 2 and rng.random() < epsilon:
                action = int(rng.integers(ACTION_COUNT))
            else:
                action = greedy(table, state, legal)
            new, reward, _ = env.step(action)
            if cfg.legacy:
                new = env.legacy_state()
            legal = env.valid_actions()
            target = reward
            if i+1 < cfg.steps:
                target += cfg.gamma * table[new, greedy(table, new, legal)]
            table[state, action] += cfg.alpha * (target - table[state, action])
            visited[state, action] = True
            state = new
            reward_sum += reward
        m = env.get_metrics()
        wait_sum += m["avg_wait_time"]
        throughput_sum += m["throughput"]
        count += 1
        checkpoint = ep in (max(1,cfg.episodes//2), cfg.episodes)
        if ep % 20 == 0 or checkpoint:
            curve.append(dict(episode=ep, avg_reward=reward_sum/(cfg.steps*count),
                              avg_wait_time=wait_sum/count, throughput=throughput_sum/count, epsilon=epsilon))
            reward_sum = wait_sum = throughput_sum = 0.
            count = 0
        if checkpoint:
            score = validation("legacy" if cfg.legacy else "rl", range(100,130),
                               table=table, max_green=cfg.max_green)
            checks.append(dict(episode=ep, cost=score, coverage=float(visited.mean())))
            if best is None or score < best[0]:
                best = (score, ep, table.copy(), curve.copy())
    return best, dict(config=asdict(cfg), checkpoints=checks, seconds=round(perf_counter()-start, 2))


def save_json(path: Path, data: object) -> None:
    path.write_text(json.dumps(data, indent=2, allow_nan=False) + "\n", encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    for name, default in asdict(Config()).items():
        if name not in ("legacy", "max_green"):
            parser.add_argument("--" + name.replace("_","-"), type=type(default), default=default)
    parser.add_argument("--output", type=Path, default=MODEL_DIR)
    parser.add_argument("--state-config", choices=("compare", "v2"), default="compare",
                        help="Compare legacy and v2 encoding, or study v2 only")
    args = vars(parser.parse_args())
    directory = args.pop("output")
    state_config = args.pop("state_config")
    cfg = Config(**args)
    if not (cfg.episodes >= 2 and cfg.steps > 0 and 0 < cfg.alpha <= 1 and 0 <= cfg.gamma <= 1
            and 0 <= cfg.epsilon_end <= cfg.epsilon_start <= 1 and 0 < cfg.decay <= 1
            and min(cfg.switch,cfg.drop,cfg.starvation,cfg.seed) >= 0):
        parser.error("Invalid training parameters")
    trials = {
        "state-ablation": replace(cfg, legacy=True, drop=0., starvation=0.),
        "limit-ablation": replace(cfg, max_green=max(201,cfg.steps+1), drop=0., starvation=0.),
        "queue-switch": replace(cfg, drop=0., starvation=0.),
        "drop": cfg,
        "longer-horizon": replace(cfg, gamma=.98, alpha=.07, starvation=.1),
    }
    reports = {}
    if state_config == "v2":
        del trials["state-ablation"]
    winner = None
    for name, trial in trials.items():
        best, reports[name] = train(trial)
        print(name, reports[name]["checkpoints"], flush=True)
        if not name.endswith("ablation") and (winner is None or best[0] < winner[0]):
            score, episode, table, curve = best
            winner = (score, name, episode, table, curve)
    score, name, episode, table, curve = winner
    fixed = {g: validation("fixed", range(100,130), fixed_green=g) for g in (8, 15, 24)}
    directory.mkdir(exist_ok=True, parents=True)
    np.save(directory/"q_table.npy", table, allow_pickle=False)
    checksum = hashlib.sha256((directory/"q_table.npy").read_bytes()).hexdigest()
    metadata = dict(algorithm="Tabular Q-Learning", model_version="q2-"+checksum[:12], sha256=checksum,
                    state_version=STATE_VERSION, state_count=STATE_COUNT, action_count=ACTION_COUNT,
                    environment=ENVIRONMENT, training=asdict(trials[name]), selected_episode=episode,
                    training_scenarios=TRAIN_FAMILIES, validation_cost=score, selected_trial=name,
                    fixed_green=min(fixed,key=fixed.get), fixed_validation=fixed, trials=reports)
    save_json(directory/"training_curve.json", curve)
    curve_text = (directory/"training_curve.json").read_text(encoding="utf-8")
    metadata["curve_sha256"] = hashlib.sha256(curve_text.encode("utf-8")).hexdigest()
    save_json(directory/"model_metadata.json", metadata)


if __name__ == "__main__":
    main()
