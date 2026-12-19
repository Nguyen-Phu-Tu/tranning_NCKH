# .env.example — Mẫu cấu hình tiến trình FastAPI

[`backend/.env.example`](../../../../backend/.env.example) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

Mẫu liệt kê APP_ENV, DATABASE_URL, CORS_ORIGINS, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES và gợi ý SECRET_KEY, MODEL_DIR. config.py đọc os.getenv khi import. q_agent đọc thư mục model riêng. Đặt biến tại terminal mở Uvicorn.

Không đưa khóa vào Markdown, Git hoặc biến VITE_. Khi triển khai production dùng khóa riêng đủ dài. Trong kiểm thử cần trỏ SQLite tạm trước khi import app.

## Ví dụ và cách kiểm tra

Nếu đặt DATABASE_URL tương đối rồi đổi thư mục làm việc, SQLite có thể mở file khác.

Mở [hướng dẫn cài đặt](../../../INSTALLATION.md), kiểm tra thư mục làm việc và health. Không sao chép .env thật.

## Đọc cùng

- [Đọc biến môi trường của tiến trình Python](../app/core/config.py/README.md) · [`backend/app/core/config.py`](../../../../backend/app/core/config.py)
- [Tạo engine và cấp Session cho mỗi request](../app/core/database.py/README.md) · [`backend/app/core/database.py`](../../../../backend/app/core/database.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../app/modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../backend/app/modules/simulation/domain/q_agent.py)
