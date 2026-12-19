# Cấu hình, phiên DB và bảo mật

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

Đọc DATABASE_URL trước khi tạo engine. SQLAlchemy cung cấp session theo request. PyJWT và bcrypt trong [`backend/requirements.txt`](../../requirements.txt) phục vụ xác thực. Xem tên biến trong [`backend/.env.example`](../../.env.example), không ghi khóa riêng vào tài liệu.

## Đọc mã

- [`backend/app/core/__init__.py`](__init__.py) — [Đánh dấu package hạ tầng dùng chung](../../../docs/source/backend/app/core/__init__.py/README.md)
- [`backend/app/core/config.py`](config.py) — [Đọc biến môi trường của tiến trình Python](../../../docs/source/backend/app/core/config.py/README.md)
- [`backend/app/core/database.py`](database.py) — [Tạo engine và cấp Session cho mỗi request](../../../docs/source/backend/app/core/database.py/README.md)
- [`backend/app/core/security.py`](security.py) — [Băm mật khẩu và xác minh người dùng qua JWT](../../../docs/source/backend/app/core/security.py/README.md)
