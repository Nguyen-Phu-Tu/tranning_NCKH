# __init__.py — Đánh dấu package hạ tầng dùng chung

[`backend/app/core/__init__.py`](../../../../../../backend/app/core/__init__.py) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`app.core` gom cấu hình, phiên SQLAlchemy và xác thực. File rỗng, không xuất lại các hàm của module con.

## Ví dụ và cách kiểm tra

`from app.core.database import get_db` chọn trực tiếp dependency ở database.py.

Đối chiếu import của hai controller để thấy cùng một nguồn phiên.

## Đọc cùng

- [Tạo engine và cấp Session cho mỗi request](../database.py/README.md) · [`backend/app/core/database.py`](../../../../../../backend/app/core/database.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../security.py/README.md) · [`backend/app/core/security.py`](../../../../../../backend/app/core/security.py)
- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../../modules/auth/controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../../backend/app/modules/auth/controller.py)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../backend/app/modules/simulation/controller.py)
