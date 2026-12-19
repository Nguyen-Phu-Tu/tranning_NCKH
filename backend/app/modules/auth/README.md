# Nghiệp vụ tài khoản Python

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

Controller nhận schema Pydantic. Service dùng bcrypt, PyJWT và repository SQLAlchemy. Cấu hình thời hạn JWT nằm trong [`backend/app/core/config.py`](../../core/config.py). Trả thông tin qua UserResponse để loại trường băm.

## Đọc mã

- [`backend/app/modules/auth/__init__.py`](__init__.py) — [Đánh dấu package tài khoản](../../../../docs/source/backend/app/modules/auth/__init__.py/README.md)
- [`backend/app/modules/auth/controller.py`](controller.py) — [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../../../../docs/source/backend/app/modules/auth/controller.py/README.md)
- [`backend/app/modules/auth/schemas.py`](schemas.py) — [Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về](../../../../docs/source/backend/app/modules/auth/schemas.py/README.md)
- [`backend/app/modules/auth/service.py`](service.py) — [Xử lý nghiệp vụ đăng ký và đăng nhập](../../../../docs/source/backend/app/modules/auth/service.py/README.md)
- [`backend/app/modules/auth/repository.py`](repository.py) — [Truy vấn và thêm tài khoản bằng SQLAlchemy](../../../../docs/source/backend/app/modules/auth/repository.py/README.md)
- [`backend/app/modules/auth/models.py`](models.py) — [Ánh xạ tài khoản vào bảng users](../../../../docs/source/backend/app/modules/auth/models.py/README.md)
