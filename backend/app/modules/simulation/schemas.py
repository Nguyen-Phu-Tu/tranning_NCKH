from datetime import UTC, datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator, model_validator

from .domain.traffic_env import Phase


Probability = Annotated[float, Field(ge=0, le=1)]


class ArrivalRates(BaseModel):
    model_config = ConfigDict(extra="forbid")

    north: Probability
    south: Probability
    east: Probability
    west: Probability


class SimulationCreateRequest(BaseModel):
    scenario_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]
    arrival_rates: ArrivalRates
    steps: int = Field(default=200, ge=50, le=500)
    seed: int = Field(default=42, ge=0, le=2**63 - 1)


class QueueLengths(BaseModel):
    north: int
    south: int
    east: int
    west: int


class TrafficFrame(BaseModel):
    phase: Phase
    queues: QueueLengths


class ComparisonFrame(BaseModel):
    step: int
    baseline: TrafficFrame
    rl: TrafficFrame


class TrafficMetrics(BaseModel):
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


class ComparisonMetrics(BaseModel):
    baseline: TrafficMetrics
    rule: TrafficMetrics
    rl: TrafficMetrics
    wait_time_reduction_pct: float


class SimulationRunResponse(BaseModel):
    run_id: int
    model_version: str
    metrics: ComparisonMetrics
    frames: list[ComparisonFrame]


class SimulationHistoryItem(BaseModel):
    model_config = ConfigDict(from_attributes=True, validate_by_name=True)

    id: int
    model_version: str | None
    metrics: ComparisonMetrics | None = Field(validation_alias="metrics_json")
    scenario_name: str
    arrival_rates: ArrivalRates = Field(validation_alias="arrival_rates_json")
    steps: int
    seed: int
    baseline_avg_wait: float
    rl_avg_wait: float
    wait_time_reduction_pct: float
    created_at: datetime

    @field_validator("created_at")
    @classmethod
    def as_utc(cls, value: datetime) -> datetime:
        # SQLite returns our stored UTC timestamps without tzinfo.
        return value.replace(tzinfo=UTC) if value.tzinfo is None else value.astimezone(UTC)


class PaginatedHistoryResponse(BaseModel):
    total: int
    limit: int
    offset: int
    items: list[SimulationHistoryItem]


class TrainingPoint(BaseModel):
    episode: int
    avg_reward: float
    avg_wait_time: float


class ExperimentRequest(BaseModel):
    scenario: str
    seed_count: int = Field(default=5, ge=1, le=30)
    start_seed: int = Field(default=3000, ge=0, le=2**63-31)
    steps: int = Field(default=200, ge=50, le=500)

    @model_validator(mode="after")
    def check_workload(self):
        from .domain.controllers import SCENARIOS
        if self.scenario not in SCENARIOS:
            raise ValueError("Unknown benchmark scenario")
        if self.steps * self.seed_count * 3 > 18000:
            raise ValueError("Experiment exceeds 18000 controller steps")
        return self
