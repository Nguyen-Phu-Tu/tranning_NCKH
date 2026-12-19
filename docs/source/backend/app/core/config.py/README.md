# config.py — Đọc biến môi trường của tiến trình Python

[`backend/app/core/config.py`](../../../../../../backend/app/core/config.py) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · FastAPI

Mã chạy khi import. `DATABASE_URL` mặc định là SQLite tương đối theo thư mục làm việc. `CORS_ORIGINS` tách theo dấu phẩy. `ALGORITHM` mặc định HS256, `ACCESS_TOKEN_EXPIRE_MINUTES` mặc định 1440 và phải dương.

`APP_ENV=production` từ chối khóa mặc định hoặc `SECRET_KEY` dưới 32 ký tự. Dữ liệu không hợp lệ có thể chặn khởi động. File không tự nạp dotenv.

## Ví dụ và cách kiểm tra

Đổi thời hạn thành 60 trong shell trước khi mở Uvicorn sẽ áp dụng cho JWT mới.

Đối chiếu biến mẫu, cách engine lấy URL và cách `create_access_token` tính thời điểm hết hạn. Không in khóa ra terminal.

## Đọc cùng

- [Mẫu cấu hình tiến trình FastAPI](../../../.env.example/README.md) · [`backend/.env.example`](../../../../../../backend/.env.example)
- [Tạo engine và cấp Session cho mỗi request](../database.py/README.md) · [`backend/app/core/database.py`](../../../../../../backend/app/core/database.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../security.py/README.md) · [`backend/app/core/security.py`](../../../../../../backend/app/core/security.py)
