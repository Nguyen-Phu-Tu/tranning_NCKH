from pathlib import Path

from fastapi import HTTPException, status
from pydantic import TypeAdapter
from sqlalchemy.orm import Session

from . import repository
from .domain.q_agent import run_rl_simulation
from .domain.traffic_env import run_fixed_time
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
)


TRAINING_CURVE = Path(__file__).resolve().parent / "domain" / "training_curve.json"
training_points = TypeAdapter(list[TrainingPoint])


def run_simulation(
    db: Session, user_id: int, request: SimulationCreateRequest
) -> SimulationRunResponse:
    rates = request.arrival_rates.model_dump()
    baseline, baseline_frames = run_fixed_time(rates, request.steps, request.seed)
    rl, rl_frames = run_rl_simulation(rates, request.steps, request.seed)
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
        wait_time_reduction_pct=reduction,
    )
    run = SimulationRun(
        user_id=user_id,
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
    response = SimulationRunResponse(run_id=run.id, metrics=metrics, frames=frames)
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
    return training_points.validate_json(TRAINING_CURVE.read_bytes())
