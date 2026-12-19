# __init__.py — Đánh dấu package tài khoản

[`backend/app/modules/auth/__init__.py`](../../../../../../../backend/app/modules/auth/__init__.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

File rỗng cho phép tổ chức controller, schema, model, service và repository dưới `app.modules.auth`. Các phụ thuộc được import tại nơi sử dụng.

## Ví dụ và cách kiểm tra

Security lấy `repository` để tìm user theo ID.

So sánh cách main.py import router với cách security.py import repository.

## Đọc cùng

- [Băm mật khẩu và xác minh người dùng qua JWT](../../../core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../../../backend/app/modules/auth/controller.py)
- [Truy vấn và thêm tài khoản bằng SQLAlchemy](../repository.py/README.md) · [`backend/app/modules/auth/repository.py`](../../../../../../../backend/app/modules/auth/repository.py)
