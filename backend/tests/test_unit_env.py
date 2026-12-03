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
            state = env.legacy_state()
            assert state == axis_offset + queue_index
            seen.add(state)
    assert seen == set(range(512))


def test_phase_time_queue_encoding_and_forced_switch() -> None:
    from app.modules.simulation.domain.traffic_env import STATE_COUNT
    env = TrafficIntersectionEnv(NS_HEAVY)
    states = set()
    for n, e, phase, age in product((0, 1, 2, 4, 8, 16), (0, 1, 2, 4, 8, 16), Phase, (0, 5, 18, 30)):
        env.phase, env.time_in_phase = phase, age
        env.queues["north"], env.queues["east"] = deque([0]*n), deque([0]*e)
        states.add(env.get_state())
    assert states == set(range(STATE_COUNT))
    env = TrafficIntersectionEnv(NS_HEAVY)
    for _ in range(env.max_green):
        assert env.step(0)[2]["phase"] == "NS_GREEN"
    assert env.valid_actions() == (1,)
    assert env.step(0)[2]["phase"] == "NS_YELLOW"
    assert env.valid_actions() == (0,)
    with pytest.raises(ValueError):
        env.step(2)


def test_vehicle_conservation_and_paired_demand() -> None:
    rates = dict.fromkeys(NS_HEAVY, 0.90)
    a, b = (TrafficIntersectionEnv(rates, seed=12) for _ in range(2))
    for _ in range(400):
        a.step(0)
        b.step(1)
        assert a.get_metrics()["total_arrived"] == b.get_metrics()["total_arrived"]
    for env in (a, b):
        m = env.get_metrics()
        assert m["total_arrived"] == m["total_admitted"] + m["dropped_vehicles"]
        assert m["total_admitted"] == m["total_passed"] + m["remaining_vehicles"]
        assert m["max_queue"] == 50 and m["dropped_vehicles"] > 0
        assert m["throughput"] == m["total_passed"] / 400


def test_censored_wait_reward_and_empty_demand() -> None:
    env = TrafficIntersectionEnv(dict.fromkeys(NS_HEAVY, 0.0))
    empty = env.run(100, lambda _: 0)[0]
    assert empty.pop("phase_switches") == 3
    assert all(value == 0 for value in empty.values())
    env = TrafficIntersectionEnv(dict.fromkeys(NS_HEAVY, 1.0))
    _, reward, _ = env.step(0)
    assert reward == -2
    m = env.get_metrics()
    assert (m["avg_wait_time"], m["max_wait_time"], m["p95_wait_time"]) == (.5, 1, 1)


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


@pytest.mark.parametrize("fault", ["missing", "shape", "dtype", "nonfinite", "state_version", "environment", "checksum", "curve"])
def test_rejects_incompatible_artifact(tmp_path: Path, fault: str) -> None:
    import hashlib
    import json
    import numpy as np
    from app.modules.simulation.domain.q_agent import MODEL_DIR, ModelUnavailable, QTrafficAgent
    meta = json.loads((MODEL_DIR / "model_metadata.json").read_text())
    curve = (MODEL_DIR / "training_curve.json").read_text(encoding="utf-8")
    (tmp_path / "training_curve.json").write_text("[]" if fault == "curve" else curve, encoding="utf-8")
    table = np.load(MODEL_DIR / "q_table.npy")
    if fault == "shape":
        table = table[:1]
    elif fault == "dtype":
        table = table.astype("int32")
    elif fault == "nonfinite":
        table[0, 0] = np.nan
    elif fault in ("state_version", "environment"):
        meta[fault] = "obsolete"
    np.save(tmp_path / "q_table.npy", table)
    meta["sha256"] = hashlib.sha256((tmp_path / "q_table.npy").read_bytes()).hexdigest()
    if fault == "checksum":
        meta["sha256"] = "0" * 64
    if fault != "missing":
        (tmp_path / "model_metadata.json").write_text(json.dumps(meta))
    with pytest.raises(ModelUnavailable, match="train_rl"):
        QTrafficAgent(tmp_path)


def test_greedy_masks_illegal_action() -> None:
    import numpy as np
    from app.modules.simulation.domain.controllers import greedy
    table = np.array([[8., 99.]])
    assert greedy(table, 0, (0,)) == 0
    assert greedy(table, 0, (0, 1)) == 1


def test_same_lane_arrivals_and_fifo_for_different_policies() -> None:
    import numpy as np
    from app.modules.simulation.domain.traffic_env import DIRECTIONS
    rates = {d: p for d,p in zip(DIRECTIONS,(.83,.91,.76,.69))}
    arrivals = np.random.default_rng(1234).random((400,4)) < list(rates.values())
    for action in (0, 1):
        env = TrafficIntersectionEnv(rates,seed=1234)
        queues = {d: deque() for d in DIRECTIONS}
        dropped = 0
        for step, batch in enumerate(arrivals):
            _, reward, frame = env.step(action)
            for d,arrived in zip(DIRECTIONS,batch):
                if arrived:
                    if len(queues[d]) == 50:
                        dropped += 1
                    else:
                        queues[d].append(step)
            green = {"NS_GREEN": ("north","south"), "EW_GREEN": ("east","west")}
            for d in green.get(frame["phase"], ()):
                if queues[d]:
                    queues[d].popleft()
            assert env.queues == queues
            if frame["phase"].endswith("GREEN"):
                assert reward == -sum(map(len,queues.values()))
        m = env.get_metrics()
        assert m["total_arrived"] == int(arrivals.sum())
        assert m["dropped_vehicles"] == dropped > 0


def test_published_benchmark_reproduces_paired_seeds() -> None:
    import csv
    from app.modules.simulation.domain.controllers import SCENARIOS
    from app.modules.simulation.domain.evaluation import evaluate_scenario
    from app.modules.simulation.domain.q_agent import get_agent
    path = Path(__file__).resolve().parents[1]/"results"/"evaluation_raw.csv"
    with path.open(encoding="utf-8") as f:
        reference = {(r["scenario"],int(r["seed"]),r["controller"]):r for r in csv.DictReader(f)
                     if r["steps"]=="200" and 1000 <= int(r["seed"]) < 1003}
    for name,rates in SCENARIOS.items():
        rows, groups = evaluate_scenario(name,rates,range(1000,1003),200,get_agent())
        for row in rows:
            saved = reference[name,row["seed"],row["controller"]]
            assert row["avg_wait_time"] == float(saved["avg_wait_time"])
            assert row["dropped_vehicles"] == int(saved["dropped_vehicles"])
        assert all(g["seeds"] == 3 for g in groups)


def test_custom_evaluation_preserves_official_results(tmp_path, monkeypatch) -> None:
    import json
    import shutil
    from scripts import evaluate_rl

    shutil.copyfile(evaluate_rl.RESULTS / "legacy_q_table.npy", tmp_path / "legacy_q_table.npy")
    monkeypatch.setattr(evaluate_rl, "RESULTS", tmp_path)
    args = ["evaluate_rl", "--steps", "50", "--seeds", "1", "--scenario", "low"]
    monkeypatch.setattr(sys, "argv", args)
    evaluate_rl.main()
    report = json.loads((tmp_path / "custom/evaluation_summary.json").read_text(encoding="utf-8"))
    assert len(report["items"]) == 4 and report["config"]["steps"] == [50]
    monkeypatch.setattr(sys, "argv", [*args, "--output", str(tmp_path)])
    with pytest.raises(SystemExit) as rejected:
        evaluate_rl.main()
    assert rejected.value.code == 2
    assert not (tmp_path / "evaluation_summary.json").exists()
