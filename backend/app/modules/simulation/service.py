import json
from pathlib import Path

from fastapi import HTTPException, status
from pydantic import TypeAdapter
from sqlalchemy.orm import Session

from . import repository
from .domain.q_agent import ModelUnavailable, get_agent
from .domain.controllers import SCENARIOS, simulate
from .domain.evaluation import benchmark_config, evaluate_scenario
from .models import SimulationRun
from .schemas import (
    ComparisonFrame,
    ComparisonMetrics,
    PaginatedHistoryResponse,
    SimulationCreateRequest,
    SimulationHistoryItem,
    SimulationRunResponse,
    TrafficFrame,
    TrafficMetrics,
    TrainingPoint,
    ExperimentRequest,
)


BENCHMARK = Path(__file__).resolve().parents[3] / "results" / "evaluation_summary.json"
training_points = TypeAdapter(list[TrainingPoint])


def run_simulation(
    db: Session, user_id: int, request: SimulationCreateRequest
) -> SimulationRunResponse:
    rates = request.arrival_rates.model_dump()
    agent = get_agent()
    baseline, baseline_frames = simulate(rates, request.steps, request.seed, "fixed",
                                         fixed_green=agent.metadata["fixed_green"], frames=True)
    rule, _ = simulate(rates, request.steps, request.seed, "rule")
    rl, rl_frames = simulate(rates, request.steps, request.seed, "rl", table=agent.table, frames=True)
    frames = [
        ComparisonFrame(
            step=step,
            baseline=TrafficFrame.model_validate(fixed_frame),
            rl=TrafficFrame.model_validate(rl_frame),
        )
        for step, fixed_frame, rl_frame in zip(
            range(request.steps), baseline_frames, rl_frames, strict=True
        )
    ]

    baseline_wait = baseline["avg_wait_time"]
    rl_wait = rl["avg_wait_time"]
    reduction = round(100 * (baseline_wait - rl_wait) / baseline_wait, 2) if baseline_wait else 0.0
    metrics = ComparisonMetrics(
        baseline=TrafficMetrics.model_validate(baseline),
        rl=TrafficMetrics.model_validate(rl),
        rule=TrafficMetrics.model_validate(rule),
        wait_time_reduction_pct=reduction,
    )
    run = SimulationRun(
        user_id=user_id,
        model_version=agent.metadata["model_version"],
        metrics_json=metrics.model_dump(),
        scenario_name=request.scenario_name,
        arrival_rates_json=rates,
        steps=request.steps,
        seed=request.seed,
        baseline_avg_wait=baseline_wait,
        rl_avg_wait=rl_wait,
        baseline_total_passed=baseline["total_passed"],
        rl_total_passed=rl["total_passed"],
        baseline_max_queue=baseline["max_queue"],
        rl_max_queue=rl["max_queue"],
        wait_time_reduction_pct=reduction,
    )
    repository.create(db, run)
    response = SimulationRunResponse(run_id=run.id, model_version=run.model_version, metrics=metrics, frames=frames)
    db.commit()
    return response


def get_history(db: Session, user_id: int, limit: int, offset: int) -> PaginatedHistoryResponse:
    total, runs = repository.list_by_user(db, user_id, limit, offset)
    return PaginatedHistoryResponse(
        total=total,
        limit=limit,
        offset=offset,
        items=[SimulationHistoryItem.model_validate(run) for run in runs],
    )


def delete_run(db: Session, user_id: int, run_id: int) -> None:
    run = repository.get_by_id(db, run_id)
    if run is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Simulation run not found")
    if run.user_id != user_id:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This simulation run belongs to another user")
    if not repository.delete(db, run_id, user_id):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Simulation run not found")
    db.commit()


def get_training_metrics() -> list[TrainingPoint]:
    try:
        return training_points.validate_python(get_agent().training_curve)
    except (OSError, ValueError) as exc:
        raise ModelUnavailable("Invalid training curve. Run python -m scripts.train_rl.") from exc


def experiment(request: ExperimentRequest) -> dict:
    agent = get_agent()
    seeds = range(request.start_seed, request.start_seed + request.seed_count)
    _, items = evaluate_scenario(request.scenario, SCENARIOS[request.scenario], seeds, request.steps, agent)
    return dict(model_version=agent.metadata["model_version"], config=request.model_dump(), items=items)


def official_benchmark() -> dict:
    try:
        report = json.loads(BENCHMARK.read_text(encoding="utf-8"))
        config = benchmark_config(get_agent())
        if report["config"] != config:
            raise ValueError("Benchmark settings differ from the published protocol")
        expected = {(name, steps, policy) for name in config["scenarios"] for steps in config["steps"]
                    for policy in ("fixed", "rule", "rl", "legacy")}
        items = report["items"]
        groups = {(row["scenario"], row["steps"], row["controller"]) for row in items
                  if row["seeds"] == config["seeds"]}
        if groups != expected or len(items) != len(expected):
            raise ValueError("Incomplete benchmark")
        return report
    except (OSError, KeyError, ValueError, TypeError) as exc:
        raise ModelUnavailable("Benchmark unavailable. Run python -m scripts.evaluate_rl.") from exc
