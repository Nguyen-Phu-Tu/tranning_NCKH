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
    assert set(run) == {"run_id", "model_version", "metrics", "frames"}
    assert set(run["metrics"]) == {"baseline", "rule", "rl", "wait_time_reduction_pct"}
    for controller in ("baseline", "rule", "rl"):
        m = run["metrics"][controller]
        assert {"avg_wait_time", "total_passed", "max_queue", "p95_wait_time", "drop_rate"} <= m.keys()
        assert m["total_passed"] + m["remaining_vehicles"] + m["dropped_vehicles"] == m["total_arrived"]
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
    assert body["items"][0]["metrics"] == run["metrics"]
    assert client.get(simulations, params={"offset":1}, headers=headers).json()["items"] == []
    assert client.post(f"{auth}/register",json={"username":"second","email":"two@example.com","password":"password"}).status_code == 201
    other = client.post(f"{auth}/login",json={"username":"second","password":"password"}).json()["access_token"]
    other_headers = {"Authorization":"Bearer "+other}
    assert client.get(simulations,headers=other_headers).json()["total"] == 0
    assert client.delete(f"{simulations}/{run['run_id']}",headers=other_headers).status_code == 403
    for invalid in ({"steps":49},{"seed":-1},{"arrival_rates":dict(scenario["arrival_rates"],east=2)}):
        assert client.post(simulations,json=scenario|invalid,headers=headers).status_code == 422
    assert client.get("/api/v1/model/info").json()["model_version"] == run["model_version"]
    assert client.get("/api/v1/experiments/benchmark").json()["items"]
    experiment = {"scenario":"low","seed_count":3,"steps":50}
    assert client.post("/api/v1/experiments",json=experiment).status_code == 401
    rows = client.post("/api/v1/experiments",json=experiment,headers=headers).json()["items"]
    assert [r["controller"] for r in rows] == ["fixed","rule","rl"]
    assert client.post("/api/v1/experiments",json=experiment|{"steps":500,"seed_count":30},headers=headers).status_code == 422
    assert client.get(f"{auth}/me",headers={"Authorization":"Bearer invalid"}).status_code == 401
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


def test_old_database_upgrade(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    from sqlalchemy import inspect
    engine = create_engine("sqlite:///" + (tmp_path / "legacy.db").as_posix())
    monkeypatch.setattr(main, "engine", engine)
    with engine.begin() as conn:
        # A copy of the previous schema, generated from current columns minus new fields.
        main.Base.metadata.create_all(bind=conn)
        for column in ("model_version", "metrics_json"):
            conn.exec_driver_sql(f"ALTER TABLE simulation_runs DROP COLUMN {column}")
        conn.exec_driver_sql("INSERT INTO users VALUES (1, 'old', 'old@example.com', 'hash', CURRENT_TIMESTAMP)")
        conn.exec_driver_sql("""INSERT INTO simulation_runs
            (id,user_id,scenario_name,arrival_rates_json,steps,seed,baseline_avg_wait,rl_avg_wait,
            baseline_total_passed,rl_total_passed,baseline_max_queue,rl_max_queue,wait_time_reduction_pct,created_at)
            VALUES (1,1,'historic','{"north":0.1,"south":0.2,"east":0.3,"west":0.4}',200,42,9,6,100,110,8,5,33,CURRENT_TIMESTAMP)""")
    try:
        from app.core.security import create_access_token
        def historic_db():
            with Session(engine) as db:
                yield db
        monkeypatch.setitem(main.app.dependency_overrides, get_db, historic_db)
        with TestClient(main.app) as client:
            page = client.get("/api/v1/simulations", headers={"Authorization": "Bearer " + create_access_token(1)})
            assert page.status_code == 200
            item, = page.json()["items"]
            assert item["metrics"] is None and item["model_version"] is None
            assert item["seed"] == 42 and item["baseline_avg_wait"] == 9
            with engine.connect() as conn:
                assert {"model_version","metrics_json"} <= {c["name"] for c in inspect(conn).get_columns("simulation_runs")}
                assert conn.exec_driver_sql("SELECT scenario_name,model_version FROM simulation_runs").one() == ("historic",None)
                assert conn.exec_driver_sql("SELECT username FROM users").scalar_one() == "old"
    finally:
        engine.dispose()


def test_model_unavailable(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    from app.modules.simulation import service
    from app.modules.simulation.domain.q_agent import ModelUnavailable
    def missing():
        raise ModelUnavailable("Run python -m scripts.train_rl")
    monkeypatch.setattr(service, "get_agent", missing)
    result = client.get("/api/v1/model/info")
    assert result.status_code == 503 and "train_rl" in result.json()["error"]["message"]


def test_failed_simulation_write_rolls_back(client: TestClient, monkeypatch: pytest.MonkeyPatch) -> None:
    from app.modules.simulation import repository
    from app.modules.simulation.domain.controllers import SCENARIOS

    credentials = {"username": "rollback", "password": "temporary"}
    client.post("/api/v1/auth/register", json={**credentials, "email": "rollback@example.com"}).raise_for_status()
    token = client.post("/api/v1/auth/login", json=credentials).json()["access_token"]
    headers = {"Authorization": "Bearer " + token}
    body = {"scenario_name": "ns", "arrival_rates": SCENARIOS["ns"]}
    path = "/api/v1/simulations"
    create = repository.create

    def fail_after_flush(db, run):
        assert create(db, run).id is not None
        raise RuntimeError("Simulated failure after flush")

    with monkeypatch.context() as patch:
        patch.setattr(repository, "create", fail_after_flush)
        with pytest.raises(RuntimeError, match="failure after flush"):
            client.post(path, headers=headers, json=body)
    assert client.get(path, headers=headers).json()["total"] == 0
    assert client.post(path, headers=headers, json=body).status_code == 201
    assert client.get(path, headers=headers).json()["total"] == 1


def test_bearer_contract_and_expired_token(client: TestClient) -> None:
    import jwt
    from app.core import config

    schema = client.get("/openapi.json").json()
    assert schema["components"]["securitySchemes"]["HTTPBearer"]["scheme"] == "bearer"
    token = jwt.encode({"sub": "1", "exp": 1}, config.SECRET_KEY, algorithm=config.ALGORITHM)
    for authorization in ("Basic invalid", f"Bearer {token}"):
        result = client.get("/api/v1/auth/me", headers={"Authorization": authorization})
        assert result.status_code == 401
        assert result.headers["WWW-Authenticate"] == "Bearer"


@pytest.mark.parametrize("fault", ["custom_config", "missing_group", "wrong_seed_count"])
def test_benchmark_requires_full_protocol(client, tmp_path, monkeypatch, fault):
    import json
    from app.modules.simulation import service

    report = json.loads(service.BENCHMARK.read_text(encoding="utf-8"))
    if fault == "custom_config":
        report["config"]["start_seed"] += 1
    elif fault == "missing_group":
        report["items"].pop()
    else:
        report["items"][0]["seeds"] = 1
    path = tmp_path / "summary.json"
    path.write_text(json.dumps(report), encoding="utf-8")
    monkeypatch.setattr(service, "BENCHMARK", path)
    result = client.get("/api/v1/experiments/benchmark")
    assert result.status_code == 503
    assert "evaluate_rl" in result.json()["error"]["message"]
