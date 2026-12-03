import logging
from collections.abc import AsyncIterator, Mapping
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException
from sqlalchemy import inspect

from app.core.database import Base, engine
from app.core.config import CORS_ORIGINS
from app.modules.simulation.domain.q_agent import ModelUnavailable
from app.modules.auth.controller import router as auth_router
from app.modules.simulation.controller import research, router as simulation_router


logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    with engine.begin() as connection:
        if connection.dialect.name == "sqlite":
            connection.exec_driver_sql("BEGIN IMMEDIATE")
        Base.metadata.create_all(bind=connection)
        columns = {c["name"] for c in inspect(connection).get_columns("simulation_runs")}
        if "model_version" not in columns:
            connection.exec_driver_sql("ALTER TABLE simulation_runs ADD COLUMN model_version VARCHAR")
        if "metrics_json" not in columns:
            connection.exec_driver_sql("ALTER TABLE simulation_runs ADD COLUMN metrics_json JSON")
    yield


app = FastAPI(title="SmartTraffic RL API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(simulation_router)
app.include_router(research)


def error_response(
    code: int, message: str, details: object = None, headers: Mapping[str, str] | None = None
) -> JSONResponse:
    return JSONResponse(
        status_code=code,
        content={"error": {"code": code, "message": message, "details": details}},
        headers=headers,
    )


@app.exception_handler(HTTPException)
async def http_error(request: Request, exc: HTTPException) -> JSONResponse:
    return error_response(exc.status_code, exc.detail, headers=exc.headers)


@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
    # Exclude raw input values, including credentials from auth requests.
    details = [
        {"loc": error["loc"], "type": error["type"], "msg": error["msg"]}
        for error in exc.errors()
    ]
    return error_response(422, "Validation error", details)


@app.exception_handler(Exception)
async def internal_error(request: Request, exc: Exception) -> JSONResponse:
    logger.error("Unhandled error on %s %s", request.method, request.url.path, exc_info=exc)
    return error_response(500, "Internal server error")


@app.exception_handler(ModelUnavailable)
async def unavailable(request: Request, exc: ModelUnavailable) -> JSONResponse:
    return error_response(503, str(exc))


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
