import sys
from collections import deque
from itertools import product
from pathlib import Path

import jwt
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.core import config
from app.core.security import create_access_token, hash_password, verify_password
from app.modules.simulation.domain.q_agent import run_rl_simulation
from app.modules.simulation.domain.traffic_env import Phase, TrafficIntersectionEnv, run_fixed_time


NS_HEAVY = {"north": 0.45, "south": 0.45, "east": 0.10, "west": 0.10}


def test_state_covers_all_queue_bins_and_axes() -> None:
    env = TrafficIntersectionEnv(NS_HEAVY)
    # Both ends of each nonempty bin, including the maximum admitted queue.
    boundaries = {0: 0, 1: 1, 3: 1, 4: 2, 7: 2, 8: 3, 50: 3}
    seen = set()
    for sizes in product(boundaries, repeat=4):
        env.queues = {
            direction: deque([0] * size)
            for direction, size in zip(("north", "south", "east", "west"), sizes)
        }
        n, s, e, w = (boundaries[size] for size in sizes)
        queue_index = 64 * n + 16 * s + 4 * e + w
        for phase in Phase:
            env.phase = phase
            axis_offset = 256 if phase in (Phase.EW_GREEN, Phase.EW_YELLOW) else 0
            state = env.get_state()
            assert state == axis_offset + queue_index
            seen.add(state)
    assert seen == set(range(512))


@pytest.mark.parametrize("yellow_duration", [1, 2, 4])
def test_switch_stops_all_traffic_for_full_yellow(yellow_duration: int) -> None:
    env = TrafficIntersectionEnv(dict.fromkeys(NS_HEAVY, 1.0), yellow_duration=yellow_duration)
    for green, yellow, next_green in (
        (Phase.NS_GREEN, Phase.NS_YELLOW, Phase.EW_GREEN),
        (Phase.EW_GREEN, Phase.EW_YELLOW, Phase.NS_GREEN),
    ):
        for _ in range(env.min_green):
            _, _, frame = env.step(1)
            assert frame["phase"] == green.value
        passed = env.get_metrics()["total_passed"]
        for _ in range(yellow_duration):
            _, _, frame = env.step(1)
            assert frame["phase"] == yellow.value
            assert env.get_metrics()["total_passed"] == passed
        assert env.phase == next_green
        assert env.time_in_phase == 0
    assert env.step(0)[2]["phase"] == Phase.NS_GREEN.value


def test_same_seed_and_actions_reproduce_traffic() -> None:
    first = TrafficIntersectionEnv(NS_HEAVY, seed=42)
    second = TrafficIntersectionEnv(NS_HEAVY, seed=42)
    for action in [0, 1, 0, 1, 1, 0, 0, 0] * 25:
        assert first.step(action) == second.step(action)
    assert first.get_metrics() == second.get_metrics()


def test_rl_reduces_wait_on_ns_heavy_scenario() -> None:
    baseline, _ = run_fixed_time(NS_HEAVY, steps=200, seed=42)
    rl, _ = run_rl_simulation(NS_HEAVY, steps=200, seed=42)
    assert rl["avg_wait_time"] < baseline["avg_wait_time"]


def test_password_verification() -> None:
    hashed = hash_password("correct password")
    assert hashed != "correct password"
    assert verify_password("correct password", hashed)
    assert not verify_password("wrong password", hashed)


def test_access_token_contains_user_id() -> None:
    token = create_access_token(37)
    claims = jwt.decode(
        token, config.SECRET_KEY, algorithms=[config.ALGORITHM], options={"require": ["sub", "exp"]}
    )
    assert claims["sub"] == "37"
