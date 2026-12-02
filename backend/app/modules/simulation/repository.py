from collections.abc import Sequence

from sqlalchemy import delete as sql_delete
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .models import SimulationRun


def create(db: Session, run: SimulationRun) -> SimulationRun:
    db.add(run)
    db.flush()
    return run


def get_by_id(db: Session, run_id: int) -> SimulationRun | None:
    return db.get(SimulationRun, run_id)


def list_by_user(
    db: Session, user_id: int, limit: int, offset: int
) -> tuple[int, Sequence[SimulationRun]]:
    owned = SimulationRun.user_id == user_id
    total = db.scalar(select(func.count()).select_from(SimulationRun).where(owned))
    page = (
        select(SimulationRun)
        .where(owned)
        .order_by(SimulationRun.created_at.desc(), SimulationRun.id.desc())
        .limit(limit)
        .offset(offset)
    )
    return total or 0, db.scalars(page).all()


def delete(db: Session, run_id: int, user_id: int) -> bool:
    statement = sql_delete(SimulationRun).where(
        SimulationRun.id == run_id, SimulationRun.user_id == user_id
    )
    return db.execute(statement).rowcount == 1
