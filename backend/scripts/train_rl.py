"""Train the tabular controller and compare its saved policy with fixed timing."""

import json
from typing import TypedDict

import numpy as np
from numpy.typing import NDArray

from app.modules.simulation.domain.q_agent import Q_TABLE_PATH, run_rl_simulation
from app.modules.simulation.domain.traffic_env import TrafficIntersectionEnv, run_fixed_time


EPISODES = 2000
STEPS_PER_EPISODE = 200
ALPHA = 0.1
GAMMA = 0.95
WINDOW = 20
SEED = 42


def rates(ns: float, ew: float) -> dict[str, float]:
    return {"north": ns, "south": ns, "east": ew, "west": ew}


SCENARIOS = {
    "Normal": rates(0.25, 0.25),
    "Balanced peak": rates(0.45, 0.45),
    "NS-heavy": rates(0.45, 0.10),
    "EW-heavy": rates(0.10, 0.45),
}


class TrainingPoint(TypedDict):
    episode: int
    avg_reward: float
    avg_wait_time: float


def train() -> tuple[NDArray[np.float64], list[TrainingPoint]]:
    rng = np.random.default_rng(SEED)
    scenarios = tuple(SCENARIOS.values())
    q_table = np.zeros((512, 2), dtype=np.float64)
    curve: list[TrainingPoint] = []
    reward_sum = wait_sum = 0.0
    for episode, epsilon in enumerate(np.linspace(1.0, 0.05, EPISODES), start=1):
        arrival_rates = scenarios[int(rng.integers(len(scenarios)))]
        env = TrafficIntersectionEnv(arrival_rates, seed=int(rng.integers(2**32)))
        state = env.get_state()
        for step in range(STEPS_PER_EPISODE):
            if rng.random() < epsilon:
                action = int(rng.integers(2))
            else:
                action = int(np.argmax(q_table[state]))
            next_state, reward, _ = env.step(action)
            target = reward
            if step + 1 < STEPS_PER_EPISODE:
                target += GAMMA * q_table[next_state].max()
            q_table[state, action] += ALPHA * (target - q_table[state, action])
            state = next_state
            reward_sum += reward
        wait_sum += env.get_metrics()["avg_wait_time"]
        if episode % WINDOW == 0:
            curve.append({
                "episode": episode,
                "avg_reward": reward_sum / (WINDOW * STEPS_PER_EPISODE),
                "avg_wait_time": wait_sum / WINDOW,
            })
            reward_sum = wait_sum = 0.0
    return q_table, curve


def evaluate() -> None:
    print(f"Average wait (steps per vehicle), {STEPS_PER_EPISODE} steps, seed {SEED}")
    print(f"{'Scenario':<16}{'Fixed-Time':>12}{'Q-Learning':>12}{'Reduction':>12}")
    for name in ("Normal", "Balanced peak", "NS-heavy"):
        scenario = SCENARIOS[name]
        baseline, _ = run_fixed_time(scenario, STEPS_PER_EPISODE, SEED)
        rl, _ = run_rl_simulation(scenario, STEPS_PER_EPISODE, SEED)
        fixed_wait = baseline["avg_wait_time"]
        rl_wait = rl["avg_wait_time"]
        reduction = f"{100 * (fixed_wait - rl_wait) / fixed_wait:.2f}%" if fixed_wait else "N/A"
        print(f"{name:<16}{fixed_wait:>12.2f}{rl_wait:>12.2f}{reduction:>12}")


def main() -> None:
    table, curve = train()
    np.save(Q_TABLE_PATH, table, allow_pickle=False)
    Q_TABLE_PATH.with_name("training_curve.json").write_text(
        json.dumps(curve, indent=2, allow_nan=False) + "\n", encoding="utf-8"
    )
    evaluate()


if __name__ == "__main__":
    main()
