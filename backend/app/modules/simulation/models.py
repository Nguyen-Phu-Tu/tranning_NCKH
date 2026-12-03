from datetime import UTC, datetime

from sqlalchemy import JSON, BigInteger, DateTime, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class SimulationRun(Base):
    __tablename__ = "simulation_runs"
    __table_args__ = {"sqlite_autoincrement": True}

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    scenario_name: Mapped[str] = mapped_column(Text)
    arrival_rates_json: Mapped[dict[str, float]] = mapped_column(JSON)
    steps: Mapped[int]
    seed: Mapped[int] = mapped_column(BigInteger)
    baseline_avg_wait: Mapped[float]
    rl_avg_wait: Mapped[float]
    baseline_total_passed: Mapped[int]
    rl_total_passed: Mapped[int]
    baseline_max_queue: Mapped[int]
    rl_max_queue: Mapped[int]
    wait_time_reduction_pct: Mapped[float]
    model_version: Mapped[str | None]
    metrics_json: Mapped[dict | None] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(UTC)
    )
