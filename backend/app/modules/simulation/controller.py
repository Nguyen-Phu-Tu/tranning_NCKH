from typing import Annotated

from fastapi import APIRouter, Depends, Path, Query, Response, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.modules.auth.models import User

from . import service
from .schemas import (
    PaginatedHistoryResponse,
    SimulationCreateRequest,
    SimulationRunResponse,
    TrainingPoint,
    ExperimentRequest,
)


router = APIRouter(prefix="/api/v1/simulations", tags=["simulations"])
research = APIRouter(prefix="/api/v1", tags=["experiments"])
Database = Annotated[Session, Depends(get_db)]
CurrentUser = Annotated[User, Depends(get_current_user)]


@research.get("/model/info")
def model_info() -> dict:
    return service.get_agent().metadata


@research.get("/experiments/benchmark")
def official_benchmark() -> dict:
    return service.official_benchmark()


@research.post("/experiments")
def experiment(request: ExperimentRequest, user: CurrentUser) -> dict:
    return service.experiment(request)


@router.post("", status_code=status.HTTP_201_CREATED)
def create_simulation(
    request: SimulationCreateRequest, db: Database, user: CurrentUser
) -> SimulationRunResponse:
    return service.run_simulation(db, user.id, request)


@router.get("")
def list_simulations(
    db: Database,
    user: CurrentUser,
    limit: Annotated[int, Query(ge=1, le=2**63 - 1)] = 10,
    offset: Annotated[int, Query(ge=0, le=2**63 - 1)] = 0,
) -> PaginatedHistoryResponse:
    return service.get_history(db, user.id, limit, offset)


@router.get("/training-metrics")
def training_metrics() -> list[TrainingPoint]:
    return service.get_training_metrics()


@router.delete("/{run_id}", status_code=status.HTTP_204_NO_CONTENT, response_class=Response)
def delete_simulation(
    run_id: Annotated[int, Path(le=2**63 - 1, ge=-(2**63))], db: Database, user: CurrentUser
) -> Response:
    service.delete_run(db, user.id, run_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
