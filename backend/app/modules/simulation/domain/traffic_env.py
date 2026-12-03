"""Discrete-time simulation of a single four-way intersection."""

from collections import deque
from bisect import bisect_left
from dataclasses import dataclass
from enum import Enum
from typing import Callable, TypedDict

import numpy as np


DIRECTIONS = ("north", "south", "east", "west")
QUEUE_LIMIT = 50
STEP_SECONDS = 1
MIN_GREEN = 5
MAX_GREEN = 30
YELLOW_DURATION = 2
CARS_PER_STEP = 1
STATE_VERSION = "axis-queue-phase-time-v2"
BINS = (0, 1, 3, 7, 15)
STATE_COUNT = (len(BINS) + 1) ** 2 * 4 * 4
ACTION_COUNT = 2
PHASE_INDEX = {phase: i for i, phase in enumerate(("NS_GREEN", "NS_YELLOW", "EW_GREEN", "EW_YELLOW"))}


@dataclass(frozen=True)
class RewardWeights:
    switch: float = 2.0
    drop: float = 0.0
    starvation: float = 0.0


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
    max_wait_time: int
    p95_wait_time: float
    total_arrived: int
    total_admitted: int
    remaining_vehicles: int
    dropped_vehicles: int
    avg_queue_length: float
    throughput: float
    throughput_rate: float
    drop_rate: float
    phase_switches: int


class TrafficIntersectionEnv:
    def __init__(
        self,
        arrival_rates: dict[str, float],
        yellow_duration: int = YELLOW_DURATION,
        min_green: int = MIN_GREEN,
        cars_per_step: int = CARS_PER_STEP,
        seed: int | None = None,
        max_green: int = MAX_GREEN,
        reward_weights: RewardWeights = RewardWeights(),
    ) -> None:
        if set(arrival_rates) != set(DIRECTIONS):
            raise ValueError(f"arrival_rates must contain exactly {DIRECTIONS}")
        if any(not 0 <= rate <= 1 for rate in arrival_rates.values()):
            raise ValueError("Arrival probabilities must be between 0 and 1")
        for name, value, minimum in (
            ("yellow_duration", yellow_duration, 1),
            ("min_green", min_green, 0),
            ("cars_per_step", cars_per_step, 1),
            ("max_green", max_green, max(1, min_green)),
        ):
            if not isinstance(value, int) or value < minimum:
                raise ValueError(f"{name} must be an integer >= {minimum}")
        self._rates = np.array([arrival_rates[d] for d in DIRECTIONS])
        self._rng = np.random.default_rng(seed)
        self.yellow_duration = yellow_duration
        self.min_green = min_green
        self.max_green = max_green
        self.reward_weights = reward_weights
        self.cars_per_step = cars_per_step
        self.queues: dict[str, deque[int]] = {d: deque() for d in DIRECTIONS}
        self.phase = Phase.NS_GREEN
        self.time_in_phase = 0
        self.current_step = 0
        self._passed = 0
        self._departed_wait = 0
        self._max_queue = 0
        self._waits: list[int] = []
        self._arrived = self._dropped = self._switches = self._queue_sum = 0

    def legacy_state(self) -> int:
        index = 0
        for direction in DIRECTIONS:
            size = len(self.queues[direction])
            level = int(size > 0) + int(size >= 4) + int(size >= 8)
            index = 4 * index + level
        return index + 256 * (self.phase in (Phase.EW_GREEN, Phase.EW_YELLOW))

    def axis_queues(self) -> tuple[int, int]:
        return (len(self.queues["north"]) + len(self.queues["south"]),
                len(self.queues["east"]) + len(self.queues["west"]))

    def get_state(self) -> int:
        ns, ew = self.axis_queues()
        timing = sum(self.time_in_phase >= t for t in (
            self.min_green, (self.min_green + self.max_green) // 2, self.max_green
        ))
        queues = bisect_left(BINS, ns) * (len(BINS) + 1) + bisect_left(BINS, ew)
        return (queues * 4 + PHASE_INDEX[self.phase]) * 4 + timing

    def valid_actions(self) -> tuple[int, ...]:
        if self.phase not in GREEN_LANES or self.time_in_phase < self.min_green:
            return (0,)
        if self.time_in_phase >= self.max_green:
            return (1,)
        return (0, 1)

    def step(self, action: int) -> tuple[int, float, Frame]:
        """Return the next decision state, reward, and frame for the elapsed step."""
        if action not in (0, 1):
            raise ValueError("action must be 0 (hold) or 1 (switch)")
        switched = (
            (action == 1 or self.time_in_phase >= self.max_green) and self.phase in GREEN_LANES
            and self.time_in_phase >= self.min_green
        )
        if switched:
            self._switches += 1
            self.phase = NEXT_PHASE[self.phase]
            self.time_in_phase = 0

        arrivals = self._rng.random(len(DIRECTIONS)) < self._rates
        dropped = 0
        for direction, arrived in zip(DIRECTIONS, arrivals):
            queue = self.queues[direction]
            if arrived:
                self._arrived += 1
                if len(queue) < QUEUE_LIMIT:
                    queue.append(self.current_step)
                else:
                    dropped += 1
        self._dropped += dropped
        for direction in GREEN_LANES.get(self.phase, ()):
            queue = self.queues[direction]
            for _ in range(min(self.cars_per_step, len(queue))):
                wait = self.current_step - queue.popleft()
                self._waits.append(wait)
                self._departed_wait += wait
                self._passed += 1

        sizes = {d: len(self.queues[d]) for d in DIRECTIONS}
        frame: Frame = {"phase": self.phase.value, "queues": sizes}
        waiting = sum(sizes.values())
        self._queue_sum += waiting
        weights = self.reward_weights
        reward = -float(waiting) - weights.switch * switched - weights.drop * dropped
        if weights.starvation:
            oldest = max((self.current_step + 1 - q[0] for q in self.queues.values() if q), default=0)
            reward -= weights.starvation * max(0, oldest - self.max_green)
        self._max_queue = max(self._max_queue, max(sizes.values()))
        self.current_step += 1
        self.time_in_phase += 1
        if self.phase not in GREEN_LANES and self.time_in_phase == self.yellow_duration:
            self.phase = NEXT_PHASE[self.phase]
            self.time_in_phase = 0
        return self.get_state(), reward, frame

    def get_metrics(self) -> Metrics:
        waiting = sum(len(queue) for queue in self.queues.values())
        pending = [
            self.current_step - arrival for queue in self.queues.values() for arrival in queue
        ]
        admitted = self._passed + waiting
        waits = self._waits + pending
        mean = (self._departed_wait + sum(pending)) / admitted if admitted else 0.0
        return {"avg_wait_time": round(mean, 2), "total_passed": self._passed,
                "max_queue": self._max_queue, "max_wait_time": max(waits, default=0),
                "p95_wait_time": round(float(np.percentile(waits, 95)), 2) if waits else 0.0,
                "total_arrived": self._arrived, "total_admitted": admitted,
                "remaining_vehicles": waiting, "dropped_vehicles": self._dropped,
                "avg_queue_length": self._queue_sum / max(1, self.current_step),
                "throughput": self._passed / max(1, self.current_step * STEP_SECONDS),
                "throughput_rate": self._passed / max(1, self._arrived),
                "drop_rate": self._dropped / max(1, self._arrived), "phase_switches": self._switches}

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
