import sys
from collections.abc import Iterator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

# The backend is a source tree rather than an installed package.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app import main
from app.core.database import get_db


@pytest.fixture
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Iterator[TestClient]:
    monkeypatch.chdir(tmp_path)
    engine = create_engine("sqlite:///./test_e2e.db", connect_args={"check_same_thread": False})
    sessions = sessionmaker(engine, expire_on_commit=False)

    def get_test_db() -> Iterator[Session]:
        with sessions() as session:
            yield session

    # Lifespan creates the tables on startup, before any request uses get_test_db.
    monkeypatch.setattr(main, "engine", engine)
    monkeypatch.setitem(main.app.dependency_overrides, get_db, get_test_db)
    try:
        with TestClient(main.app) as test_client:
            yield test_client
    finally:
        engine.dispose()
        (tmp_path / "test_e2e.db").unlink(missing_ok=True)


def test_authenticated_simulation_lifecycle(client: TestClient) -> None:
    auth = "/api/v1/auth"
    simulations = "/api/v1/simulations"
    scenario = {
        "scenario_name": "NS heavy",
        "arrival_rates": {"north": 0.45, "south": 0.45, "east": 0.10, "west": 0.10},
        "steps": 200,
        "seed": 42,
    }
    denied = client.post(simulations, json=scenario)
    assert denied.status_code == 401
    assert denied.headers["WWW-Authenticate"] == "Bearer"

    credentials = {"username": "e2e_user", "password": "e2e-test-password"}
    registered = client.post(f"{auth}/register", json={**credentials, "email": "e2e@example.com"})
    assert registered.status_code == 201, registered.text
    duplicate = client.post(f"{auth}/register", json={**credentials, "email": "other@example.com"})
    assert duplicate.status_code == 409

    login = client.post(f"{auth}/login", json=credentials)
    assert login.status_code == 200
    token = login.json()["access_token"]
    assert token
    headers = {"Authorization": f"Bearer {token}"}
    profile = client.get(f"{auth}/me", headers=headers)
    assert profile.status_code == 200
    assert profile.json()["username"] == credentials["username"]

    created = client.post(simulations, json=scenario, headers=headers)
    assert created.status_code == 201, created.text
    run = created.json()
    assert set(run) == {"run_id", "metrics", "frames"}
    assert set(run["metrics"]) == {"baseline", "rl", "wait_time_reduction_pct"}
    for controller in ("baseline", "rl"):
        assert set(run["metrics"][controller]) == {"avg_wait_time", "total_passed", "max_queue"}
    assert [frame["step"] for frame in run["frames"]] == list(range(scenario["steps"]))
    for frame in run["frames"]:
        for controller in ("baseline", "rl"):
            assert set(frame[controller]) == {"phase", "queues"}
            assert set(frame[controller]["queues"]) == set(scenario["arrival_rates"])

    page = {"limit": 5, "offset": 0}
    history = client.get(simulations, params=page, headers=headers)
    assert history.status_code == 200
    body = history.json()
    assert body["total"] == 1
    assert [item["id"] for item in body["items"]] == [run["run_id"]]
    deleted = client.delete(f"{simulations}/{run['run_id']}", headers=headers)
    assert deleted.status_code == 204
    assert deleted.content == b""
    history = client.get(simulations, params=page, headers=headers)
    assert history.status_code == 200
    assert history.json() == {**page, "total": 0, "items": []}

    curve = client.get(f"{simulations}/training-metrics")
    assert curve.status_code == 200
    points = curve.json()
    assert isinstance(points, list) and points
    assert all(set(point) == {"episode", "avg_reward", "avg_wait_time"} for point in points)
