"""Chrome smoke test through the local gateway with isolated SQLite storage."""
import argparse
import csv
from contextlib import ExitStack
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import socket
from subprocess import Popen
from tempfile import TemporaryDirectory
from threading import Thread
from time import sleep
from urllib.request import urlopen

import uvicorn
from fastapi import Request

from scripts.verify_gateway import verify_gateway


def main() -> None:
    from playwright.sync_api import expect, sync_playwright
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--channel", default="chrome")
    parser.add_argument("--dev", action="store_true", help="Run Vite instead of serving the production build")
    parser.add_argument("--baseline", type=Path, help="Optional pre-refactor JSON for exact frame comparison")
    args = parser.parse_args()
    channel = args.channel
    dist = Path(__file__).resolve().parents[2] / "frontend/dist"
    if not args.dev and not (dist/"index.html").exists():
        parser.error("Run npm run build in frontend/ first")
    with TemporaryDirectory() as tmp, ExitStack() as stack:
        def start_node(folder, *command, **env):
            process = Popen(["node", *command], cwd=dist.parents[1]/folder, env={**os.environ, **env})
            stack.callback(process.wait, timeout=10)
            stack.callback(process.terminate)
            return process

        origin = "http://127.0.0.1:5173"
        gateway = "http://127.0.0.1:3000"
        api = "http://127.0.0.1:8000"
        if args.dev:
            vite = start_node("frontend", "node_modules/vite/bin/vite.js", "--host", "127.0.0.1", "--strictPort")
        else:
            static = stack.enter_context(ThreadingHTTPServer(("127.0.0.1",5173), partial(SimpleHTTPRequestHandler,directory=dist)))
            Thread(target=static.serve_forever,daemon=True).start()
            stack.callback(static.shutdown)
        os.environ["DATABASE_URL"] = "sqlite:///"+(Path(tmp)/"browser.db").as_posix()
        from app.main import app
        from app.core.database import engine
        stack.callback(engine.dispose)
        sock = stack.enter_context(socket.socket())
        sock.bind(("127.0.0.1",8000))
        upstream = []

        @app.middleware("http")
        async def record_request(request: Request, call_next):
            upstream.append((request.method, request.url.path, request.headers.get("x-request-id")))
            return await call_next(request)

        server = uvicorn.Server(uvicorn.Config(app,log_level="error",access_log=False))
        worker = Thread(target=server.run,kwargs={"sockets":[sock]})
        worker.start()
        stack.callback(worker.join,10)
        stack.callback(setattr,server,"should_exit",True)
        for _ in range(100):
            if server.started:
                break
            sleep(.05)
        assert server.started
        node = start_node("gateway", "dist/main.js", PORT="3000", FASTAPI_BASE_URL=api, CORS_ORIGINS=origin)
        for _ in range(100):
            assert node.poll() is None and (not args.dev or vite.poll() is None)
            try:
                with urlopen(gateway + "/health", timeout=1) as response:
                    rid = response.headers.get("X-Request-ID")
                    assert rid and ("GET", "/health", rid) in upstream
                with urlopen(origin, timeout=1):
                    break
            except OSError:
                sleep(.1)
        else:
            raise RuntimeError("Gateway or frontend did not start")

        pw = stack.enter_context(sync_playwright())
        browser = pw.chromium.launch(channel=channel)
        stack.callback(browser.close)
        context = browser.new_context()
        stack.callback(context.close)
        page = context.new_page()
        requests = []
        page.on("request", lambda r: requests.append(r.url) if "/api/v1/" in r.url else None)
        errors = []
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.goto(origin)
        expect(page.get_by_role("img",name="Reward theo episode")).to_be_visible()
        expect(page.get_by_text("Tabular Q-Learning",exact=False).first).to_be_visible()
        assert requests and all(url.startswith(gateway + "/api/v1/") for url in requests)
        for section in ("phan-tich", "experiment", "lich-su", "mo-phong"):
            page.locator(f'nav a[href="#{section}"]').click()
            expect(page).to_have_url(origin + "/#" + section)
        page.get_by_role("button",name="Đăng nhập",exact=True).click()
        dialog = page.get_by_role("dialog")
        dialog.get_by_role("button",name="Đăng ký",exact=True).click()
        dialog.get_by_label("Tên người dùng").fill("ui_student")
        dialog.get_by_label("Email").fill("student@example.com")
        dialog.get_by_label("Mật khẩu").fill("browser-password")
        dialog.get_by_role("button",name="Tạo tài khoản").click()
        expect(page.locator(".username")).to_have_text("ui_student")
        for direction in ("Bắc", "Nam", "Đông", "Tây"):
            slider = page.get_by_label("Lưu lượng " + direction)
            slider.press("ArrowRight")
            expect(slider).to_have_value("0.26")
        expect(page.locator(".config select")).to_have_value("-1")
        page.locator(".config select").select_option(label="Lệch Bắc – Nam")
        form = page.locator("form.config")
        for label, invalid, valid in (("Số bước", "49", "200"), ("Seed", "-1", "42"),
                                      ("Seed", "9007199254740993", "42")):
            form.get_by_label(label).fill(invalid)
            form.get_by_role("button").click()
            expect(form.get_by_role("alert")).to_be_visible()
            form.get_by_label(label).fill(valid)
        with page.expect_response(lambda r: r.url == gateway + "/api/v1/simulations" and r.request.method == "POST") as created:
            form.evaluate("(f) => { f.requestSubmit(); f.requestSubmit() }")
        rid = created.value.headers["x-request-id"]
        assert created.value.status == 201
        assert [(method, path) for method, path, key in upstream if key == rid] == [
            ("GET", "/api/v1/auth/me"), ("POST", "/api/v1/simulations")]
        expect(page.locator(".frame-count b")).to_have_text("1")
        expect(page.locator("#lich-su tbody tr").first).to_be_visible()
        expect(page.get_by_role("img", name="Tổng hàng chờ theo bước")).to_be_visible()
        expect(page.locator("#lich-su .numbers span")).to_have_text(["0.45", "0.45", "0.10", "0.10"])
        assert created.value.json()["frames"][0]["step"] == 0
        for speed in ("2x", "1x", "4x"):
            button = page.get_by_role("button", name=speed, exact=True)
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
        page.get_by_role("button",name="Play",exact=True).click()
        expect(page.locator(".frame-count b")).not_to_have_text("1")
        page.get_by_role("button",name="Pause",exact=True).click()
        page.get_by_label("Tua mô phỏng").press("End")
        expect(page.locator(".frame-count b")).to_have_text("200")
        page.get_by_role("button", name="Reset", exact=True).click()
        expect(page.locator(".frame-count b")).to_have_text("1")
        benchmark = page.locator("article").filter(has=page.get_by_role("heading",name="Benchmark chính thức"))
        fixed = benchmark.get_by_role("row").filter(has=page.get_by_role("rowheader",name="Fixed-Time"))
        page.get_by_label("Kịch bản benchmark").select_option("peak")
        expect(fixed).to_contain_text("Tăng chờ")
        page.get_by_label("Kịch bản benchmark").select_option("normal")
        expect(fixed).to_contain_text("Giảm chờ")
        page.get_by_label("Kịch bản thực nghiệm").select_option("asymmetric")
        expect(page.get_by_label("Kịch bản benchmark")).to_have_value("normal")
        page.get_by_role("button",name="Chạy thực nghiệm").click()
        expect(page.get_by_role("img",name="Thời gian chờ theo bộ điều khiển")).to_have_count(2)
        with page.expect_download() as saved:
            page.get_by_role("button", name="Tải bảng CSV").last.click()
        with saved.value.path().open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        assert [row["controller"] for row in rows] == ["fixed","rule","rl"]
        assert all(row["scenario"] == "asymmetric" for row in rows)
        page.reload()
        expect(page.locator(".username")).to_have_text("ui_student")
        page.locator("#lich-su summary").first.click()
        expect(page.locator("#lich-su details[open]")).to_be_visible()
        page.locator("#lich-su button.delete").first.click()
        expect(page.get_by_text("Chưa có lượt mô phỏng nào trong lịch sử.")).to_be_visible()
        page.get_by_role("button",name="Đăng xuất").click()
        page.get_by_role("button",name="Đăng nhập",exact=True).click()
        dialog.get_by_label("Tên người dùng").fill("ui_student")
        dialog.get_by_label("Mật khẩu").fill("wrong-password")
        dialog.locator("form button.primary").click()
        expect(dialog.get_by_role("alert")).to_contain_text("Invalid username or password")
        dialog.get_by_label("Mật khẩu").fill("browser-password")
        dialog.locator("form button.primary").click()
        expect(page.locator(".username")).to_have_text("ui_student")
        page.get_by_role("button",name="Đăng xuất").click()
        assert requests and all(url.startswith(gateway + "/api/v1/") for url in requests)
        assert sum(item[:2] == ("POST", "/api/v1/simulations") for item in upstream) == 1
        verify_gateway(api, gateway, args.baseline)

        # A different account sees only its own paginated results.
        page.get_by_role("button", name="Đăng nhập", exact=True).click()
        dialog.get_by_label("Tên người dùng").fill("compare")
        dialog.get_by_label("Mật khẩu").fill("gateway-test-only")
        dialog.locator("form button.primary").click()
        expect(page.locator(".username")).to_have_text("compare")
        expect(page.locator(".pager span")).to_have_text("1–10 / 13")
        page.get_by_role("button", name="Sau", exact=True).click()
        expect(page.locator(".pager span")).to_have_text("11–13 / 13")
        page.get_by_role("button", name="Trước", exact=True).click()
        expect(page.locator(".pager span")).to_have_text("1–10 / 13")

        # A late 401 for an old token must not erase a newer login.
        token = page.evaluate("localStorage.getItem('traffic_rl_token')")
        def late_unauthorized(route):
            page.evaluate("localStorage.setItem('traffic_rl_token', 'replacement')")
            route.fulfill(status=401, json={"error": {"code": 401, "message": "old request", "details": None}},
                          headers={"Access-Control-Allow-Origin": origin})
        page.route("**/simulations?limit=10&offset=10", late_unauthorized, times=1)
        page.get_by_role("button", name="Sau", exact=True).click()
        expect(page.locator("#lich-su [role=alert]")).to_have_text("old request")
        assert page.evaluate("localStorage.getItem('traffic_rl_token')") == "replacement"

        page.reload()
        expect(page.get_by_role("alert")).to_contain_text("Invalid or expired")
        assert page.evaluate("localStorage.getItem('traffic_rl_token')") is None
        page.evaluate("token => localStorage.setItem('traffic_rl_token', token)", token)
        page.reload()
        expect(page.locator(".username")).to_have_text("compare")
        expect(page.locator(".pager span")).to_have_text("1–10 / 13")

        # Hold a real response while another tab changes the active session.
        delayed = []

        def hold_simulation(route):
            delayed.append((route, route.fetch()))

        page.route(gateway + "/api/v1/simulations", hold_simulation, times=1)
        form.get_by_role("button").click()
        expect(form.get_by_role("button")).to_be_disabled()
        for _ in range(100):
            if delayed:
                break
            page.wait_for_timeout(50)
        (route, result), = delayed
        assert result.status == 201
        other = page.request.post(gateway + "/api/v1/auth/login",
                                  data={"username": "other", "password": "gateway-test-only"})
        assert other.status == 200
        tab = page.context.new_page()
        tab.goto(origin)
        tab.evaluate("token => localStorage.setItem('traffic_rl_token', token)", other.json()["access_token"])
        expect(page.locator(".username")).to_have_text("other")
        route.fulfill(response=result)
        expect(page.get_by_text("Chưa có lượt mô phỏng nào trong lịch sử.")).to_be_visible()
        expect(page.locator(".frame-count b")).to_have_text("0")
        tab.close()
        token = other.json()["access_token"]

        # Stop only our isolated test processes. Neither failure should expire the session.
        server.should_exit = True
        worker.join(10)
        assert not worker.is_alive()
        form.get_by_role("button").click()
        expect(form.get_by_role("alert")).to_contain_text("FastAPI unavailable")
        expect(page.locator(".username")).to_have_text("other")
        node.terminate()
        node.wait(timeout=10)
        form.get_by_role("button").click()
        expect(form.get_by_role("alert")).to_contain_text("Lỗi kết nối máy chủ")
        assert page.evaluate("localStorage.getItem('traffic_rl_token')") == token
        assert not errors, errors
        print("Browser flow passed", origin, gateway, api, rid)


if __name__ == "__main__":
    main()
