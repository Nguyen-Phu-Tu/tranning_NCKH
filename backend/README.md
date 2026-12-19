# FastAPI và SQLAlchemy

[Trang chính](../README.md) · [Mục lục](../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../docs/INSTALLATION.md) · [Kiểm thử](../docs/TESTING.md)

Chạy từ backend với `.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000`. Cài thư viện đã khóa trong requirements.txt. Cấu hình đọc từ môi trường tiến trình, không tự đọc .env.

SQLite mặc định nằm tương đối ở traffic.db. Chỉ backend ghi users và simulation_runs. Model và benchmark đã có sẵn. Không cần training để chạy thử. Dùng DB tạm cho test.

## Các phần liên quan

- [Cấu hình, phiên DB và bảo mật](app/core/README.md)
- [Nghiệp vụ tài khoản Python](app/modules/auth/README.md)
- [Lượt mô phỏng, lịch sử và đánh giá](app/modules/simulation/README.md)
- [Công cụ nghiên cứu và xác minh](scripts/README.md)
- [Kiểm thử Python và tải HTTP](tests/README.md)

## Đọc mã

- [`backend/app/__init__.py`](app/__init__.py) — [Khai báo package Python app](../docs/source/backend/app/__init__.py/README.md)
- [`backend/app/main.py`](app/main.py) — [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../docs/source/backend/app/main.py/README.md)
- [`backend/app/modules/__init__.py`](app/modules/__init__.py) — [Tổ chức package các miền nghiệp vụ](../docs/source/backend/app/modules/__init__.py/README.md)
- [`backend/.env.example`](.env.example) — [Mẫu cấu hình tiến trình FastAPI](../docs/source/backend/.env.example/README.md)
- [`backend/requirements.txt`](requirements.txt) — [Khóa phiên bản thư viện Python cho ứng dụng và pytest](../docs/source/backend/requirements.txt/README.md)
