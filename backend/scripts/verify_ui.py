"""Optional Chrome smoke test of the production build with a temporary FastAPI database."""
import argparse
from contextlib import ExitStack
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import socket
from tempfile import TemporaryDirectory
from threading import Thread
from time import sleep

import uvicorn


def main() -> None:
    from playwright.sync_api import expect, sync_playwright
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--channel", default="chrome")
    channel = parser.parse_args().channel
    dist = Path(__file__).resolve().parents[2] / "frontend/dist"
    if not (dist/"index.html").exists():
        parser.error("Run npm run build in frontend/ first")
    with TemporaryDirectory() as tmp, ExitStack() as stack:
        static = stack.enter_context(ThreadingHTTPServer(("127.0.0.1",0), partial(SimpleHTTPRequestHandler,directory=dist)))
        Thread(target=static.serve_forever,daemon=True).start()
        stack.callback(static.shutdown)
        origin = f"http://127.0.0.1:{static.server_port}"
        os.environ["CORS_ORIGINS"] = origin
        os.environ["DATABASE_URL"] = "sqlite:///"+(Path(tmp)/"browser.db").as_posix()
        from app.main import app
        from app.core.database import engine
        stack.callback(engine.dispose)
        sock = stack.enter_context(socket.socket())
        sock.bind(("127.0.0.1",0))
        api = f"http://127.0.0.1:{sock.getsockname()[1]}"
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
        pw = stack.enter_context(sync_playwright())
        browser = pw.chromium.launch(channel=channel)
        stack.callback(browser.close)
        page = browser.new_page()
        # Redirect only the port of the live API; every response comes from FastAPI.
        page.route("**/api/v1/**",lambda route: route.continue_(url=api+"/api/v1/"+route.request.url.split("/api/v1/")[1]))
        errors = []
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.goto(origin)
        expect(page.get_by_role("img",name="Reward theo episode")).to_be_visible()
        expect(page.get_by_text("Tabular Q-Learning",exact=False).first).to_be_visible()
        page.get_by_role("button",name="Đăng nhập",exact=True).click()
        dialog = page.get_by_role("dialog")
        dialog.get_by_role("button",name="Đăng ký",exact=True).click()
        dialog.get_by_label("Tên người dùng").fill("ui_student")
        dialog.get_by_label("Email").fill("student@example.com")
        dialog.get_by_label("Mật khẩu").fill("browser-password")
        dialog.get_by_role("button",name="Tạo tài khoản").click()
        expect(page.locator(".username")).to_have_text("ui_student")
        page.locator(".config select").select_option(label="Lệch Bắc – Nam")
        page.get_by_role("button",name="Chạy mô phỏng so sánh").click()
        expect(page.locator("#lich-su tbody tr").first).to_be_visible()
        page.get_by_role("button",name="Play",exact=True).click()
        expect(page.locator(".frame-count b")).not_to_have_text("1")
        page.get_by_role("button",name="Pause",exact=True).click()
        benchmark = page.locator("article").filter(has=page.get_by_role("heading",name="Benchmark chính thức"))
        fixed = benchmark.get_by_role("row").filter(has=page.get_by_role("rowheader",name="Fixed-Time"))
        page.get_by_label("Kịch bản benchmark").select_option("peak")
        expect(fixed).to_contain_text("Tăng chờ")
        page.get_by_label("Kịch bản benchmark").select_option("normal")
        expect(fixed).to_contain_text("Giảm chờ")
        page.get_by_label("Kịch bản thực nghiệm").select_option("asymmetric")
        page.get_by_role("button",name="Chạy thực nghiệm").click()
        expect(page.get_by_role("img",name="Thời gian chờ theo bộ điều khiển")).to_have_count(2)
        with page.expect_download() as saved:
            page.get_by_role("button", name="Tải bảng CSV").last.click()
        import csv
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
        dialog.get_by_label("Mật khẩu").fill("browser-password")
        dialog.locator("form button.primary").click()
        expect(page.locator(".username")).to_have_text("ui_student")
        page.get_by_role("button",name="Đăng xuất").click()
        assert not errors, errors
        print("Production browser flow passed")


if __name__ == "__main__":
    main()
