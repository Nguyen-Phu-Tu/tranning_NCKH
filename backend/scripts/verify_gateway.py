"""API comparisons for the isolated services started by scripts.verify_ui."""
import json
from pathlib import Path

import httpx
import jwt


def verify_gateway(api: str, gateway: str, baseline: Path | None) -> None:
    from app.core import config
    from app.modules.simulation.domain.controllers import SCENARIOS

    original = json.loads(baseline.read_text(encoding="utf8")) if baseline else None
    with (httpx.Client(base_url=gateway + "/api/v1", timeout=15, trust_env=False) as public,
          httpx.Client(base_url=api + "/api/v1", timeout=15, trust_env=False) as direct):
        def account(name):
            credentials = dict(username=name, password="gateway-test-only")
            body = dict(credentials, email=name+"@example.com")
            assert public.post("/auth/register", json=body).status_code == 201
            assert public.post("/auth/register", json=body).status_code == 409
            response = public.post("/auth/login", json=credentials)
            assert response.status_code == 200
            return {"Authorization": "Bearer " + response.json()["access_token"]}

        owner = account("compare")
        other = account("other")
        expired = jwt.encode({"sub": "1", "exp": 1}, config.SECRET_KEY, algorithm=config.ALGORITHM)
        for headers in ({}, {"Authorization": "Bearer invalid"}, {"Authorization": "Bearer " + expired}):
            denied = public.get("/auth/me", headers=headers)
            assert denied.status_code == 401 and denied.headers["www-authenticate"] == "Bearer"
        for endpoint in ("model/info", "simulations/training-metrics", "experiments/benchmark"):
            assert public.get(endpoint).raise_for_status().json() == direct.get(endpoint).raise_for_status().json()

        def history(**query):
            return public.get("/simulations", headers=owner, params=query).raise_for_status().json()

        assert history()["total"] == 0
        ids = []
        for name, rates in SCENARIOS.items():
            body = dict(scenario_name=name, arrival_rates=rates, steps=200, seed=42)
            outputs = []
            for client in (direct, public):
                response = client.post("/simulations", json=body, headers=owner)
                assert response.status_code == 201, response.text
                result = response.json()
                ids.append(result.pop("run_id"))
                outputs.append(result)
                page = history(limit=1)
                assert page["total"] == len(ids) and page["items"][0]["id"] == ids[-1]
                assert page["items"][0]["metrics"] == result["metrics"]
            assert outputs[0] == outputs[1], name
            if original is not None:
                assert original[name] == [body, outputs[1]], name
            metrics = outputs[1]["metrics"]
            print("Matched", name, len(outputs[1]["frames"]), "frames",
                  *(metrics[key]["avg_wait_time"] for key in ("baseline", "rule", "rl")),
                  metrics["wait_time_reduction_pct"], flush=True)

        assert [row["id"] for row in history(offset=10)["items"]] == ids[::-1][10:]
        assert public.get("/simulations", headers=other).json()["total"] == 0
        path = f"/simulations/{ids[0]}"
        assert public.delete(path, headers=other).status_code == 403
        deleted = public.delete(path, headers=owner)
        assert deleted.status_code == 204 and not deleted.content
        assert public.delete(path, headers=owner).status_code == 404
        assert history()["total"] == len(ids) - 1

        exp = {"scenario": "asymmetric", "steps": 200, "seed_count": 5}
        assert public.post("/experiments", json=exp).status_code == 401
        assert public.post("/experiments", json=exp, headers=owner).raise_for_status().json() == (
            direct.post("/experiments", json=exp, headers=owner).raise_for_status().json())
        assert public.post("/experiments", json=dict(exp, steps=500, seed_count=30), headers=owner).status_code == 422
        assert history()["total"] == len(ids) - 1
        print("Gateway comparison passed", "including saved baseline" if original else "", flush=True)
