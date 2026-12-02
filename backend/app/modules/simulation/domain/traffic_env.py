"""Discrete-time simulation of a single four-way intersection."""

from collections import deque
from enum import Enum
from typing import Callable, TypedDict

import numpy as np


DIRECTIONS = ("north", "south", "east", "west")
QUEUE_LIMIT = 50


class Phase(str, Enum):
    NS_GREEN = "NS_GREEN"
    NS_YELLOW = "NS_YELLOW"
    EW_GREEN = "EW_GREEN"
    EW_YELLOW = "EW_YELLOW"


GREEN_LANES = {Phase.NS_GREEN: DIRECTIONS[:2], Phase.EW_GREEN: DIRECTIONS[2:]}
NEXT_PHASE = {
    Phase.NS_GREEN: Phase.NS_YELLOW,
    Phase.NS_YELLOW: Phase.EW_GREEN,
    Phase.EW_GREEN: Phase.EW_YELLOW,
    Phase.EW_YELLOW: Phase.NS_GREEN,
}


class Frame(TypedDict):
    phase: str
    queues: dict[str, int]


class Metrics(TypedDict):
    avg_wait_time: float
    total_passed: int
    max_queue: int


class TrafficIntersectionEnv:
    def __init__(
        self,
        arrival_rates: dict[str, float],
        yellow_duration: int = 2,
        min_green: int = 3,
        cars_per_step: int = 1,
        seed: int | None = None,
    ) -> None:
        if set(arrival_rates) != set(DIRECTIONS):
            raise ValueError(f"arrival_rates must contain exactly {DIRECTIONS}")
        if any(not 0 <= rate <= 1 for rate in arrival_rates.values()):
            raise ValueError("Arrival probabilities must be between 0 and 1")
        for name, value, minimum in (
            ("yellow_duration", yellow_duration, 1),
            ("min_green", min_green, 0),
            ("cars_per_step", cars_per_step, 1),
        ):
            if not isinstance(value, int) or value < minimum:
                raise ValueError(f"{name} must be an integer >= {minimum}")
        self._rates = np.array([arrival_rates[d] for d in DIRECTIONS])
        self._rng = np.random.default_rng(seed)
        self.yellow_duration = yellow_duration
        self.min_green = min_green
        self.cars_per_step = cars_per_step
        self.queues: dict[str, deque[int]] = {d: deque() for d in DIRECTIONS}
        self.phase = Phase.NS_GREEN
        self.time_in_phase = 0
        self.current_step = 0
        self._passed = 0
        self._departed_wait = 0
        self._max_queue = 0

    def get_state(self) -> int:
        index = 0
        for direction in DIRECTIONS:
            size = len(self.queues[direction])
            level = int(size > 0) + int(size >= 4) + int(size >= 8)
            index = 4 * index + level
        return index + 256 * (self.phase in (Phase.EW_GREEN, Phase.EW_YELLOW))

    def step(self, action: int) -> tuple[int, float, Frame]:
        """Return the next decision state, reward, and frame for the elapsed step."""
        if action not in (0, 1):
            raise ValueError("action must be 0 (hold) or 1 (switch)")
        switched = (
            action == 1 and self.phase in GREEN_LANES
            and self.time_in_phase >= self.min_green
        )
        if switched:
            self.phase = NEXT_PHASE[self.phase]
            self.time_in_phase = 0

        arrivals = self._rng.random(len(DIRECTIONS)) < self._rates
        for direction, arrived in zip(DIRECTIONS, arrivals):
            queue = self.queues[direction]
            if arrived and len(queue) < QUEUE_LIMIT:
                queue.append(self.current_step)
        for direction in GREEN_LANES.get(self.phase, ()):
            queue = self.queues[direction]
            for _ in range(min(self.cars_per_step, len(queue))):
                self._departed_wait += self.current_step - queue.popleft()
                self._passed += 1

        sizes = {d: len(self.queues[d]) for d in DIRECTIONS}
        frame: Frame = {"phase": self.phase.value, "queues": sizes}
        reward = -float(sum(sizes.values())) - (2.0 if switched else 0.0)
        self._max_queue = max(self._max_queue, max(sizes.values()))
        self.current_step += 1
        self.time_in_phase += 1
        if self.phase not in GREEN_LANES and self.time_in_phase == self.yellow_duration:
            self.phase = NEXT_PHASE[self.phase]
            self.time_in_phase = 0
        return self.get_state(), reward, frame

    def get_metrics(self) -> Metrics:
        waiting = sum(len(queue) for queue in self.queues.values())
        pending_wait = sum(
            self.current_step - arrival for queue in self.queues.values() for arrival in queue
        )
        admitted = self._passed + waiting
        mean = (self._departed_wait + pending_wait) / admitted if admitted else 0.0
        return {"avg_wait_time": round(mean, 2), "total_passed": self._passed,
                "max_queue": self._max_queue}

    def run(self, steps: int, choose_action: Callable[[int], int]) -> tuple[Metrics, list[Frame]]:
        if steps < 0:
            raise ValueError("steps must be nonnegative")
        frames: list[Frame] = []
        state = self.get_state()
        for _ in range(steps):
            state, _, frame = self.step(choose_action(state))
            frames.append(frame)
        return self.get_metrics(), frames


def run_fixed_time(
    arrival_rates: dict[str, float], steps: int, seed: int, green_duration: int = 15,
) -> tuple[Metrics, list[Frame]]:
    if green_duration < 1:
        raise ValueError("green_duration must be positive")
    env = TrafficIntersectionEnv(arrival_rates, seed=seed)
    return env.run(steps, lambda _: int(env.time_in_phase >= green_duration))
